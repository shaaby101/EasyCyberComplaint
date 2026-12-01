import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PhoneCall, RotateCcw, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LanguageSelector } from './LanguageSelector';

export const Header: React.FC = () => {
  const { t, selectedIncident, resetSession } = useApp();
  const navigate = useNavigate();

  const handleStartAgain = () => {
    resetSession();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-2xs no-print">
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="min-h-14 sm:h-16 py-2 sm:py-0 flex flex-wrap items-center justify-between gap-2">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2 min-w-0 group">
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-[#0F2A4A] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:bg-[#163A63] transition-colors">
              <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6 text-teal-300" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="block text-base sm:text-lg font-bold tracking-tight text-[#0F2A4A] truncate">
                {t('brand.name')}
              </span>
              <span className="hidden md:block text-xs text-slate-500 truncate">
                {t('brand.subtitle')}
              </span>
            </div>
          </Link>

          {/* Right controls: Language Selector, Emergency 1930, Start Again */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-wrap justify-end">
            <LanguageSelector compact />

            <a
              href="tel:1930"
              className="inline-flex items-center gap-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold px-2.5 sm:px-3 py-1.5 sm:py-2 transition-colors whitespace-nowrap"
            >
              <PhoneCall className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>1930</span>
            </a>

            {selectedIncident && (
              <button
                type="button"
                onClick={handleStartAgain}
                title={t('nav.startAgain')}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-medium px-2.5 py-1.5 sm:py-2 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t('nav.startAgain')}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
