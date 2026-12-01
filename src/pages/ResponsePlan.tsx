import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Edit3, Info } from 'lucide-react';
import { INCIDENTS } from '../data/incidents';
import { useApp } from '../context/AppContext';
import { ActionCard } from '../components/ActionCard';
import { EvidenceChecklist } from '../components/EvidenceChecklist';
import { EmergencyAlert } from '../components/EmergencyAlert';
import { MissingIncidentFallback } from '../components/ErrorFallback';

export const ResponsePlan: React.FC = () => {
  const { selectedIncident, recommendations, t } = useApp();
  const navigate = useNavigate();

  if (!selectedIncident) {
    return <MissingIncidentFallback />;
  }

  const incidentMeta = INCIDENTS.find((item) => item.id === selectedIncident);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Header & Scenario Pill */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
              {t('common.stepOf', { current: 3, total: 4 })}
            </span>
            {incidentMeta && (
              <span className="inline-flex items-center rounded-full bg-[#0F2A4A]/8 border border-[#0F2A4A]/15 px-3 py-1 text-xs font-semibold text-[#0F2A4A]">
                {t('plan.selectedScenarioLabel')}: {t(incidentMeta.titleKey)}
              </span>
            )}
          </div>

          <Link
            to="/questions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900"
          >
            <Edit3 className="h-4 w-4" aria-hidden="true" />
            <span>{t('plan.editAnswers')}</span>
          </Link>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
          {t('plan.pageTitle')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {t('plan.pageSubtitle')}
        </p>
      </div>

      {/* Prominent Emergency Alert for financial/urgent awareness */}
      <EmergencyAlert compact />

      {/* Independent Guidance Disclaimer */}
      <div className="rounded-xl border border-slate-200 bg-slate-100 p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-700">
        <Info className="h-5 w-5 text-[#0F2A4A] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-[#0F2A4A]">{t('disclaimer.text')}</p>
          <p className="text-slate-600">{t('disclaimer.noActionClaim')}</p>
        </div>
      </div>

      {/* Action Cards or Empty Fallback */}
      {recommendations.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-4">
          <AlertCircle className="h-8 w-8 text-amber-600 mx-auto" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#0F2A4A]">{t('plan.emptyTitle')}</h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">{t('plan.emptyDesc')}</p>
          <button
            type="button"
            onClick={() => navigate('/questions')}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F2A4A] text-white font-semibold px-5 py-3 text-sm"
          >
            <span>{t('plan.editAnswers')}</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {recommendations.map((action) => (
            <ActionCard key={action.id} action={action} />
          ))}
        </div>
      )}

      {/* Interactive Evidence Checklist */}
      <EvidenceChecklist />

      {/* Bottom Navigation */}
      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => navigate('/questions')}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-3.5 text-sm sm:text-base transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('common.back')}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/summary')}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] hover:bg-[#163A63] text-white font-semibold px-6 py-3.5 text-sm sm:text-base shadow-sm transition-colors"
        >
          <span>{t('plan.continueToSummary')}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
