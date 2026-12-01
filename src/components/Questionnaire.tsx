import React, { useState } from 'react';
import { AlertTriangle, ArrowLeft, ArrowRight, Loader2, Lock } from 'lucide-react';
import { QuestionDefinition, QuestionnaireAnswers, ValidationErrors } from '../types';
import { useApp } from '../context/AppContext';
import { getRequiredProgress, validateQuestionnaire } from '../utils/validation';
import { ProgressBar } from './ProgressBar';
import { QuestionField } from './QuestionField';

interface QuestionnaireProps {
  questions: QuestionDefinition[];
  answers: QuestionnaireAnswers;
  voicePrefilledKeys?: string[];
  isSubmitting?: boolean;
  onAnswerChange: (questionId: string, value: string) => void;
  onBack: () => void;
  onComplete: () => void | Promise<void>;
}

export const Questionnaire: React.FC<QuestionnaireProps> = ({
  questions,
  answers,
  voicePrefilledKeys = [],
  isSubmitting = false,
  onAnswerChange,
  onBack,
  onComplete,
}) => {
  const { t } = useApp();
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const progress = getRequiredProgress(questions, answers);
  const prefilledSet = new Set(voicePrefilledKeys);

  const handleFieldChange = (questionId: string, value: string) => {
    onAnswerChange(questionId, value);
    if (attemptedSubmit) {
      const updatedAnswers = { ...answers, [questionId]: value };
      setErrors(validateQuestionnaire(questions, updatedAnswers));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAttemptedSubmit(true);
    const validationErrors = validateQuestionnaire(questions, answers);
    setErrors(validationErrors);

    const errorKeys = Object.keys(validationErrors);
    if (errorKeys.length > 0) {
      const firstId = `question-block-${errorKeys[0]}`;
      const el = document.getElementById(firstId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    onComplete();
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Privacy reminder */}
      <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 flex items-start gap-3">
        <Lock className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-sm text-teal-950">
          <p className="font-semibold">{t('common.privacyNoteTitle')}</p>
          <p className="text-teal-900 mt-0.5 leading-relaxed">{t('common.privacyNoteBody')}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <ProgressBar
          percent={progress.percent}
          label={t('common.answeredOf', {
            answered: progress.answered,
            total: progress.total,
          })}
          sublabel={`${progress.percent}%`}
          variant={progress.percent === 100 ? 'green' : 'teal'}
        />
      </div>

      {/* Validation summary banner */}
      {attemptedSubmit && errorCount > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 p-4 flex items-start gap-3 text-red-900"
        >
          <AlertTriangle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm font-medium">{t('questions.validationBanner')}</p>
        </div>
      )}

      {/* Questions */}
      <div className="space-y-4">
        {questions.map((question, idx) => (
          <QuestionField
            key={question.id}
            question={question}
            index={idx}
            value={answers[question.id] ?? ''}
            errorKey={errors[question.id]}
            isVoicePrefilled={prefilledSet.has(question.id)}
            onChange={handleFieldChange}
          />
        ))}
      </div>

      {/* Navigation controls */}
      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-3.5 text-sm sm:text-base transition-colors disabled:opacity-60"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('common.back')}</span>
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] hover:bg-[#163A63] text-white font-semibold px-6 py-3.5 text-sm sm:text-base shadow-sm transition-colors disabled:opacity-75"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{t('questions.assessingBtn')}</span>
            </>
          ) : (
            <>
              <span>{t('questions.generatePlanBtn')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
