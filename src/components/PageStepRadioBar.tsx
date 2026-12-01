import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

interface StepRoute {
  path: string;
  labelKey: string;
  stepNumber: number;
  requiresIncident?: boolean;
}

const STEP_ROUTES: StepRoute[] = [
  { path: '/', labelKey: 'nav.home', stepNumber: 1 },
  { path: '/incident', labelKey: 'nav.selectIncident', stepNumber: 2 },
  { path: '/questions', labelKey: 'nav.questionnaire', stepNumber: 3, requiresIncident: true },
  { path: '/plan', labelKey: 'nav.responsePlan', stepNumber: 4, requiresIncident: true },
  { path: '/summary', labelKey: 'nav.summary', stepNumber: 5, requiresIncident: true },
];

export const PageStepRadioBar: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { selectedIncident, t } = useApp();

  return (
    <div className="bg-slate-100/90 border-b border-slate-200 no-print">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5">
        <div
          role="radiogroup"
          aria-label="Page navigation steps"
          className="flex flex-wrap items-center justify-center sm:justify-between gap-1.5 sm:gap-2"
        >
          {STEP_ROUTES.map((step, index) => {
            const isSelected = pathname === step.path;
            const isLockedHint = Boolean(step.requiresIncident && !selectedIncident && !isSelected);

            return (
              <React.Fragment key={step.path}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => navigate(step.path)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:text-sm font-medium transition-all ${
                    isSelected
                      ? 'border-[#0F2A4A] bg-[#0F2A4A] text-white shadow-xs font-semibold'
                      : isLockedHint
                      ? 'border-slate-200 bg-white/70 text-slate-500 hover:border-slate-300 hover:text-slate-700'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-teal-500 hover:text-[#0F2A4A]'
                  }`}
                >
                  {/* Visual Radio Circle */}
                  <span
                    aria-hidden="true"
                    className={`h-4 w-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'border-teal-300 bg-white'
                        : 'border-slate-400 bg-white'
                    }`}
                  >
                    {isSelected && <span className="h-2 w-2 rounded-full bg-[#0F2A4A]" />}
                  </span>

                  <span className="whitespace-nowrap">{t(step.labelKey)}</span>
                </button>

                {index < STEP_ROUTES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block h-px flex-1 max-w-8 bg-slate-300"
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
