import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Download,
  ExternalLink,
  PhoneCall,
  Printer,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { EVIDENCE_ITEMS } from '../data/evidenceItems';
import { useApp } from '../context/AppContext';
import { SummaryCard } from '../components/SummaryCard';
import { ProgressBar } from '../components/ProgressBar';
import { MissingIncidentFallback } from '../components/ErrorFallback';
import { buildVictimEvidenceReportLines } from '../utils/victimEvidenceReport';

export const SummaryPage: React.FC = () => {
  const {
    incidents,
    questionsByIncident,
    selectedIncident,
    answers,
    incidentNarrative,
    uploadedEvidence,
    assessment,
    recommendations,
    checklist,
    resetSession,
    t,
  } = useApp();
  const navigate = useNavigate();

  if (!selectedIncident) {
    return <MissingIncidentFallback />;
  }

  const incidentMeta = incidents.find((item) => item.id === selectedIncident);
  const questions = questionsByIncident[selectedIncident] ?? [];
  const evidenceItems = assessment?.evidenceChecklist?.length
    ? assessment.evidenceChecklist
    : EVIDENCE_ITEMS;

  const totalEvidence = evidenceItems.length;
  const completedEvidence = evidenceItems.filter((item) => Boolean(checklist[item.id]));
  const pendingEvidence = evidenceItems.filter((item) => !checklist[item.id]);
  const evidencePercent =
    totalEvidence > 0 ? Math.round((completedEvidence.length / totalEvidence) * 100) : 0;

  const formattedDate = new Date().toLocaleString();

  const resolveAnswerLabel = (questionId: string, rawValue: string): string => {
    const q = questions.find((item) => item.id === questionId);
    if (!q) return rawValue;
    if (!rawValue.trim()) return t('summary.noOptionalNote');
    if (q.options) {
      const opt = q.options.find((o) => o.value === rawValue);
      if (opt) return t(opt.labelKey);
    }
    return rawValue;
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const lines: string[] = [
      `${t('brand.name')} — ${t('summary.pageTitle')}`,
      t('summary.generatedNote', { date: formattedDate }),
      t('disclaimer.text'),
      '',
      `=== ${t('summary.incidentSection')} ===`,
      incidentMeta ? t(incidentMeta.titleKey) : selectedIncident,
      incidentMeta ? t(incidentMeta.shortDescKey) : '',
      '',
      ...buildVictimEvidenceReportLines(incidentNarrative, uploadedEvidence, {
        victimStatementSection: t('summary.victimStatementSection'),
        noVictimStatement: t('summary.noVictimStatement'),
        uploadedEvidenceSection: t('summary.uploadedEvidenceSection'),
        noUploadedEvidence: t('summary.noUploadedEvidence'),
        unknownFileType: t('evidence.unknownFileType'),
        bytesLabel: t('evidence.bytesLabel'),
        uploadPrivacyNote: t('evidence.uploadPrivacyNote'),
      }),
      '',
      `=== ${t('summary.answersSection')} ===`,
      ...questions.map(
        (q, i) => `${i + 1}. ${t(q.labelKey)}: ${resolveAnswerLabel(q.id, answers[q.id] ?? '')}`
      ),
      '',
      `=== ${t('summary.recommendationsSection')} ===`,
      ...(assessment?.prioritySummary
        ? [assessment.prioritySummary.headline, assessment.prioritySummary.summary, '']
        : []),
      ...recommendations.flatMap((rec) => [
        `${t('plan.actionLabel', { number: rec.number })} [${t(`plan.priority.${rec.priority}`)}]: ${rec.title ?? t(rec.titleKey)}`,
        `  ${rec.description ?? t(rec.descriptionKey)}`,
        `  ${t('plan.whyItMatters')}: ${rec.whyItMatters ?? t(rec.whyItMattersKey)}`,
      ]),
      '',
      `=== ${t('summary.evidenceSection')} (${evidencePercent}%) ===`,
      `${t('summary.collectedLabel')}: ${completedEvidence.length}/${totalEvidence}`,
      ...evidenceItems.map(
        (item) => `[${checklist[item.id] ? 'x' : ' '}] ${item.label ?? t(item.labelKey)}`
      ),
      '',
      `=== ${t('summary.emergencySection')} ===`,
      `- ${t('emergency.helpline1930Title')}: 1930`,
      `- ${t('emergency.portalTitle')}: https://cybercrime.gov.in/`,
      `- ${t('emergency.emergency112Title')}: 112`,
      `- ${t('emergency.bankTitle')}: ${t('emergency.bankDesc')}`,
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sahaya-summary-${selectedIncident}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleStartAgain = () => {
    resetSession();
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-6">
      {/* Top Action Bar (hidden when printing) */}
      <div className="space-y-4 no-print">
        <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
          {t('common.stepOf', { current: 4, total: 4 })}
        </span>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
              {t('summary.pageTitle')}
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {t('summary.pageSubtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F2A4A] hover:bg-[#163A63] text-white font-semibold px-4 py-2.5 text-sm shadow-xs transition-colors"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{t('summary.printBtn')}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadText}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0F2A4A] font-semibold px-4 py-2.5 text-sm transition-colors"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t('summary.downloadBtn')}</span>
            </button>

            <button
              type="button"
              onClick={handleStartAgain}
              className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-800 font-semibold px-4 py-2.5 text-sm transition-colors"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t('summary.startAgainBtn')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Print Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 print-flat space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-[#0F2A4A]" aria-hidden="true" />
            <span className="text-lg font-extrabold text-[#0F2A4A]">{t('brand.name')}</span>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-100 text-[#0F2A4A] border border-slate-200">
            {t('brand.shortTag')}
          </span>
        </div>
        <p className="text-xs text-slate-500">
          {t('summary.generatedNote', { date: formattedDate })}
        </p>
        <p className="text-xs text-slate-700 font-medium">{t('disclaimer.text')}</p>
      </div>

      {/* 1. Selected Incident */}
      <SummaryCard title={t('summary.incidentSection')}>
        {incidentMeta && (
          <div className="space-y-1.5">
            <p className="text-base sm:text-lg font-bold text-[#0F2A4A]">
              {t(incidentMeta.titleKey)}
            </p>
            <p className="text-sm text-slate-600">{t(incidentMeta.shortDescKey)}</p>
          </div>
        )}
      </SummaryCard>

      {/* 2. Victim Statement */}
      <SummaryCard title={t('summary.victimStatementSection')}>
        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-800">
          {incidentNarrative.trim() || t('summary.noVictimStatement')}
        </p>
        <p className="text-xs text-slate-500">{t('summary.victimStatementNote')}</p>
      </SummaryCard>

      {/* 3. Questionnaire Answers */}
      <SummaryCard title={t('summary.answersSection')}>
        <dl className="divide-y divide-slate-100">
          {questions.map((q, idx) => (
            <div key={q.id} className="py-3 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4">
              <dt className="text-sm font-medium text-slate-600">
                {idx + 1}. {t(q.labelKey)}
              </dt>
              <dd className="text-sm font-semibold text-[#0F2A4A] break-words">
                {resolveAnswerLabel(q.id, answers[q.id] ?? '')}
              </dd>
            </div>
          ))}
        </dl>
      </SummaryCard>

      {/* 4. Generated Response Plan */}
      <SummaryCard title={t('summary.recommendationsSection')}>
        {recommendations.length === 0 ? (
          <p className="text-sm text-slate-600">{t('plan.incompleteDesc')}</p>
        ) : (
          <div className="space-y-3.5">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className={`rounded-xl border p-4 space-y-1.5 ${
                  rec.priority === 'URGENT'
                    ? 'border-red-200 bg-red-50/40'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold text-sm sm:text-base text-[#0F2A4A]">
                    {t('plan.actionLabel', { number: rec.number })}: {rec.title ?? t(rec.titleKey)}
                  </p>
                  <span
                    className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                      rec.priority === 'URGENT'
                        ? 'bg-red-100 text-red-800 border-red-200'
                        : rec.priority === 'HIGH'
                        ? 'bg-amber-50 text-amber-900 border-amber-200'
                        : 'bg-teal-50 text-teal-900 border-teal-200'
                    }`}
                  >
                    {t(`plan.priority.${rec.priority}`)}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {rec.description ?? t(rec.descriptionKey)}
                </p>
                <p className="text-xs text-slate-600">
                  <span className="font-semibold text-[#0F2A4A]">{t('plan.whyItMatters')}: </span>
                  {rec.whyItMatters ?? t(rec.whyItMattersKey)}
                </p>
              </div>
            ))}
          </div>
        )}
      </SummaryCard>

      {/* 5. Evidence Checklist Status */}
      <SummaryCard
        title={t('summary.evidenceSection')}
        badge={
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            {t('evidence.percentComplete', { percent: evidencePercent })}
          </span>
        }
      >
        <div className="space-y-4">
          <ProgressBar
            percent={evidencePercent}
            label={`${t('evidence.completedCount', { completed: completedEvidence.length })} • ${t('evidence.remainingCount', { remaining: pendingEvidence.length })}`}
            sublabel={`${completedEvidence.length}/${totalEvidence}`}
            variant="green"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                {t('summary.collectedLabel')} ({completedEvidence.length})
              </p>
              {completedEvidence.length === 0 ? (
                <p className="text-xs text-slate-500">—</p>
              ) : (
                <ul className="space-y-1.5">
                  {completedEvidence.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-2 text-sm text-emerald-950 font-medium"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item.label ?? t(item.labelKey)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {t('summary.pendingLabel')} ({pendingEvidence.length})
              </p>
              {pendingEvidence.length === 0 ? (
                <p className="text-xs text-emerald-700 font-medium">100%</p>
              ) : (
                <ul className="space-y-1.5">
                  {pendingEvidence.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <Circle className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item.label ?? t(item.labelKey)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-4">
            <h3 className="text-sm font-bold text-[#0F2A4A]">
              {t('summary.uploadedEvidenceSection')} ({uploadedEvidence.length})
            </h3>
            {uploadedEvidence.length === 0 ? (
              <p className="text-sm text-slate-500">{t('summary.noUploadedEvidence')}</p>
            ) : (
              <ul className="space-y-1.5">
                {uploadedEvidence.map((file, index) => (
                  <li
                    key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
                    className="break-all text-sm text-slate-700"
                  >
                    {file.name}
                    <span className="ml-2 text-xs text-slate-500">
                      ({file.type || t('evidence.unknownFileType')}, {file.size}{' '}
                      {t('evidence.bytesLabel')})
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-xs text-slate-500">{t('evidence.uploadPrivacyNote')}</p>
          </div>
        </div>
      </SummaryCard>

      {/* 6. Emergency Contacts & Official Resources */}
      <SummaryCard title={t('summary.emergencySection')}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
          <div className="rounded-xl border border-red-200 bg-red-50/70 p-3.5">
            <p className="font-bold text-red-800 flex items-center gap-1.5">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>{t('emergency.helpline1930Title')}: 1930</span>
            </p>
            <p className="mt-1 text-xs text-red-950/85">{t('emergency.helpline1930Desc')}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="font-bold text-[#0F2A4A] flex items-center gap-1.5">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{t('emergency.portalTitle')}: cybercrime.gov.in</span>
            </p>
            <p className="mt-1 text-xs text-slate-600">{t('emergency.portalDesc')}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="font-bold text-[#0F2A4A] flex items-center gap-1.5">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>{t('emergency.emergency112Title')}: 112</span>
            </p>
            <p className="mt-1 text-xs text-slate-600">{t('emergency.emergency112Desc')}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <p className="font-bold text-[#0F2A4A]">{t('emergency.bankTitle')}</p>
            <p className="mt-1 text-xs text-slate-600">{t('emergency.bankDesc')}</p>
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-600 border-t border-slate-100 pt-3">
          {t('disclaimer.text')} {t('disclaimer.noActionClaim')}
        </p>
      </SummaryCard>

      {/* Bottom Back Button (hidden when printing) */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 no-print">
        <button
          type="button"
          onClick={() => navigate('/plan')}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-5 py-3.5 text-sm sm:text-base transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t('common.back')}</span>
        </button>

        <button
          type="button"
          onClick={handleStartAgain}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#0F2A4A] font-semibold px-5 py-3.5 text-sm sm:text-base transition-colors"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{t('summary.startAgainBtn')}</span>
        </button>
      </div>
    </div>
  );
};
