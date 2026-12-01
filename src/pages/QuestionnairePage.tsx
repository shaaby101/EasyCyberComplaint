import React from 'react';
import { useNavigate } from 'react-router-dom';
import { INCIDENTS } from '../data/incidents';
import { QUESTIONS_BY_INCIDENT } from '../data/questions';
import { useApp } from '../context/AppContext';
import { Questionnaire } from '../components/Questionnaire';
import { MissingIncidentFallback } from '../components/ErrorFallback';

export const QuestionnairePage: React.FC = () => {
  const { selectedIncident, answers, setAnswer, t } = useApp();
  const navigate = useNavigate();

  if (!selectedIncident) {
    return <MissingIncidentFallback />;
  }

  const incidentMeta = INCIDENTS.find((item) => item.id === selectedIncident);
  const questions = QUESTIONS_BY_INCIDENT[selectedIncident] ?? [];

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

      <Questionnaire
        questions={questions}
        answers={answers}
        onAnswerChange={setAnswer}
        onBack={() => navigate('/incident')}
        onComplete={() => navigate('/plan')}
      />
    </div>
  );
};
