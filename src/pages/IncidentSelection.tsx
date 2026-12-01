import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { INCIDENTS } from '../data/incidents';
import { useApp } from '../context/AppContext';
import { IncidentCard } from '../components/IncidentCard';
import { EmergencyAlert } from '../components/EmergencyAlert';

export const IncidentSelection: React.FC = () => {
  const { selectedIncident, selectIncident, t } = useApp();
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!selectedIncident) {
      return;
    }
    navigate('/questions');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="space-y-3">
        <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
          {t('common.stepOf', { current: 1, total: 4 })}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
          {t('incidents.pageTitle')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
          {t('incidents.pageSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {INCIDENTS.map((incident) => (
          <IncidentCard
            key={incident.id}
            incident={incident}
            selected={selectedIncident === incident.id}
            onSelect={selectIncident}
          />
        ))}
      </div>

      {!selectedIncident && (
        <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-100 border border-slate-200 rounded-xl px-4 py-3">
          <Info className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
          <span>{t('incidents.selectionHint')}</span>
        </div>
      )}

      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-3.5 text-sm sm:text-base transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('common.back')}</span>
        </button>

        <button
          type="button"
          disabled={!selectedIncident}
          onClick={handleContinue}
          className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-6 py-3.5 text-sm sm:text-base transition-colors ${
            selectedIncident
              ? 'bg-[#0F2A4A] hover:bg-[#163A63] text-white shadow-sm'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
        >
          <span>{t('common.continue')}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <EmergencyAlert compact />
    </div>
  );
};
