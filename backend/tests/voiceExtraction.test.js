import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  extractVoiceIntake,
  validateExtractedIntake,
} from '../services/voiceExtractionService.js';
import {
  callGroqJson,
  getGroqCredentialDiagnostics,
  GroqProviderError,
} from '../services/groqService.js';

describe('Voice Intake Extraction & Strict Schema Validation', () => {
  it('extracts multiple answers from English transcript while leaving unmentioned questions unanswered', async () => {
    const mockLlm = async () => ({
      incidentId: 'financial-fraud',
      confidence: 'high',
      needsManualSelection: false,
      answers: {
        whenHappened: '1-to-3-days',
        moneyTransferred: 'yes',
        paymentMethod: 'upi',
        contactedBank: 'no',
        bankOrAppNote: 'Google Pay',
      },
      fieldConfidence: {
        whenHappened: 'high',
        moneyTransferred: 'high',
        paymentMethod: 'high',
        contactedBank: 'high',
        bankOrAppNote: 'high',
      },
      contradictionsDetected: false,
      warnings: [],
      draftSummary:
        'The victim transferred money through Google Pay yesterday and has not contacted their bank yet.',
    });

    const result = await extractVoiceIntake({
      transcript:
        "Yesterday I transferred 5000 rupees through Google Pay to someone selling a phone. After receiving the money, they stopped responding. I haven't contacted my bank yet.",
      language: 'en',
      llmCaller: mockLlm,
    });

    assert.equal(result.success, true);
    assert.equal(result.incidentId, 'financial-fraud');
    assert.deepEqual(result.answers, {
      whenHappened: '1-to-3-days',
      moneyTransferred: 'yes',
      paymentMethod: 'upi',
      contactedBank: 'no',
      bankOrAppNote: 'Google Pay',
    });
    assert.deepEqual(result.unansweredQuestions, ['hasTransactionId']);
    assert.equal(result.requiresReview, true);
    assert.equal(result.needsManualSelection, false);
  });

  it('supports Kannada and Hindi partial extraction', async () => {
    const knResult = await extractVoiceIntake({
      transcript: 'ನಾನು ಅಪರಿಚಿತ ಲಿಂಕ್‌ನಿಂದ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದೆ, ಆದರೆ ಅನುಮತಿ ನೀಡಿಲ್ಲ.',
      language: 'kn',
      llmCaller: async () => ({
        incidentId: 'suspicious-app',
        confidence: 'high',
        needsManualSelection: false,
        answers: {
          installedUnfamiliarApp: 'yes-link-apk',
          grantedPermissions: 'no',
        },
        contradictionsDetected: false,
        warnings: [],
        draftSummary: 'ಲಿಂಕ್ ಮೂಲಕ ಅಪರಿಚಿತ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲಾಗಿದೆ, ಅನುಮತಿ ನೀಡಿಲ್ಲ.',
      }),
    });

    assert.equal(knResult.incidentId, 'suspicious-app');
    assert.deepEqual(knResult.answers, {
      installedUnfamiliarApp: 'yes-link-apk',
      grantedPermissions: 'no',
    });
    assert.deepEqual(knResult.unansweredQuestions, ['unusualBehavior', 'appSourceNote']);

    const hiResult = await extractVoiceIntake({
      transcript: 'किसी ने मुझे धमकी भरे संदेश भेजे हैं और पैसे मांग रहे हैं।',
      language: 'hi',
      llmCaller: async () => ({
        incidentId: 'online-threats',
        confidence: 'high',
        needsManualSelection: false,
        answers: {
          receivingThreats: 'yes-recent',
          demandingMoney: 'yes',
        },
        contradictionsDetected: false,
        warnings: [],
        draftSummary: 'धमकी भरे संदेश मिल रहे हैं और पैसे की मांग की जा रही है।',
      }),
    });

    assert.equal(hiResult.incidentId, 'online-threats');
    assert.equal(hiResult.answers.demandingMoney, 'yes');
    assert.ok(hiResult.unansweredQuestions.includes('immediateSafetyConcern'));
  });

  it('rejects unknown question IDs, invalid option values, low-confidence fields, and sensitive digits', () => {
    const validated = validateExtractedIntake(
      {
        incidentId: 'financial-fraud',
        confidence: 'high',
        needsManualSelection: false,
        answers: {
          whenHappened: 'within-2-hours',
          fakeQuestionId: 'yes',
          paymentMethod: 'crypto-bitcoin', // invalid option value
          contactedBank: 'no',
          bankOrAppNote: '4111 2222 3333 4444', // sensitive digits must be stripped
        },
        fieldConfidence: {
          whenHappened: 'high',
          contactedBank: 'low', // low confidence must be omitted
        },
        contradictionsDetected: true,
        warnings: ['Caller mentioned conflicting bank contact details.'],
        draftSummary: 'Card 4111 2222 3333 4444 and OTP 123456 was mentioned.',
      },
      'en'
    );

    assert.equal(validated.incidentId, 'financial-fraud');
    assert.deepEqual(validated.answers, {
      whenHappened: 'within-2-hours',
    });
    assert.ok(!('fakeQuestionId' in validated.answers));
    assert.ok(!('paymentMethod' in validated.answers));
    assert.ok(!('contactedBank' in validated.answers));
    assert.ok(!('bankOrAppNote' in validated.answers));
    assert.equal(validated.contradictionsDetected, true);
    assert.ok(!validated.draftSummary.includes('4111'));
    assert.ok(!validated.draftSummary.includes('123456'));
  });

  it('requests manual incident selection when category is unknown or confidence is low', () => {
    const unknownCat = validateExtractedIntake(
      {
        incidentId: 'unknown-category',
        confidence: 'medium',
        answers: { whenHappened: 'today' },
      },
      'en'
    );
    assert.equal(unknownCat.incidentId, null);
    assert.equal(unknownCat.needsManualSelection, true);
    assert.deepEqual(unknownCat.answers, {});

    const lowConfidence = validateExtractedIntake(
      {
        incidentId: 'financial-fraud',
        confidence: 'low',
        needsManualSelection: true,
        answers: {},
      },
      'en'
    );
    assert.equal(lowConfidence.incidentId, null);
    assert.equal(lowConfidence.needsManualSelection, true);
  });

  it('throws GroqProviderError when GROQ_API_KEY is missing or Groq returns invalid/unavailable response', async () => {
    const previousKey = process.env.GROQ_API_KEY;
    delete process.env.GROQ_API_KEY;

    await assert.rejects(
      () => callGroqJson({ messages: [{ role: 'user', content: 'test' }] }),
      (err) => err instanceof GroqProviderError && err.code === 'VOICE_PROVIDER_UNAVAILABLE'
    );

    process.env.GROQ_API_KEY = 'gsk_test_dummy_key';

    await assert.rejects(
      () =>
        callGroqJson({
          messages: [{ role: 'user', content: 'test' }],
          fetchImpl: async () => ({ ok: false, status: 503 }),
        }),
      (err) => err instanceof GroqProviderError && err.code === 'VOICE_PROVIDER_UNAVAILABLE'
    );

    await assert.rejects(
      () =>
        callGroqJson({
          messages: [{ role: 'user', content: 'test' }],
          fetchImpl: async () => ({
            ok: true,
            json: async () => ({
              choices: [{ message: { content: 'not valid json {' } }],
            }),
          }),
        }),
      (err) => err instanceof GroqProviderError && err.code === 'VOICE_INVALID_RESPONSE'
    );

    if (previousKey === undefined) delete process.env.GROQ_API_KEY;
    else process.env.GROQ_API_KEY = previousKey;
  });

  it('reports safe credential metadata and sends a trimmed Bearer key to the Groq endpoint', async () => {
    const previousKey = process.env.GROQ_API_KEY;
    process.env.GROQ_API_KEY = ' gsk_test_dummy_key ';

    try {
      const diagnostics = getGroqCredentialDiagnostics('backend/.env');
      assert.deepEqual(diagnostics, {
        loaded: true,
        source: 'backend/.env',
        length: 20,
        trimmedLength: 18,
        hasOuterWhitespace: true,
        hasInternalWhitespace: false,
        hasGroqPrefix: true,
      });
      assert.equal(Object.hasOwn(diagnostics, 'key'), false);

      await callGroqJson({
        messages: [{ role: 'user', content: 'test' }],
        fetchImpl: async (url, options) => {
          assert.equal(url, 'https://api.groq.com/openai/v1/chat/completions');
          assert.equal(options.headers.Authorization, 'Bearer gsk_test_dummy_key');
          return {
            ok: true,
            json: async () => ({ choices: [{ message: { content: '{}' } }] }),
          };
        },
      });
    } finally {
      if (previousKey === undefined) delete process.env.GROQ_API_KEY;
      else process.env.GROQ_API_KEY = previousKey;
    }
  });

  it('classifies Groq authentication, model, quota, service, and network failures distinctly', async () => {
    const previousKey = process.env.GROQ_API_KEY;
    process.env.GROQ_API_KEY = 'gsk_test_dummy_key';

    try {
      const statusCases = [
        [401, 'VOICE_PROVIDER_AUTH_ERROR', 502],
        [403, 'VOICE_PROVIDER_AUTH_ERROR', 502],
        [400, 'VOICE_PROVIDER_MODEL_ERROR', 502],
        [404, 'VOICE_PROVIDER_MODEL_ERROR', 502],
        [429, 'VOICE_PROVIDER_RATE_LIMITED', 429],
        [503, 'VOICE_PROVIDER_UNAVAILABLE', 503],
      ];

      for (const [status, code, responseStatus] of statusCases) {
        await assert.rejects(
          () =>
            callGroqJson({
              messages: [{ role: 'user', content: 'test' }],
              fetchImpl: async () => ({ ok: false, status }),
            }),
          (err) =>
            err instanceof GroqProviderError &&
            err.code === code &&
            err.statusCode === responseStatus
        );
      }

      await assert.rejects(
        () =>
          callGroqJson({
            messages: [{ role: 'user', content: 'test' }],
            fetchImpl: async () => {
              throw new TypeError('simulated network error');
            },
          }),
        (err) => err.code === 'VOICE_PROVIDER_NETWORK_ERROR'
      );
    } finally {
      if (previousKey === undefined) delete process.env.GROQ_API_KEY;
      else process.env.GROQ_API_KEY = previousKey;
    }
  });
});
