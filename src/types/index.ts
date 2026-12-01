export type Language = 'en' | 'kn' | 'hi';

export type IncidentId =
  | 'financial-fraud'
  | 'otp-pin-shared'
  | 'suspicious-app'
  | 'online-threats';

export type PriorityLevel = 'URGENT' | 'HIGH' | 'RECOMMENDED';

export type QuestionType = 'radio' | 'select' | 'text';

export interface QuestionOption {
  value: string;
  labelKey: string;
}

export interface QuestionDefinition {
  id: string;
  type: QuestionType;
  required: boolean;
  labelKey: string;
  helperKey?: string;
  placeholderKey?: string;
  options?: QuestionOption[];
}

export type QuestionnaireAnswers = Record<string, string>;

export interface RecommendationLink {
  labelKey: string;
  url: string;
  isPhone?: boolean;
}

export interface RecommendationTemplate {
  id: string;
  priority: PriorityLevel;
  titleKey: string;
  descriptionKey: string;
  whyItMattersKey: string;
  link?: RecommendationLink;
  /**
   * Optional condition evaluator against the user's questionnaire answers.
   * When omitted, the recommendation is always included for the incident.
   */
  condition?: (answers: QuestionnaireAnswers) => boolean;
}

export interface GeneratedAction {
  id: string;
  number: number;
  priority: PriorityLevel;
  titleKey: string;
  descriptionKey: string;
  whyItMattersKey: string;
  link?: RecommendationLink;
}

export interface IncidentDefinition {
  id: IncidentId;
  iconName: 'credit-card' | 'key-round' | 'smartphone-nfc' | 'shield-alert';
  titleKey: string;
  shortDescKey: string;
  urgencyHintKey: string;
}

export interface EvidenceItemDefinition {
  id: string;
  labelKey: string;
  hintKey: string;
}

export type ChecklistState = Record<string, boolean>;

export interface ValidationErrors {
  [questionId: string]: string;
}
