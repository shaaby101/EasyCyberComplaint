import React from 'react';

interface ProgressBarProps {
  percent: number;
  label?: string;
  sublabel?: string;
  variant?: 'teal' | 'green' | 'navy';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percent,
  label,
  sublabel,
  variant = 'teal',
}) => {
  const clamped = Math.max(0, Math.min(100, percent));

  const barColor =
    variant === 'green'
      ? 'bg-emerald-600'
      : variant === 'navy'
      ? 'bg-[#0F2A4A]'
      : 'bg-teal-600';

  return (
    <div className="w-full">
      {(label || sublabel) && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 text-xs sm:text-sm">
          {label && <span className="font-medium text-slate-700">{label}</span>}
          {sublabel && <span className="font-semibold text-slate-800">{sublabel}</span>}
        </div>
      )}
      <div
        className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full ${barColor} rounded-full transition-all duration-300`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
};
