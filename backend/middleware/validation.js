import { isValidIncidentId } from '../data/incidents.js';
import { isSupportedLanguage, normalizeLanguage } from '../data/languages.js';
import { QUESTIONS_BY_INCIDENT } from '../data/questions.js';
import { t } from '../services/translationService.js';
import { containsSensitiveDigitSequence } from '../services/voiceExtractionService.js';

export function validateAssessRequest(req, res, next) {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({
      success: false,
      code: 'INVALID_REQUEST',
      error: t('en', 'errors.invalidIncident'),
    });
  }

  const { incidentId, answers, language } = body;

  if (language !== undefined && !isSupportedLanguage(language)) {
    return res.status(400).json({
      success: false,
      code: 'INVALID_LANGUAGE',
      error: t('en', 'errors.invalidLanguage'),
    });
  }

  const lang = normalizeLanguage(language);

  if (!isValidIncidentId(incidentId)) {
    return res.status(400).json({
      success: false,
      code: 'INVALID_INCIDENT',
      error: t(lang, 'errors.invalidIncident'),
    });
  }

  if (
    answers !== undefined &&
    (answers === null || typeof answers !== 'object' || Array.isArray(answers))
  ) {
    return res.status(400).json({
      success: false,
      code: 'INVALID_ANSWERS',
      error: t(lang, 'errors.invalidAnswers'),
    });
  }

  const safeAnswers = answers ?? {};
  const questionDefs = QUESTIONS_BY_INCIDENT[incidentId] || [];
  const questionMap = new Map(questionDefs.map((q) => [q.id, q]));

  for (const [qId, rawVal] of Object.entries(safeAnswers)) {
    const qDef = questionMap.get(qId);
    if (!qDef) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_QUESTION_ID',
        error: t(lang, 'errors.invalidAnswerValue'),
      });
    }

    if (rawVal === undefined || rawVal === null || rawVal === '') {
      continue;
    }

    if (typeof rawVal !== 'string') {
      return res.status(400).json({
        success: false,
        code: 'INVALID_ANSWER_VALUE',
        error: t(lang, 'errors.invalidAnswerValue'),
      });
    }

    const trimmed = rawVal.trim();
    if (!trimmed) continue;

    if (qDef.type === 'text') {
      if (trimmed.length > 160 || containsSensitiveDigitSequence(trimmed)) {
        return res.status(400).json({
          success: false,
          code: 'INVALID_ANSWER_VALUE',
          error: t(lang, 'errors.invalidAnswerValue'),
        });
      }
    } else {
      const validOptions = new Set((qDef.options || []).map((opt) => opt.value));
      if (!validOptions.has(trimmed)) {
        return res.status(400).json({
          success: false,
          code: 'INVALID_ANSWER_VALUE',
          error: t(lang, 'errors.invalidAnswerValue'),
        });
      }
    }
  }

  req.validatedBody = {
    incidentId,
    answers: safeAnswers,
    language: lang,
  };
  return next();
}

export function validateVoiceIntakeRequest(req, res, next) {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({
      success: false,
      code: 'MISSING_TRANSCRIPT',
      error: t('en', 'errors.missingTranscript'),
    });
  }

  const { transcript, language } = body;

  if (language !== undefined && !isSupportedLanguage(language)) {
    return res.status(400).json({
      success: false,
      code: 'INVALID_LANGUAGE',
      error: t('en', 'errors.invalidLanguage'),
    });
  }

  const lang = normalizeLanguage(language);

  if (typeof transcript !== 'string' || !transcript.trim()) {
    return res.status(400).json({
      success: false,
      code: 'MISSING_TRANSCRIPT',
      error: t(lang, 'errors.missingTranscript'),
    });
  }

  if (transcript.trim().length > 3000) {
    return res.status(400).json({
      success: false,
      code: 'TRANSCRIPT_TOO_LONG',
      error: t(lang, 'errors.transcriptTooLong'),
    });
  }

  req.validatedVoiceBody = {
    transcript: transcript.trim(),
    language: lang,
  };
  return next();
}
