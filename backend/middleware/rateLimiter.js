import rateLimit from 'express-rate-limit';
import { isSupportedLanguage } from '../data/languages.js';
import { t } from '../services/translationService.js';

function getRequestLanguage(req) {
  const bodyLang = req.body?.language;
  const queryLang = req.query?.language;
  if (isSupportedLanguage(bodyLang)) return bodyLang;
  if (isSupportedLanguage(queryLang)) return queryLang;
  return 'en';
}

export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    const lang = getRequestLanguage(req);
    res.status(429).json({
      success: false,
      code: 'RATE_LIMITED',
      error: t(lang, 'errors.rateLimited'),
    });
  },
});

export const voiceIntakeRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    const lang = getRequestLanguage(req);
    res.status(429).json({
      success: false,
      code: 'RATE_LIMITED',
      error: t(lang, 'errors.rateLimited'),
    });
  },
});
