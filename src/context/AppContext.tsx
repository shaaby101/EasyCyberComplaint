import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AssessmentResponse,
  BackendLanguageItem,
  ChecklistState,
  GeneratedAction,
  IncidentDefinition,
  IncidentId,
  Language,
  QuestionDefinition,
  QuestionnaireAnswers,
  UploadedEvidenceFile,
} from '../types';
import { INCIDENTS } from '../data/incidents';
import { QUESTIONS_BY_INCIDENT } from '../data/questions';
import { LANGUAGE_OPTIONS, translate } from '../i18n/translations';
import {
  ApiError,
  fetchIncidents,
  fetchLanguages,
  submitAssessment,
} from '../services/api';

const STORAGE_KEY = 'sahaya_demo_session_v1';

const VALID_INCIDENTS: IncidentId[] = [
  'financial-fraud',
  'otp-pin-shared',
  'suspicious-app',
  'online-threats',
];

const VALID_LANGUAGES: Language[] = ['en', 'kn', 'hi'];

const DEFAULT_LANGUAGES: BackendLanguageItem[] = LANGUAGE_OPTIONS.map((item) => ({
  code: item.code,
  name: item.englishLabel,
  nativeLabel: item.nativeLabel,
  speechLocale: item.code === 'kn' ? 'kn-IN' : item.code === 'hi' ? 'hi-IN' : 'en-IN',
}));

interface PersistedState {
  language: Language;
  selectedIncident: IncidentId | null;
  answersByIncident: Partial<Record<IncidentId, QuestionnaireAnswers>>;
  voicePrefilledByIncident: Partial<Record<IncidentId, string[]>>;
  incidentNarrative: string;
  uploadedEvidence: UploadedEvidenceFile[];
  checklist: ChecklistState;
  assessment: AssessmentResponse | null;
}

const DEFAULT_PERSISTED_STATE: PersistedState = {
  language: 'en',
  selectedIncident: null,
  answersByIncident: {},
  voicePrefilledByIncident: {},
  incidentNarrative: '',
  uploadedEvidence: [],
  checklist: {},
  assessment: null,
};

function loadInitialState(): PersistedState {
  if (typeof window === 'undefined') {
    return DEFAULT_PERSISTED_STATE;
  }

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PERSISTED_STATE;
    }

    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const language = VALID_LANGUAGES.includes(parsed.language as Language)
      ? (parsed.language as Language)
      : 'en';

    const selectedIncident = VALID_INCIDENTS.includes(parsed.selectedIncident as IncidentId)
      ? (parsed.selectedIncident as IncidentId)
      : null;

    const answersByIncident =
      parsed.answersByIncident && typeof parsed.answersByIncident === 'object'
        ? parsed.answersByIncident
        : {};

    const voicePrefilledByIncident =
      parsed.voicePrefilledByIncident && typeof parsed.voicePrefilledByIncident === 'object'
        ? parsed.voicePrefilledByIncident
        : {};

    const incidentNarrative =
      typeof parsed.incidentNarrative === 'string' ? parsed.incidentNarrative : '';
    const uploadedEvidence = Array.isArray(parsed.uploadedEvidence)
      ? parsed.uploadedEvidence.filter(
          (file) =>
            file &&
            typeof file.name === 'string' &&
            typeof file.type === 'string' &&
            Number.isFinite(file.size) &&
            file.size >= 0 &&
            Number.isFinite(file.lastModified)
        )
      : [];

    const checklist =
      parsed.checklist && typeof parsed.checklist === 'object' ? parsed.checklist : {};

    const assessment =
      parsed.assessment &&
      typeof parsed.assessment === 'object' &&
      VALID_INCIDENTS.includes(parsed.assessment.incidentId as IncidentId)
        ? parsed.assessment
        : null;

    return {
      language,
      selectedIncident,
      answersByIncident,
      voicePrefilledByIncident,
      incidentNarrative,
      uploadedEvidence,
      checklist,
      assessment,
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

interface ApplyVoiceIntakeOptions {
  replaceExisting?: boolean;
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  languages: BackendLanguageItem[];
  incidents: IncidentDefinition[];
  questionsByIncident: Record<IncidentId, QuestionDefinition[]>;
  selectedIncident: IncidentId | null;
  selectIncident: (id: IncidentId) => void;
  applyVoiceIntake: (
    id: IncidentId,
    prefilledAnswers: QuestionnaireAnswers,
    options?: ApplyVoiceIntakeOptions
  ) => void;
  answers: QuestionnaireAnswers;
  answersByIncident: Partial<Record<IncidentId, QuestionnaireAnswers>>;
  voicePrefilledKeys: string[];
  incidentNarrative: string;
  setIncidentNarrative: (narrative: string) => void;
  uploadedEvidence: UploadedEvidenceFile[];
  addUploadedEvidence: (files: FileList | File[]) => void;
  removeUploadedEvidence: (index: number) => void;
  setAnswer: (questionId: string, value: string) => void;
  checklist: ChecklistState;
  toggleChecklistItem: (itemId: string) => void;
  assessment: AssessmentResponse | null;
  assessmentLoading: boolean;
  assessmentError: string | null;
  runAssessment: () => Promise<boolean>;
  recommendations: GeneratedAction[];
  isDemoMode: boolean;
  resetSession: () => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [incidents, setIncidents] = useState<IncidentDefinition[]>(INCIDENTS);
  const [questionsByIncident, setQuestionsByIncident] =
    useState<Record<IncidentId, QuestionDefinition[]>>(QUESTIONS_BY_INCIDENT);
  const [languages, setLanguages] = useState<BackendLanguageItem[]>(DEFAULT_LANGUAGES);
  const [assessmentLoading, setAssessmentLoading] = useState(false);
  const [assessmentError, setAssessmentError] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing errors gracefully
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.lang = state.language;
  }, [state.language]);

  // Sync supported languages from backend (with safe local fallback)
  useEffect(() => {
    let active = true;
    fetchLanguages()
      .then((res) => {
        if (active && res.success && Array.isArray(res.languages) && res.languages.length > 0) {
          setLanguages(res.languages);
        }
      })
      .catch(() => {
        // Keep static language options if backend is unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  // Sync incident & questionnaire definitions from backend (with safe local fallback)
  useEffect(() => {
    let active = true;
    fetchIncidents(state.language)
      .then((res) => {
        if (!active || !res.success) return;
        if (Array.isArray(res.incidents) && res.incidents.length > 0) {
          setIncidents(res.incidents);
        }
        if (res.questionsByIncident && typeof res.questionsByIncident === 'object') {
          setQuestionsByIncident((prev) => ({
            ...prev,
            ...res.questionsByIncident,
          }));
        }
      })
      .catch(() => {
        // Retain static definitions when backend is offline so manual questionnaire still works
      });
    return () => {
      active = false;
    };
  }, [state.language]);

  const setLanguage = useCallback((lang: Language) => {
    setState((prev) => ({
      ...prev,
      language: lang,
    }));
  }, []);

  const selectIncident = useCallback((id: IncidentId) => {
    setAssessmentError(null);
    setState((prev) => ({
      ...prev,
      selectedIncident: id,
      assessment: prev.assessment?.incidentId === id ? prev.assessment : null,
    }));
  }, []);

  const applyVoiceIntake = useCallback(
    (
      id: IncidentId,
      prefilledAnswers: QuestionnaireAnswers,
      options: ApplyVoiceIntakeOptions = {}
    ) => {
      const replaceExisting = Boolean(options.replaceExisting);
      setAssessmentError(null);

      setState((prev) => {
        const existing = prev.answersByIncident[id] ?? {};
        const mergedAnswers: QuestionnaireAnswers = replaceExisting ? {} : { ...existing };
        const prefilledKeys = new Set<string>(
          replaceExisting ? [] : prev.voicePrefilledByIncident[id] ?? []
        );

        for (const [key, val] of Object.entries(prefilledAnswers)) {
          if (typeof val !== 'string' || !val.trim()) continue;
          const existingVal = existing[key] ?? '';
          if (replaceExisting || !existingVal.trim()) {
            mergedAnswers[key] = val;
            prefilledKeys.add(key);
          }
        }

        return {
          ...prev,
          selectedIncident: id,
          answersByIncident: {
            ...prev.answersByIncident,
            [id]: mergedAnswers,
          },
          voicePrefilledByIncident: {
            ...prev.voicePrefilledByIncident,
            [id]: Array.from(prefilledKeys),
          },
          // Require victim to review & submit questionnaire before generating response plan
          assessment: prev.assessment?.incidentId === id ? null : prev.assessment,
        };
      });
    },
    []
  );

  const setAnswer = useCallback((questionId: string, value: string) => {
    setAssessmentError(null);
    setState((prev) => {
      if (!prev.selectedIncident) {
        return prev;
      }
      const incidentId = prev.selectedIncident;
      const existing = prev.answersByIncident[incidentId] ?? {};
      const currentPrefilled = prev.voicePrefilledByIncident[incidentId] ?? [];

      return {
        ...prev,
        answersByIncident: {
          ...prev.answersByIncident,
          [incidentId]: {
            ...existing,
            [questionId]: value,
          },
        },
        voicePrefilledByIncident: {
          ...prev.voicePrefilledByIncident,
          [incidentId]: currentPrefilled.filter((k) => k !== questionId),
        },
        assessment: prev.assessment?.incidentId === incidentId ? null : prev.assessment,
      };
    });
  }, []);

  const toggleChecklistItem = useCallback((itemId: string) => {
    setState((prev) => ({
      ...prev,
      checklist: {
        ...prev.checklist,
        [itemId]: !prev.checklist[itemId],
      },
    }));
  }, []);

  const setIncidentNarrative = useCallback((incidentNarrative: string) => {
    setState((prev) => ({
      ...prev,
      incidentNarrative,
    }));
  }, []);

  const addUploadedEvidence = useCallback((files: FileList | File[]) => {
    const metadata = Array.from(files, (file) => ({
      name: file.name,
      type: file.type,
      size: file.size,
      lastModified: file.lastModified,
    }));
    setState((prev) => ({
      ...prev,
      uploadedEvidence: [...prev.uploadedEvidence, ...metadata],
    }));
  }, []);

  const removeUploadedEvidence = useCallback((index: number) => {
    setState((prev) => ({
      ...prev,
      uploadedEvidence: prev.uploadedEvidence.filter((_, fileIndex) => fileIndex !== index),
    }));
  }, []);

  const resetSession = useCallback(() => {
    setAssessmentError(null);
    setAssessmentLoading(false);
    setState((prev) => ({
      language: prev.language,
      selectedIncident: null,
      answersByIncident: {},
      voicePrefilledByIncident: {},
      incidentNarrative: '',
      uploadedEvidence: [],
      checklist: {},
      assessment: null,
    }));
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore gracefully
    }
  }, []);

  const answers = useMemo<QuestionnaireAnswers>(() => {
    if (!state.selectedIncident) {
      return {};
    }
    return state.answersByIncident[state.selectedIncident] ?? {};
  }, [state.selectedIncident, state.answersByIncident]);

  const voicePrefilledKeys = useMemo<string[]>(() => {
    if (!state.selectedIncident) {
      return [];
    }
    return state.voicePrefilledByIncident[state.selectedIncident] ?? [];
  }, [state.selectedIncident, state.voicePrefilledByIncident]);

  const runAssessment = useCallback(async (): Promise<boolean> => {
    if (!state.selectedIncident) {
      return false;
    }

    setAssessmentLoading(true);
    setAssessmentError(null);

    try {
      const response = await submitAssessment({
        incidentId: state.selectedIncident,
        answers,
        language: state.language,
      });

      setState((prev) => ({
        ...prev,
        assessment: response,
      }));
      return true;
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : 'Unable to reach the SAHAYA assessment service. Please try again.';
      setAssessmentError(message);
      return false;
    } finally {
      setAssessmentLoading(false);
    }
  }, [state.selectedIncident, answers, state.language]);

  // Refresh existing backend assessment automatically if user switches UI language
  useEffect(() => {
    if (
      state.assessment &&
      state.selectedIncident &&
      state.assessment.incidentId === state.selectedIncident &&
      state.assessment.language !== state.language
    ) {
      void runAssessment();
    }
  }, [state.assessment, state.selectedIncident, state.language, runAssessment]);

  const activeAssessment = useMemo<AssessmentResponse | null>(() => {
    if (!state.assessment || !state.selectedIncident) {
      return null;
    }
    return state.assessment.incidentId === state.selectedIncident ? state.assessment : null;
  }, [state.assessment, state.selectedIncident]);

  const recommendations = useMemo<GeneratedAction[]>(() => {
    return activeAssessment?.actions ?? [];
  }, [activeAssessment]);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      return translate(state.language, key, vars);
    },
    [state.language]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      language: state.language,
      setLanguage,
      languages,
      incidents,
      questionsByIncident,
      selectedIncident: state.selectedIncident,
      selectIncident,
      applyVoiceIntake,
      answers,
      answersByIncident: state.answersByIncident,
      voicePrefilledKeys,
      incidentNarrative: state.incidentNarrative,
      setIncidentNarrative,
      uploadedEvidence: state.uploadedEvidence,
      addUploadedEvidence,
      removeUploadedEvidence,
      setAnswer,
      checklist: state.checklist,
      toggleChecklistItem,
      assessment: activeAssessment,
      assessmentLoading,
      assessmentError,
      runAssessment,
      recommendations,
      isDemoMode: false,
      resetSession,
      t,
    }),
    [
      state.language,
      setLanguage,
      languages,
      incidents,
      questionsByIncident,
      state.selectedIncident,
      selectIncident,
      applyVoiceIntake,
      answers,
      state.answersByIncident,
      voicePrefilledKeys,
      state.incidentNarrative,
      setIncidentNarrative,
      state.uploadedEvidence,
      addUploadedEvidence,
      removeUploadedEvidence,
      setAnswer,
      state.checklist,
      toggleChecklistItem,
      activeAssessment,
      assessmentLoading,
      assessmentError,
      runAssessment,
      recommendations,
      resetSession,
      t,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
