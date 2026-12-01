import React from 'react';
import { AlertTriangle, PhoneCall } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface EmergencyAlertProps {
  compact?: boolean;
}

export const EmergencyAlert: React.FC<EmergencyAlertProps> = ({ compact = false }) => {
  const { t } = useApp();

  return (
    <div
      role="alert"
      className={`rounded-xl border border-red-200 bg-red-50 text-red-950 shadow-xs ${
        compact ? 'p-3.5 sm:p-4' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-red-100 text-red-700 shrink-0 mt-0.5">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-red-800 mb-0.5">
              {t('emergency.title')}
            </p>
            <p className="text-sm sm:text-base font-medium text-red-950 leading-relaxed">
              {t('emergency.financialNotice')}
            </p>
          </div>
        </div>
        <a
          href="tel:1930"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2.5 text-sm transition-colors shrink-0 shadow-xs"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          <span>{t('nav.call1930')}</span>
        </a>
      </div>
    </div>
  );
};
