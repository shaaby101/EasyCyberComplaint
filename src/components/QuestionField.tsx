import React from 'react';
import { AlertCircle, Sparkles } from 'lucide-react';
import { QuestionDefinition } from '../types';
import { useApp } from '../context/AppContext';

interface QuestionFieldProps {
  question: QuestionDefinition;
  index: number;
  value: string;
  errorKey?: string;
  isVoicePrefilled?: boolean;
  onChange: (questionId: string, value: string) => void;
}

export const QuestionField: React.FC<QuestionFieldProps> = ({
  question,
  index,
  value,
  errorKey,
  isVoicePrefilled = false,
  onChange,
}) => {
  const { t } = useApp();
  const hasError = Boolean(errorKey);
  const errorId = `${question.id}-error`;

  return (
    <div
      id={`question-block-${question.id}`}
      className={`rounded-2xl border p-4 sm:p-6 bg-white transition-colors ${
        hasError
          ? 'border-red-400 ring-1 ring-red-200'
          : isVoicePrefilled
          ? 'border-teal-400 ring-1 ring-teal-100 bg-teal-50/15'
          : 'border-slate-200'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2 mb-3.5">
        <label
          id={`question-label-${question.id}`}
          htmlFor={question.type !== 'radio' ? `field-${question.id}` : undefined}
          className="text-base sm:text-lg font-semibold text-[#0F2A4A] leading-snug"
        >
          <span className="text-teal-700 mr-1.5">{index + 1}.</span>
          {t(question.labelKey)}
        </label>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {isVoicePrefilled && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
              <Sparkles className="h-3 w-3 text-teal-600" aria-hidden="true" />
              <span>{t('questions.voicePrefilledBadge')}</span>
            </span>
          )}
          <span
            className={`inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full shrink-0 ${
              question.required
                ? 'bg-slate-100 text-[#0F2A4A] border border-slate-200'
                : 'bg-slate-50 text-slate-500 border border-slate-200'
            }`}
          >
            {question.required ? `* ${t('common.required')}` : t('common.optional')}
          </span>
        </div>
      </div>

      {question.helperKey && (
        <p className="text-xs sm:text-sm text-slate-500 mb-3">{t(question.helperKey)}</p>
      )}

      {question.type === 'radio' && question.options && (
        <div
          role="radiogroup"
          aria-labelledby={`question-label-${question.id}`}
          aria-describedby={hasError ? errorId : undefined}
          className="space-y-2.5"
        >
          {question.options.map((opt) => {
            const checked = value === opt.value;
            const inputId = `${question.id}-${opt.value}`;
            return (
              <label
                key={opt.value}
                htmlFor={inputId}
                className={`flex items-start gap-3 rounded-xl border p-3.5 cursor-pointer transition-colors ${
                  checked
                    ? 'border-[#0F2A4A] bg-teal-50/50 text-[#0F2A4A]'
                    : 'border-slate-200 hover:border-teal-400 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <input
                  id={inputId}
                  type="radio"
                  name={question.id}
                  value={opt.value}
                  checked={checked}
                  onChange={(e) => onChange(question.id, e.target.value)}
                  className="mt-0.5 h-4 w-4 text-teal-600 border-slate-300 focus:ring-teal-600 shrink-0"
                />
                <span className="text-sm sm:text-base font-medium leading-snug">
                  {t(opt.labelKey)}
                </span>
              </label>
            );
          })}
        </div>
      )}

      {question.type === 'select' && question.options && (
        <select
          id={`field-${question.id}`}
          value={value}
          onChange={(e) => onChange(question.id, e.target.value)}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm sm:text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
            hasError ? 'border-red-400' : 'border-slate-300'
          }`}
        >
          <option value="">
            {question.placeholderKey ? t(question.placeholderKey) : t('questions.common.selectPlaceholder')}
          </option>
          {question.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {t(opt.labelKey)}
            </option>
          ))}
        </select>
      )}

      {question.type === 'text' && (
        <input
          id={`field-${question.id}`}
          type="text"
          value={value}
          maxLength={180}
          onChange={(e) => onChange(question.id, e.target.value)}
          placeholder={question.placeholderKey ? t(question.placeholderKey) : ''}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 ${
            hasError ? 'border-red-400' : 'border-slate-300'
          }`}
        />
      )}

      {hasError && errorKey && (
        <p id={errorId} role="alert" className="mt-2.5 flex items-center gap-1.5 text-sm text-red-600 font-medium">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t(errorKey)}</span>
        </p>
      )}
    </div>
  );
};
