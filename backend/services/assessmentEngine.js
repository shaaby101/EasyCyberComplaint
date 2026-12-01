import { isValidIncidentId } from '../data/incidents.js';
import { normalizeLanguage } from '../data/languages.js';
import { EVIDENCE_ITEMS } from '../data/evidenceItems.js';
import { OFFICIAL_RESOURCES } from '../data/officialResources.js';
import { PRIORITY_RANK } from '../rules/actionCatalog.js';
import { evaluateFinancialFraud } from '../rules/financialFraudRules.js';
import { evaluateOtpPinShared } from '../rules/otpPinSharedRules.js';
import { evaluateSuspiciousApp } from '../rules/suspiciousAppRules.js';
import { evaluateOnlineThreats } from '../rules/onlineThreatsRules.js';
import { t } from './translationService.js';

const EVALUATORS = {
  'financial-fraud': evaluateFinancialFraud,
  'otp-pin-shared': evaluateOtpPinShared,
  'suspicious-app': evaluateSuspiciousApp,
  'online-threats': evaluateOnlineThreats,
};

const EVIDENCE_MAP = new Map(EVIDENCE_ITEMS.map((item) => [item.id, item]));

function deduplicateActions(actions) {
  const seen = new Set();
  const unique = [];
  for (const action of actions) {
    if (!seen.has(action.id)) {
      seen.add(action.id);
      unique.push(action);
    }
  }
  return unique;
}

function formatPrioritySummary(actions, summaryKey, language) {
  const counts = {
    URGENT: 0,
    HIGH: 0,
    RECOMMENDED: 0,
  };
  for (const action of actions) {
    if (action.priority in counts) {
      counts[action.priority] += 1;
    }
  }

  let highestPriority = 'RECOMMENDED';
  if (counts.URGENT > 0) highestPriority = 'URGENT';
  else if (counts.HIGH > 0) highestPriority = 'HIGH';

  return {
    highestPriority,
    counts,
    totalActions: actions.length,
    headline: t(language, `${summaryKey}.headline`),
    summary: t(language, `${summaryKey}.summary`),
  };
}

function buildEvidenceChecklist(evidenceIds, language) {
  const seen = new Set();
  const items = [];

  for (const id of evidenceIds) {
    if (seen.has(id)) continue;
    const def = EVIDENCE_MAP.get(id);
    if (!def) continue;
    seen.add(id);
    items.push({
      id: def.id,
      labelKey: def.labelKey,
      hintKey: def.hintKey,
      label: t(language, def.labelKey),
      description: t(language, def.hintKey),
    });
  }

  return items;
}

function buildOfficialResources(resourceKeys, language) {
  const seen = new Set();
  const resources = [];

  for (const key of resourceKeys) {
    if (seen.has(key)) continue;
    const def = OFFICIAL_RESOURCES[key];
    if (!def) continue;
    seen.add(key);
    resources.push({
      id: def.id,
      title: t(language, def.titleKey),
      description: t(language, def.descriptionKey),
      label: t(language, def.labelKey),
      url: def.url,
      isPhone: Boolean(def.isPhone),
      ...(def.number ? { number: def.number } : {}),
    });
  }

  return resources;
}

/**
 * Deterministic incident assessment engine.
 * Evaluates questionnaire answers and returns prioritized GeneratedAction items,
 * priority summary, relevant evidence checklist items, and official resources.
 */
export function assessIncident({ incidentId, answers = {}, language = 'en' }) {
  if (!isValidIncidentId(incidentId)) {
    throw new Error(`Unsupported incidentId: ${String(incidentId)}`);
  }

  const lang = normalizeLanguage(language);
  const safeAnswers = answers && typeof answers === 'object' && !Array.isArray(answers) ? answers : {};
  const evaluator = EVALUATORS[incidentId];
  const { actions: rawActions, summaryKey, evidenceIds, resourceKeys } = evaluator(safeAnswers);

  const uniqueActions = deduplicateActions(rawActions);
  const sorted = [...uniqueActions].sort(
    (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  );

  const actions = sorted.map((item, idx) => ({
    id: item.id,
    number: idx + 1,
    priority: item.priority,
    titleKey: item.titleKey,
    descriptionKey: item.descriptionKey,
    whyItMattersKey: item.whyItMattersKey,
    title: t(lang, item.titleKey),
    description: t(lang, item.descriptionKey),
    whyItMatters: t(lang, item.whyItMattersKey),
    ...(item.link
      ? {
          link: {
            labelKey: item.link.labelKey,
            label: t(lang, item.link.labelKey),
            url: item.link.url,
            ...(item.link.isPhone ? { isPhone: true } : {}),
          },
        }
      : {}),
  }));

  return {
    success: true,
    incidentId,
    language: lang,
    prioritySummary: formatPrioritySummary(actions, summaryKey, lang),
    actions,
    evidenceChecklist: buildEvidenceChecklist(evidenceIds, lang),
    officialResources: buildOfficialResources(resourceKeys, lang),
  };
}
