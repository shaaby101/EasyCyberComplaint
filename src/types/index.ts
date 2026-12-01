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
  label?: string;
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
  title?: string;
  description?: string;
  whyItMatters?: string;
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
  label?: string;
  description?: string;
}

export interface PrioritySummary {
  highestPriority: PriorityLevel;
  counts: Record<PriorityLevel, number>;
  totalActions: number;
  headline: string;
  summary: string;
}

export interface OfficialResource {
  id: string;
  title: string;
  description: string;
  label: string;
  url: string | null;
  isPhone: boolean;
  number?: string;
}

export interface AssessmentResponse {
  success: boolean;
  incidentId: IncidentId;
  language: Language;
  prioritySummary: PrioritySummary;
  actions: GeneratedAction[];
  evidenceChecklist: EvidenceItemDefinition[];
  officialResources: OfficialResource[];
}

export interface VoiceIntakeApiResponse {
  success: boolean;
  incidentId: IncidentId | null;
  answers: QuestionnaireAnswers;
  unansweredQuestions: string[];
  draftSummary: string;
  requiresReview: boolean;
  needsManualSelection?: boolean;
  confidence?: 'high' | 'medium' | 'low';
  contradictionsDetected?: boolean;
  warnings?: string[];
}

export interface BackendLanguageItem {
  code: Language;
  name: string;
  nativeLabel: string;
  speechLocale: string;
}

export interface LanguagesApiResponse {
  success: boolean;
  languages: BackendLanguageItem[];
}

export interface IncidentsApiResponse {
  success: boolean;
  language: Language;
  incidents: IncidentDefinition[];
  questionsByIncident: Record<IncidentId, QuestionDefinition[]>;
}

export type ChecklistState = Record<string, boolean>;

export interface UploadedEvidenceFile {
  name: string;
  type: string;
  size: number;
  lastModified: number;
}

export interface ValidationErrors {
  [questionId: string]: string;
}
