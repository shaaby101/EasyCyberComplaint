import { DEMO_RECOMMENDATIONS } from '../data/demoRecommendations';
import {
  GeneratedAction,
  IncidentId,
  PriorityLevel,
  QuestionnaireAnswers,
} from '../types';

const PRIORITY_RANK: Record<PriorityLevel, number> = {
  URGENT: 0,
  HIGH: 1,
  RECOMMENDED: 2,
};

/**
 * Selects and orders illustrative demo recommendations based on the chosen
 * incident category and the user's questionnaire responses.
 *
 * NOTE: Uses local sample data only; no backend or live assessment is performed.
 */
export function generateDemoRecommendations(
  incidentId: IncidentId | null,
  answers: QuestionnaireAnswers
): GeneratedAction[] {
  if (!incidentId) {
    return [];
  }

  const templates = DEMO_RECOMMENDATIONS[incidentId];
  if (!templates || templates.length === 0) {
    return [];
  }

  const matching = templates.filter((item) =>
    item.condition ? item.condition(answers) : true
  );

  // Fallback to all non-conditional or full list if every conditional filtered out
  const selected = matching.length > 0 ? matching : templates;

  const sorted = [...selected].sort(
    (a, b) => PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
  );

  return sorted.map((item, idx) => ({
    id: item.id,
    number: idx + 1,
    priority: item.priority,
    titleKey: item.titleKey,
    descriptionKey: item.descriptionKey,
    whyItMattersKey: item.whyItMattersKey,
    link: item.link,
  }));
}
