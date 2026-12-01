import React from 'react';
import { Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { useApp } from '../context/AppContext';
import { Language } from '../types';

interface LanguageSelectorProps {
  compact?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ compact = false }) => {
  const { language, setLanguage, t } = useApp();

  return (
    <div className="inline-flex items-center gap-1.5" role="group" aria-label={t('nav.languageLabel')}>
      <Globe className="h-4 w-4 text-slate-500 shrink-0 hidden sm:block" aria-hidden="true" />
      <label htmlFor={compact ? 'lang-select-compact' : 'lang-select'} className="sr-only">
        {t('nav.languageLabel')}
      </label>
      <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
        {LANGUAGE_OPTIONS.map((opt) => {
          const active = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => setLanguage(opt.code as Language)}
              aria-pressed={active}
              title={opt.englishLabel}
              className={`px-2 py-1 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#0F2A4A] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              {opt.nativeLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
};
