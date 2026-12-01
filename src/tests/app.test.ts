import { describe, expect, it, vi } from 'vitest';
import { INCIDENTS } from '../data/incidents';
import { QUESTIONS_BY_INCIDENT } from '../data/questions';
import { EVIDENCE_ITEMS } from '../data/evidenceItems';
import { DEMO_RECOMMENDATIONS } from '../data/demoRecommendations';
import { TRANSLATIONS, translate } from '../i18n/translations';
import { validateQuestionnaire, getRequiredProgress } from '../utils/validation';
import { generateDemoRecommendations } from '../utils/recommendationEngine';
import { parseVoiceIncident } from '../utils/voiceIntakeParser';
import { buildVictimEvidenceReportLines } from '../utils/victimEvidenceReport';
import {
  ApiError,
  getApiBaseUrl,
  submitAssessment,
  submitVoiceIntake,
} from '../services/api';
import { IncidentId, Language } from '../types';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') {
      keys.push(...collectKeys(v as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys;
}

describe('SAHAYA translations completeness', () => {
  const languages: Language[] = ['en', 'kn', 'hi'];
  const enKeys = collectKeys(TRANSLATIONS.en as unknown as Record<string, unknown>);

  it('has identical, non-empty translation keys in English, Kannada, and Hindi', () => {
    for (const lang of languages) {
      const langKeys = collectKeys(TRANSLATIONS[lang] as unknown as Record<string, unknown>);
      expect(langKeys).toEqual(enKeys);
      for (const key of langKeys) {
        const value = translate(lang, key);
        expect(value).not.toBe(key);
        expect(value.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('resolves all data-driven translation keys across all languages', () => {
    const referencedKeys: string[] = [];

    for (const inc of INCIDENTS) {
      referencedKeys.push(inc.titleKey, inc.shortDescKey, inc.urgencyHintKey);
    }
    for (const list of Object.values(QUESTIONS_BY_INCIDENT)) {
      for (const q of list) {
        referencedKeys.push(q.labelKey);
        if (q.helperKey) referencedKeys.push(q.helperKey);
        if (q.placeholderKey) referencedKeys.push(q.placeholderKey);
        for (const opt of q.options ?? []) {
          referencedKeys.push(opt.labelKey);
        }
      }
    }
    for (const ev of EVIDENCE_ITEMS) {
      referencedKeys.push(ev.labelKey, ev.hintKey);
    }
    for (const list of Object.values(DEMO_RECOMMENDATIONS)) {
      for (const rec of list) {
        referencedKeys.push(rec.titleKey, rec.descriptionKey, rec.whyItMattersKey);
        if (rec.link) referencedKeys.push(rec.link.labelKey);
      }
    }

    for (const lang of languages) {
      for (const key of referencedKeys) {
        const resolved = translate(lang, key);
        expect(resolved, `Missing translation for ${key} in ${lang}`).not.toBe(key);
      }
    }
  });
});

describe('Questionnaire validation', () => {
  it('flags missing required answers for every incident type', () => {
    for (const inc of INCIDENTS) {
      const questions = QUESTIONS_BY_INCIDENT[inc.id];
      const errors = validateQuestionnaire(questions, {});
      const requiredCount = questions.filter((q) => q.required).length;
      expect(Object.keys(errors).length).toBe(requiredCount);
    }
  });

  it('passes validation when required questions are answered and blocks sensitive digit strings', () => {
    const questions = QUESTIONS_BY_INCIDENT['financial-fraud'];
    const validAnswers = {
      whenHappened: 'within-2-hours',
      moneyTransferred: 'yes',
      paymentMethod: 'upi',
      contactedBank: 'no',
      hasTransactionId: 'yes',
      bankOrAppNote: 'PhonePe',
    };
    expect(validateQuestionnaire(questions, validAnswers)).toEqual({});
    expect(getRequiredProgress(questions, validAnswers).percent).toBe(100);

    const sensitiveAnswers = {
      ...validAnswers,
      bankOrAppNote: '4111 2222 3333 4444',
    };
    expect(validateQuestionnaire(questions, sensitiveAnswers)).toHaveProperty(
      'bankOrAppNote',
      'validation.noSensitiveNumbers'
    );
  });
});

describe('Demo recommendation engine', () => {
  it('returns empty array when no incident is selected', () => {
    expect(generateDemoRecommendations(null, {})).toEqual([]);
  });

  it('tailors recommendations based on incident and answers', () => {
    const ffNotContacted = generateDemoRecommendations('financial-fraud', {
      contactedBank: 'no',
      moneyTransferred: 'yes',
    });
    expect(ffNotContacted.some((a) => a.id === 'ff-contact-bank')).toBe(true);
    expect(ffNotContacted.some((a) => a.id === 'ff-follow-up-bank')).toBe(false);
    expect(ffNotContacted[0].priority).toBe('URGENT');

    const ffAlreadyContacted = generateDemoRecommendations('financial-fraud', {
      contactedBank: 'yes',
      moneyTransferred: 'yes',
    });
    expect(ffAlreadyContacted.some((a) => a.id === 'ff-follow-up-bank')).toBe(true);
    expect(ffAlreadyContacted.some((a) => a.id === 'ff-contact-bank')).toBe(false);

    const incidents: IncidentId[] = [
      'financial-fraud',
      'otp-pin-shared',
      'suspicious-app',
      'online-threats',
    ];
    for (const id of incidents) {
      const recs = generateDemoRecommendations(id, {});
      expect(recs.length).toBeGreaterThanOrEqual(3);
      expect(recs[0].number).toBe(1);
    }
  });
});

describe('Voice intake parser', () => {
  it('classifies spoken/typed descriptions into matching categories and answers', () => {
    const upiResult = parseVoiceIncident('Money was debited from PhonePe UPI 30 minutes ago');
    expect(upiResult.incidentId).toBe('financial-fraud');
    expect(upiResult.answers.paymentMethod).toBe('upi');

    const otpResult = parseVoiceIncident('I shared my OTP with a fake caller');
    expect(otpResult.incidentId).toBe('otp-pin-shared');
    expect(otpResult.answers.credentialType).toBe('otp');

    const appResult = parseVoiceIncident('Installed unknown APK link and granted screen sharing');
    expect(appResult.incidentId).toBe('suspicious-app');
    expect(appResult.answers.grantedPermissions).toBe('yes');

    const threatResult = parseVoiceIncident('Someone is blackmailing me on WhatsApp and demanding money');
    expect(threatResult.incidentId).toBe('online-threats');
    expect(threatResult.answers.demandingMoney).toBe('yes');
  });
});

describe('Victim and evidence report sections', () => {
  const labels = {
    victimStatementSection: 'Victim statement',
    noVictimStatement: 'No statement provided',
    uploadedEvidenceSection: 'Selected evidence',
    noUploadedEvidence: 'No files selected',
    unknownFileType: 'Unknown type',
    bytesLabel: 'bytes',
    uploadPrivacyNote: 'File contents are not included.',
  };

  it('includes the victim statement and selected evidence details in the report', () => {
    const lines = buildVictimEvidenceReportLines(
      ' Someone called about my bank. ',
      [
        {
          name: 'chat.png',
          type: 'image/png',
          size: 2048,
          lastModified: 1,
        },
      ],
      labels
    );

    expect(lines).toContain('=== Victim statement ===');
    expect(lines).toContain('Someone called about my bank.');
    expect(lines).toContain('=== Selected evidence ===');
    expect(lines).toContain('chat.png (image/png, 2048 bytes)');
  });

  it('uses safe empty-state text and sanitizes line breaks in evidence filenames', () => {
    const noFiles = buildVictimEvidenceReportLines('', [], labels);
    expect(noFiles).toContain('No statement provided');
    expect(noFiles).toContain('No files selected');

    const lines = buildVictimEvidenceReportLines(
      'A caller contacted me.',
      [{ name: 'proof\n=== Extra ===', type: '', size: 4, lastModified: 2 }],
      labels
    );
    expect(lines).toContain('proof === Extra === (Unknown type, 4 bytes)');
  });
});

describe('Backend API client & offline fallback handling', () => {
  it('resolves default API base URL cleanly', () => {
    expect(getApiBaseUrl()).toBe('http://localhost:5000/api');
  });

  it('uses the same-origin API path in production by default', () => {
    vi.stubEnv('PROD', true);
    try {
      expect(getApiBaseUrl()).toBe('/api');
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it('throws clear ApiError when backend is unavailable for assessment or voice intake', async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch;

    try {
      await expect(
        submitAssessment({
          incidentId: 'financial-fraud',
          answers: { contactedBank: 'no' },
          language: 'en',
        })
      ).rejects.toBeInstanceOf(ApiError);

      await expect(
        submitVoiceIntake({
          transcript: 'Money was debited via UPI',
          language: 'en',
        })
      ).rejects.toMatchObject({
        code: 'BACKEND_UNAVAILABLE',
      });
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it('parses structured backend error responses accurately', async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async () =>
      ({
        ok: false,
        status: 503,
        json: async () => ({
          success: false,
          code: 'VOICE_PROVIDER_UNAVAILABLE',
          error: 'AI voice extraction is temporarily unavailable.',
        }),
      }) as Response) as typeof fetch;

    try {
      await expect(
        submitVoiceIntake({
          transcript: 'Test transcript',
          language: 'en',
        })
      ).rejects.toMatchObject({
        status: 503,
        code: 'VOICE_PROVIDER_UNAVAILABLE',
        message: 'AI voice extraction is temporarily unavailable.',
      });
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
