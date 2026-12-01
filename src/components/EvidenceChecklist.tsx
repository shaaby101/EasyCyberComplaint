import React from 'react';
import { ClipboardCheck, FileUp, ShieldCheck, X } from 'lucide-react';
import { EVIDENCE_ITEMS } from '../data/evidenceItems';
import { useApp } from '../context/AppContext';
import { ProgressBar } from './ProgressBar';

export const EvidenceChecklist: React.FC = () => {
  const {
    assessment,
    checklist,
    toggleChecklistItem,
    uploadedEvidence,
    addUploadedEvidence,
    removeUploadedEvidence,
    t,
  } = useApp();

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

      <div className="space-y-3 border-t border-slate-100 pt-4">
        <div>
          <label
            htmlFor="evidence-file-upload"
            className="block text-sm font-semibold text-[#0F2A4A]"
          >
            {t('evidence.uploadTitle')}
          </label>
          <p className="mt-1 text-xs text-slate-600">{t('evidence.uploadDescription')}</p>
        </div>
        <input
          id="evidence-file-upload"
          type="file"
          multiple
          onChange={(event) => {
            if (event.currentTarget.files?.length) {
              addUploadedEvidence(event.currentTarget.files);
              event.currentTarget.value = '';
            }
          }}
          className="block w-full text-sm text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-teal-50 file:px-4 file:py-2 file:font-semibold file:text-teal-800 hover:file:bg-teal-100"
        />
        {uploadedEvidence.length > 0 && (
          <ul className="space-y-2" aria-label={t('summary.uploadedEvidenceSection')}>
            {uploadedEvidence.map((file, index) => (
              <li
                key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2"
              >
                <span className="min-w-0 text-sm text-slate-800 break-all">
                  {file.name}
                  <span className="ml-2 text-xs text-slate-500">
                    ({file.size} {t('evidence.bytesLabel')})
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => removeUploadedEvidence(index)}
                  aria-label={t('evidence.removeFile', { name: file.name })}
                  className="shrink-0 rounded-md p-1 text-slate-500 hover:bg-red-50 hover:text-red-700"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
          <FileUp className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
          <p>{t('evidence.uploadPrivacyNote')}</p>
        </div>
      </div>

      <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-slate-600">
        <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
        <span>{t('common.privacyNoteBody')}</span>
      </div>
    </section>
  );
};
