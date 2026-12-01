import React from 'react';
import { ClipboardCheck, ShieldCheck } from 'lucide-react';
import { EVIDENCE_ITEMS } from '../data/evidenceItems';
import { useApp } from '../context/AppContext';
import { ProgressBar } from './ProgressBar';

export const EvidenceChecklist: React.FC = () => {
  const { assessment, checklist, toggleChecklistItem, t } = useApp();

  const items = assessment?.evidenceChecklist?.length
    ? assessment.evidenceChecklist
    : EVIDENCE_ITEMS;

  const totalCount = items.length;
  const completedCount = items.filter((item) => Boolean(checklist[item.id])).length;
  const remainingCount = totalCount - completedCount;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <section
      aria-labelledby="evidence-checklist-heading"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
            <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="evidence-checklist-heading"
              className="text-xl sm:text-2xl font-bold text-[#0F2A4A]"
            >
              {t('evidence.sectionTitle')}
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              {t('evidence.sectionSubtitle')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
            {t('evidence.completedCount', { completed: completedCount })}
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
            {t('evidence.remainingCount', { remaining: remainingCount })}
          </span>
        </div>
      </div>

      <ProgressBar
        percent={percent}
        label={t('evidence.percentComplete', { percent })}
        sublabel={`${completedCount}/${totalCount}`}
        variant="green"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item) => {
          const checked = Boolean(checklist[item.id]);
          const checkboxId = `evidence-${item.id}`;
          return (
            <label
              key={item.id}
              htmlFor={checkboxId}
              className={`scroll-mt-28 flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
                checked
                  ? 'border-emerald-300 bg-emerald-50/60'
                  : 'border-slate-200 bg-white hover:border-teal-400 hover:bg-slate-50/70'
              }`}
            >
              <input
                id={checkboxId}
                type="checkbox"
                checked={checked}
                onChange={() => toggleChecklistItem(item.id)}
                className="mt-0.5 h-5 w-5 rounded border-slate-300 accent-emerald-600 focus:ring-teal-600 shrink-0 cursor-pointer"
              />
              <span className="min-w-0 flex-1">
                <span
                  className={`block text-sm sm:text-base font-semibold leading-snug ${
                    checked ? 'text-emerald-950' : 'text-[#0F2A4A]'
                  }`}
                >
                  {item.label ?? t(item.labelKey)}
                </span>
                <span className="block mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description ?? t(item.hintKey)}
                </span>
              </span>
            </label>
          );
        })}
      </div>

      <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-slate-600">
        <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
        <span>{t('common.privacyNoteBody')}</span>
      </div>
    </section>
  );
};
