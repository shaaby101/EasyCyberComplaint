import React from 'react';
import { Check, CreditCard, KeyRound, ShieldAlert, Smartphone } from 'lucide-react';
import { IncidentDefinition } from '../types';
import { useApp } from '../context/AppContext';

interface IncidentCardProps {
  incident: IncidentDefinition;
  selected: boolean;
  onSelect: (id: IncidentDefinition['id']) => void;
}

function renderIncidentIcon(name: IncidentDefinition['iconName'], selected: boolean) {
  const iconClass = `h-6 w-6 ${selected ? 'text-white' : 'text-[#0F2A4A]'}`;
  switch (name) {
    case 'credit-card':
      return <CreditCard className={iconClass} aria-hidden="true" />;
    case 'key-round':
      return <KeyRound className={iconClass} aria-hidden="true" />;
    case 'smartphone-nfc':
      return <Smartphone className={iconClass} aria-hidden="true" />;
    case 'shield-alert':
      return <ShieldAlert className={iconClass} aria-hidden="true" />;
  }
}

export const IncidentCard: React.FC<IncidentCardProps> = ({
  incident,
  selected,
  onSelect,
}) => {
  const { t } = useApp();

  return (
    <button
      type="button"
      onClick={() => onSelect(incident.id)}
      aria-pressed={selected}
      className={`group w-full text-left rounded-2xl border p-5 sm:p-6 transition-all duration-150 flex flex-col justify-between gap-4 shadow-xs focus-visible:outline-2 focus-visible:outline-teal-600 ${
        selected
          ? 'border-[#0F2A4A] ring-2 ring-[#0F2A4A]/20 bg-teal-50/40 shadow-sm'
          : 'border-slate-200 bg-white hover:border-teal-500 hover:shadow-md'
      }`}
    >
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
              selected
                ? 'bg-[#0F2A4A] text-white'
                : 'bg-slate-100 group-hover:bg-teal-50 text-[#0F2A4A]'
            }`}
          >
            {renderIncidentIcon(incident.iconName, selected)}
          </div>

          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full transition-colors ${
              selected
                ? 'bg-teal-600 text-white'
                : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
            }`}
          >
            {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{selected ? t('incidents.selectedBadge') : ''}</span>
            {!selected && (
              <span className="h-2 w-2 rounded-full bg-slate-300 group-hover:bg-teal-500" />
            )}
          </span>
        </div>

        <div>
          <h3 className="text-lg font-bold text-[#0F2A4A] leading-snug">
            {t(incident.titleKey)}
          </h3>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
            {t(incident.shortDescKey)}
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100">
        <p className="text-xs font-medium text-teal-800">{t(incident.urgencyHintKey)}</p>
      </div>
    </button>
  );
};
