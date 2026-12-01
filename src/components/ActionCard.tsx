import React from 'react';
import { AlertOctagon, ArrowUpRight, CheckCircle2, Info, PhoneCall, Shield } from 'lucide-react';
import { GeneratedAction, PriorityLevel } from '../types';
import { useApp } from '../context/AppContext';

interface ActionCardProps {
  action: GeneratedAction;
}

function getPriorityStyles(priority: PriorityLevel) {
  switch (priority) {
    case 'URGENT':
      return {
        card: 'border-red-300 bg-white ring-1 ring-red-100',
        stripe: 'bg-red-600',
        badge: 'bg-red-100 text-red-800 border-red-200',
        numberCircle: 'bg-red-600 text-white',
        icon: <AlertOctagon className="h-3.5 w-3.5" aria-hidden="true" />,
      };
    case 'HIGH':
      return {
        card: 'border-amber-300 bg-white',
        stripe: 'bg-amber-500',
        badge: 'bg-amber-50 text-amber-900 border-amber-200',
        numberCircle: 'bg-[#0F2A4A] text-white',
        icon: <Shield className="h-3.5 w-3.5" aria-hidden="true" />,
      };
    case 'RECOMMENDED':
      return {
        card: 'border-slate-200 bg-white',
        stripe: 'bg-teal-600',
        badge: 'bg-teal-50 text-teal-900 border-teal-200',
        numberCircle: 'bg-teal-700 text-white',
        icon: <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />,
      };
  }
}

export const ActionCard: React.FC<ActionCardProps> = ({ action }) => {
  const { t } = useApp();
  const styles = getPriorityStyles(action.priority);

  return (
    <article
      className={`relative rounded-2xl border shadow-xs overflow-hidden transition-shadow hover:shadow-md print-break-inside-avoid print-flat ${styles.card}`}
    >
      <div className={`h-1.5 w-full ${styles.stripe}`} aria-hidden="true" />

      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <span
              className={`h-8 w-8 rounded-full text-sm font-bold flex items-center justify-center shrink-0 ${styles.numberCircle}`}
            >
              {action.number}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t('plan.actionLabel', { number: action.number })}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full border ${styles.badge}`}
          >
            {styles.icon}
            <span>{t(`plan.priority.${action.priority}`)}</span>
          </span>
        </div>

        <div>
          <h3 className="text-lg sm:text-xl font-bold text-[#0F2A4A] leading-snug">
            {action.title ?? t(action.titleKey)}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
            {action.description ?? t(action.descriptionKey)}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-start gap-2.5">
          <Info className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <span className="font-semibold text-[#0F2A4A]">{t('plan.whyItMatters')}: </span>
            <span>{action.whyItMatters ?? t(action.whyItMattersKey)}</span>
          </div>
        </div>

        {action.link && (
          <div className="pt-1 no-print">
            {action.link.isPhone ? (
              <a
                href={action.link.url}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2.5 text-sm transition-colors shadow-xs"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>{action.link.label ?? t(action.link.labelKey)}</span>
              </a>
            ) : (
              <a
                href={action.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#0F2A4A]/25 bg-slate-50 hover:bg-[#0F2A4A] hover:text-white text-[#0F2A4A] font-semibold px-4 py-2.5 text-sm transition-colors"
              >
                <span>{action.link.label ?? t(action.link.labelKey)}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
