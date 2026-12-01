import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ChecklistState,
  GeneratedAction,
  IncidentId,
  Language,
  QuestionnaireAnswers,
} from '../types';
import { translate } from '../i18n/translations';
import { generateDemoRecommendations } from '../utils/recommendationEngine';

const STORAGE_KEY = 'sahaya_demo_session_v1';

const VALID_INCIDENTS: IncidentId[] = [
  'financial-fraud',
  'otp-pin-shared',
  'suspicious-app',
  'online-threats',
];

const VALID_LANGUAGES: Language[] = ['en', 'kn', 'hi'];

interface PersistedState {
  language: Language;
  selectedIncident: IncidentId | null;
  answersByIncident: Partial<Record<IncidentId, QuestionnaireAnswers>>;
  checklist: ChecklistState;
}

const DEFAULT_PERSISTED_STATE: PersistedState = {
  language: 'en',
  selectedIncident: null,
  answersByIncident: {},
  checklist: {},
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

    const checklist =
      parsed.checklist && typeof parsed.checklist === 'object' ? parsed.checklist : {};

    return {
      language,
      selectedIncident,
      answersByIncident,
      checklist,
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  selectedIncident: IncidentId | null;
  selectIncident: (id: IncidentId) => void;
  applyVoiceIntake: (id: IncidentId, prefilledAnswers: QuestionnaireAnswers) => void;
  answers: QuestionnaireAnswers;
  setAnswer: (questionId: string, value: string) => void;
  checklist: ChecklistState;
  toggleChecklistItem: (itemId: string) => void;
  recommendations: GeneratedAction[];
  isDemoMode: boolean;
  resetSession: () => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);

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

  const setLanguage = useCallback((lang: Language) => {
    setState((prev) => ({
      ...prev,
      language: lang,
    }));
  }, []);

  const selectIncident = useCallback((id: IncidentId) => {
    setState((prev) => ({
      ...prev,
      selectedIncident: id,
    }));
  }, []);

  const applyVoiceIntake = useCallback(
    (id: IncidentId, prefilledAnswers: QuestionnaireAnswers) => {
      setState((prev) => ({
        ...prev,
        selectedIncident: id,
        answersByIncident: {
          ...prev.answersByIncident,
          [id]: {
            ...(prev.answersByIncident[id] ?? {}),
            ...prefilledAnswers,
          },
        },
      }));
    },
    []
  );

  const setAnswer = useCallback((questionId: string, value: string) => {
    setState((prev) => {
      if (!prev.selectedIncident) {
        return prev;
      }
      const existing = prev.answersByIncident[prev.selectedIncident] ?? {};
      return {
        ...prev,
        answersByIncident: {
          ...prev.answersByIncident,
          [prev.selectedIncident]: {
            ...existing,
            [questionId]: value,
          },
        },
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

  const resetSession = useCallback(() => {
    setState((prev) => ({
      language: prev.language,
      selectedIncident: null,
      answersByIncident: {},
      checklist: {},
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

  const recommendations = useMemo<GeneratedAction[]>(() => {
    return generateDemoRecommendations(state.selectedIncident, answers);
  }, [state.selectedIncident, answers]);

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
      selectedIncident: state.selectedIncident,
      selectIncident,
      applyVoiceIntake,
      answers,
      setAnswer,
      checklist: state.checklist,
      toggleChecklistItem,
      recommendations,
      isDemoMode: true,
      resetSession,
      t,
    }),
    [
      state.language,
      state.selectedIncident,
      state.checklist,
      setLanguage,
      selectIncident,
      applyVoiceIntake,
      answers,
      setAnswer,
      toggleChecklistItem,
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
