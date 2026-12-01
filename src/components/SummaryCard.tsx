import React from 'react';

interface SummaryCardProps {
  title: string;
  children: React.ReactNode;
  badge?: React.ReactNode;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ title, children, badge }) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4 print-break-inside-avoid print-flat">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <h2 className="text-lg sm:text-xl font-bold text-[#0F2A4A]">{title}</h2>
        {badge}
      </div>
      <div>{children}</div>
    </section>
  );
};
