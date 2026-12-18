'use client';

interface StatBarProps {
  label?: string;
  value: number;
  max: number;
  colorClass: string;
  showNumbers?: boolean;
  heightClass?: string;
}

export function StatBar({
  label,
  value,
  max,
  colorClass,
  showNumbers = true,
  heightClass = 'h-2.5',
}: StatBarProps) {
  const pct = max > 0 ? Math.max(0, Math.min(100, Math.round((value / max) * 100))) : 0;

  return (
    <div className="w-full">
      {(label || showNumbers) && (
        <div className="mb-1 flex items-center justify-between text-xs">
          {label && <span className="font-medium text-slate-300">{label}</span>}
          {showNumbers && (
            <span className="font-mono-num text-slate-200">
              {value} / {max}
            </span>
          )}
        </div>
      )}
      <div className={`w-full overflow-hidden rounded-full bg-slate-900/90 ring-1 ring-white/10 ${heightClass}`}>
        <div
          className={`h-full rounded-full transition-all duration-300 ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
