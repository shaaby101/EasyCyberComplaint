import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, RefreshCw, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Questionnaire } from '../components/Questionnaire';
import { MissingIncidentFallback } from '../components/ErrorFallback';

export const QuestionnairePage: React.FC = () => {
  const {
    incidents,
    questionsByIncident,
    selectedIncident,
    answers,
    voicePrefilledKeys,
    setAnswer,
    runAssessment,
    assessmentLoading,
    assessmentError,
    t,
  } = useApp();
  const navigate = useNavigate();

  if (!selectedIncident) {
    return <MissingIncidentFallback />;
  }

  const incidentMeta = incidents.find((item) => item.id === selectedIncident);
  const questions = questionsByIncident[selectedIncident] ?? [];

  const handleSubmitCompleted = async () => {
    const success = await runAssessment();
    if (success) {
      navigate('/plan');
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
            {t('common.stepOf', { current: 2, total: 4 })}
          </span>
          {incidentMeta && (
            <span className="inline-flex items-center rounded-full bg-[#0F2A4A]/8 border border-[#0F2A4A]/15 px-3 py-1 text-xs font-semibold text-[#0F2A4A]">
              {t(incidentMeta.titleKey)}
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
          {t('questions.pageTitle')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {t('questions.pageSubtitle')}
        </p>
      </div>

      {voicePrefilledKeys.length > 0 && (
        <div className="rounded-xl border border-teal-300 bg-teal-50/70 p-4 flex items-start gap-3 text-sm text-teal-950">
          <Sparkles className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-medium leading-relaxed">{t('voice.reviewSummaryBanner')}</p>
        </div>
      )}

      {assessmentError && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-red-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-bold">{t('questions.backendErrorTitle')}</p>
              <p className="mt-0.5 text-red-800">{assessmentError}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void handleSubmitCompleted()}
            disabled={assessmentLoading}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-red-700 hover:bg-red-800 text-white font-semibold px-3.5 py-2 text-xs sm:text-sm shrink-0 transition-colors"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>{t('questions.retryBtn')}</span>
          </button>
        </div>
      )}

      <Questionnaire
        questions={questions}
        answers={answers}
        voicePrefilledKeys={voicePrefilledKeys}
        isSubmitting={assessmentLoading}
        onAnswerChange={setAnswer}
        onBack={() => navigate('/incident')}
        onComplete={handleSubmitCompleted}
      />
    </div>
  );
};
