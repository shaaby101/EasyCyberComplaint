import { INCIDENTS } from '../data/incidents.js';
import { QUESTIONS_BY_INCIDENT } from '../data/questions.js';
import { isSupportedLanguage, normalizeLanguage } from '../data/languages.js';
import { t } from '../services/translationService.js';

export function getIncidents(req, res) {
  const requestedLang = req.query?.language;
  if (requestedLang !== undefined && !isSupportedLanguage(requestedLang)) {
    return res.status(400).json({
      success: false,
      code: 'INVALID_LANGUAGE',
      error: t('en', 'errors.invalidLanguage'),
    });
  }

  const lang = normalizeLanguage(requestedLang);

  const translateQuestions = (questions) =>
    questions.map((q) => ({
      ...q,
      label: t(lang, q.labelKey),
      ...(q.helperKey ? { helper: t(lang, q.helperKey) } : {}),
      ...(q.placeholderKey ? { placeholder: t(lang, q.placeholderKey) } : {}),
      ...(q.options
        ? {
            options: q.options.map((opt) => ({
              ...opt,
              label: t(lang, opt.labelKey),
            })),
          }
        : {}),
    }));

  const questionsByIncident = {};
  for (const [incidentId, questions] of Object.entries(QUESTIONS_BY_INCIDENT)) {
    questionsByIncident[incidentId] = translateQuestions(questions);
  }

  const incidents = INCIDENTS.map((inc) => ({
    ...inc,
    title: t(lang, inc.titleKey),
    shortDesc: t(lang, inc.shortDescKey),
    urgencyHint: t(lang, inc.urgencyHintKey),
    questions: questionsByIncident[inc.id] || [],
  }));

  return res.json({
    success: true,
    language: lang,
    incidents,
    questionsByIncident,
  });
}
