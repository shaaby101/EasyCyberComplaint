import { normalizeLanguage } from '../data/languages.js';
import { t } from '../services/translationService.js';
import { GroqProviderError } from '../services/groqService.js';

export function notFoundHandler(req, res) {
  const lang = normalizeLanguage(req.query?.language || req.body?.language);
  res.status(404).json({
    success: false,
    code: 'NOT_FOUND',
    error: t(lang, 'errors.notFound'),
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  const lang = normalizeLanguage(req.body?.language || req.query?.language);

  if (err?.type === 'entity.too.large') {
    return res.status(413).json({
      success: false,
      code: 'PAYLOAD_TOO_LARGE',
      error: t(lang, 'errors.payloadTooLarge'),
    });
  }

  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      code: 'INVALID_JSON',
      error: t(lang, 'errors.invalidAnswers'),
    });
  }

  if (err?.code === 'CORS_FORBIDDEN') {
    return res.status(403).json({
      success: false,
      code: 'CORS_FORBIDDEN',
      error: 'Origin not allowed.',
    });
  }

  if (err instanceof GroqProviderError) {
    console.error(`[SAHAYA Voice] ${err.code}: ${err.message}`);
    const errorMessages = {
      VOICE_INVALID_RESPONSE: 'errors.voiceInvalidResponse',
      VOICE_PROVIDER_AUTH_ERROR: 'errors.voiceProviderAuth',
      VOICE_PROVIDER_MODEL_ERROR: 'errors.voiceProviderModel',
      VOICE_PROVIDER_RATE_LIMITED: 'errors.voiceProviderRateLimited',
      VOICE_PROVIDER_NETWORK_ERROR: 'errors.voiceProviderNetwork',
      VOICE_PROVIDER_TIMEOUT: 'errors.voiceProviderTimeout',
      VOICE_PROVIDER_REQUEST_ERROR: 'errors.voiceProviderRequest',
    };
    const key = errorMessages[err.code] || 'errors.voiceProviderUnavailable';
    return res.status(err.statusCode).json({
      success: false,
      code: err.code,
      error: t(lang, key),
    });
  }

  // Never log req.body or transcript contents to protect user privacy
  console.error(`[SAHAYA API Error] ${req.method} ${req.path} -> ${err?.name || 'Error'}`);

  return res.status(500).json({
    success: false,
    code: 'INTERNAL_ERROR',
    error: t(lang, 'errors.internalError'),
  });
}
