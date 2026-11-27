import React, { memo } from 'react';

const ScoreRing = memo(function ScoreRing({ score = 0, size = 128, strokeWidth = 10, label = 'Overall' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const offset = circumference - (clamped / 100) * circumference;

  const tone =
    clamped >= 78
      ? { stroke: '#10b981', text: 'text-emerald-600', bg: 'bg-emerald-50', ringLabel: 'Strong' }
      : clamped >= 55
      ? { stroke: '#4f46e5', text: 'text-indigo-600', bg: 'bg-indigo-50', ringLabel: 'Good' }
      : { stroke: '#f59e0b', text: 'text-amber-600', bg: 'bg-amber-50', ringLabel: 'Needs Work' };

  return (
    <div className="relative inline-flex flex-col items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 transform">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={tone.stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className={`text-3xl font-extrabold tracking-tight tabular-nums ${tone.text}`}>
          {clamped}
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</span>
      </div>
    </div>
  );
});

export default ScoreRing;
