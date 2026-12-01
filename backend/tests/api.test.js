import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app.js';
import { GroqProviderError } from '../services/groqService.js';

let server;
let baseUrl;
let mockMode = 'success';

const mockLlmCaller = async ({ messages }) => {
  if (mockMode === 'unavailable') {
    throw new GroqProviderError('Groq unavailable', {
      code: 'VOICE_PROVIDER_UNAVAILABLE',
      statusCode: 503,
    });
  }
  if (mockMode === 'auth_error') {
    throw new GroqProviderError('Groq rejected API credentials (HTTP 401).', {
      code: 'VOICE_PROVIDER_AUTH_ERROR',
      statusCode: 502,
    });
  }
  if (mockMode === 'model_error') {
    throw new GroqProviderError('Groq rejected the model or request (HTTP 400).', {
      code: 'VOICE_PROVIDER_MODEL_ERROR',
      statusCode: 502,
    });
  }
  if (mockMode === 'rate_limited') {
    throw new GroqProviderError('Groq rate limit or quota reached (HTTP 429).', {
      code: 'VOICE_PROVIDER_RATE_LIMITED',
      statusCode: 429,
    });
  }
  if (mockMode === 'network_error') {
    throw new GroqProviderError('Failed to reach Groq API due to a network error.', {
      code: 'VOICE_PROVIDER_NETWORK_ERROR',
      statusCode: 503,
    });
  }
  if (mockMode === 'invalid_json') {
    throw new GroqProviderError('Malformed JSON', {
      code: 'VOICE_INVALID_RESPONSE',
      statusCode: 502,
    });
  }
  const userText = messages[1]?.content || '';
  if (userText.includes('OTP')) {
    return {
      incidentId: 'otp-pin-shared',
      confidence: 'high',
      needsManualSelection: false,
      answers: {
        credentialType: 'otp',
        serviceInvolved: 'bank-upi',
      },
      contradictionsDetected: false,
      warnings: [],
      draftSummary: 'Victim shared an OTP related to a bank or UPI account.',
    };
  }
  return {
    incidentId: 'financial-fraud',
    confidence: 'high',
    needsManualSelection: false,
    answers: {
      whenHappened: '1-to-3-days',
      moneyTransferred: 'yes',
      paymentMethod: 'upi',
      contactedBank: 'no',
    },
    contradictionsDetected: false,
    warnings: [],
    draftSummary: 'Money was transferred via UPI and the bank has not yet been contacted.',
  };
};

before(async () => {
  const app = createApp({ llmCaller: mockLlmCaller });
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

describe('SAHAYA Backend HTTP API', () => {
  it('GET /api/health returns running status and security headers', async () => {
    const res = await fetch(`${baseUrl}/api/health`, {
      headers: { Origin: 'http://localhost:5173' },
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('access-control-allow-origin'), 'http://localhost:5173');
    assert.ok(res.headers.get('x-content-type-options'));
    const data = await res.json();
    assert.deepEqual(data, {
      success: true,
      message: 'SAHAYA backend is running',
    });
  });

  it('allows same-origin requests when deployed behind a Vercel URL', async () => {
    const res = await fetch(`${baseUrl}/api/health`, {
      headers: {
        Origin: `https://${new URL(baseUrl).host}`,
        'x-forwarded-proto': 'https',
      },
    });
    assert.equal(res.status, 200);
  });

  it('GET /api/languages returns English, Kannada, and Hindi', async () => {
    const res = await fetch(`${baseUrl}/api/languages`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.deepEqual(
      data.languages.map((l) => l.code),
      ['en', 'kn', 'hi']
    );
  });

  it('GET /api/incidents returns 4 categories and compatible questionnaire schema', async () => {
    const res = await fetch(`${baseUrl}/api/incidents?language=kn`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.success, true);
    assert.equal(data.language, 'kn');
    assert.equal(data.incidents.length, 4);
    assert.ok(data.questionsByIncident['financial-fraud'].length === 6);

    const invalidLangRes = await fetch(`${baseUrl}/api/incidents?language=fr`);
    assert.equal(invalidLangRes.status, 400);
  });

  it('POST /api/assess evaluates answers in en, kn, hi and rejects invalid payloads', async () => {
    for (const lang of ['en', 'kn', 'hi']) {
      const res = await fetch(`${baseUrl}/api/assess`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          incidentId: 'financial-fraud',
          answers: {
            whenHappened: 'within-2-hours',
            moneyTransferred: 'yes',
            paymentMethod: 'upi',
            contactedBank: 'no',
            hasTransactionId: 'yes',
          },
          language: lang,
        }),
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.success, true);
      assert.equal(data.incidentId, 'financial-fraud');
      assert.equal(data.language, lang);
      assert.ok(data.prioritySummary.headline);
      assert.ok(Array.isArray(data.actions) && data.actions.length >= 4);
      assert.ok(Array.isArray(data.evidenceChecklist) && data.evidenceChecklist.length >= 4);
      assert.ok(Array.isArray(data.officialResources) && data.officialResources.length >= 2);
    }

    const badIncident = await fetch(`${baseUrl}/api/assess`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ incidentId: 'invalid-type', answers: {}, language: 'en' }),
    });
    assert.equal(badIncident.status, 400);

    const badQuestionId = await fetch(`${baseUrl}/api/assess`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        incidentId: 'financial-fraud',
        answers: { unknownField: 'yes' },
        language: 'en',
      }),
    });
    assert.equal(badQuestionId.status, 400);

    const badOptionValue = await fetch(`${baseUrl}/api/assess`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        incidentId: 'financial-fraud',
        answers: { moneyTransferred: 'maybe-later' },
        language: 'en',
      }),
    });
    assert.equal(badOptionValue.status, 400);

    const sensitiveDigits = await fetch(`${baseUrl}/api/assess`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        incidentId: 'financial-fraud',
        answers: { bankOrAppNote: '4111 2222 3333 4444' },
        language: 'en',
      }),
    });
    assert.equal(sensitiveDigits.status, 400);
  });

  it('POST /api/voice-intake handles extraction, validation, and Groq failure gracefully', async () => {
    mockMode = 'success';
    const okRes = await fetch(`${baseUrl}/api/voice-intake`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        transcript: 'I shared my OTP with a caller pretending to be my bank.',
        language: 'en',
      }),
    });
    assert.equal(okRes.status, 200);
    const okData = await okRes.json();
    assert.equal(okData.success, true);
    assert.equal(okData.incidentId, 'otp-pin-shared');
    assert.deepEqual(okData.answers, {
      credentialType: 'otp',
      serviceInvolved: 'bank-upi',
    });
    assert.deepEqual(okData.unansweredQuestions, ['contactedProvider', 'serviceNameNote']);

    const emptyTranscript = await fetch(`${baseUrl}/api/voice-intake`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transcript: '   ', language: 'hi' }),
    });
    assert.equal(emptyTranscript.status, 400);

    mockMode = 'unavailable';
    const unavailableRes = await fetch(`${baseUrl}/api/voice-intake`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transcript: 'Money debited via UPI', language: 'kn' }),
    });
    assert.equal(unavailableRes.status, 503);
    const unavailableData = await unavailableRes.json();
    assert.equal(unavailableData.success, false);
    assert.equal(unavailableData.code, 'VOICE_PROVIDER_UNAVAILABLE');

    const providerErrors = [
      { mode: 'auth_error', status: 502, code: 'VOICE_PROVIDER_AUTH_ERROR' },
      { mode: 'model_error', status: 502, code: 'VOICE_PROVIDER_MODEL_ERROR' },
      { mode: 'rate_limited', status: 429, code: 'VOICE_PROVIDER_RATE_LIMITED' },
      { mode: 'network_error', status: 503, code: 'VOICE_PROVIDER_NETWORK_ERROR' },
    ];
    for (const providerError of providerErrors) {
      mockMode = providerError.mode;
      const errorRes = await fetch(`${baseUrl}/api/voice-intake`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: 'Money debited via UPI', language: 'en' }),
      });
      assert.equal(errorRes.status, providerError.status);
      const errorData = await errorRes.json();
      assert.equal(errorData.code, providerError.code);
      assert.ok(errorData.error);
    }

    mockMode = 'invalid_json';
    const invalidRes = await fetch(`${baseUrl}/api/voice-intake`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transcript: 'Money debited via UPI', language: 'en' }),
    });
    assert.equal(invalidRes.status, 502);
    const invalidData = await invalidRes.json();
    assert.equal(invalidData.code, 'VOICE_INVALID_RESPONSE');
    mockMode = 'success';
  });
});
