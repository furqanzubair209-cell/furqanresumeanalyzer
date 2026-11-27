import React, { useMemo, useState } from 'react';
import { ListChecks, Copy, Check, AlertCircle, Sparkles, ArrowRight, Wand2 } from 'lucide-react';
import EmptyAnalysisState from './EmptyAnalysisState.jsx';

export default function ImprovementsView({ analysis, onApplyFix, onGoToAnalyzer }) {
  const [severityFilter, setSeverityFilter] = useState('all');
  const [copiedId, setCopiedId] = useState(null);
  const [appliedIds, setAppliedIds] = useState(() => new Set());

  const items = useMemo(() => {
    const list = analysis?.improvements || [];
    if (severityFilter === 'all') return list;
    return list.filter((i) => i.severity === severityFilter);
  }, [analysis, severityFilter]);

  if (!analysis) {
    return (
      <EmptyAnalysisState
        title="No Line-by-Line Improvements Yet"
        description="Analyze your CV to get separate, line-by-line actionable rewrites and structural fixes."
        onGoToAnalyzer={onGoToAnalyzer}
      />
    );
  }

  const handleCopy = async (id, text) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleApply = (item) => {
    if (!onApplyFix) return;
    onApplyFix(item);
    setAppliedIds((prev) => new Set(prev).add(item.id));
  };

  const severityStyles = {
    critical: 'border-rose-200 bg-rose-50 text-rose-700',
    recommended: 'border-amber-200 bg-amber-50 text-amber-700',
    polish: 'border-indigo-200 bg-indigo-50 text-indigo-700',
  };

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div>
          <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-slate-900">
            <ListChecks className="h-6 w-6 text-indigo-600" />
            Line-by-Line Improvements ({analysis.improvements?.length || 0})
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Every improvement is shown on its own separate card. Click{' '}
            <strong className="text-slate-700">Apply Fix</strong> to update your CV and re-score instantly.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1">
          {[
            { id: 'all', label: 'All' },
            { id: 'critical', label: 'Critical' },
            { id: 'recommended', label: 'Recommended' },
            { id: 'polish', label: 'Polish' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSeverityFilter(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                severityFilter === tab.id
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Separate Line-by-Line Improvement Cards */}
      <div className="space-y-4">
        {items.map((item, idx) => {
          const isApplied = appliedIds.has(item.id);
          const canApply =
            item.originalLine &&
            !item.originalLine.startsWith('(') &&
            item.suggestedRewrite &&
            !item.suggestedRewrite.startsWith('Split into');

          return (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-indigo-200"
            >
              {/* Top Meta Line */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-slate-900 px-1.5 text-xs font-bold text-white tabular-nums">
                    #{idx + 1}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                    Line {item.lineNumber}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                      severityStyles[item.severity] || severityStyles.recommended
                    }`}
                  >
                    {item.severity}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{item.category}</span>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  {item.impact}
                </span>
              </div>

              {/* Title & Explanation */}
              <h2 className="mt-3 font-display text-base font-bold text-slate-900">{item.title}</h2>
              <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-slate-600">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                {item.issue}
              </p>

              {/* Separate Original vs Suggested Rewrite Lines */}
              <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
                <div className="rounded-xl border border-rose-200/70 bg-rose-50/40 p-3.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700">
                    Original Line
                  </span>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-slate-700">
                    {item.originalLine}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                      <ArrowRight className="h-3 w-3" />
                      Suggested Rewrite
                    </span>
                    <div className="flex items-center gap-1.5">
                      {canApply && (
                        <button
                          type="button"
                          disabled={isApplied}
                          onClick={() => handleApply(item)}
                          className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                            isApplied
                              ? 'bg-emerald-600 text-white'
                              : 'bg-indigo-600 text-white hover:bg-indigo-700'
                          }`}
                        >
                          {isApplied ? (
                            <>
                              <Check className="h-3 w-3" /> Applied
                            </>
                          ) : (
                            <>
                              <Wand2 className="h-3 w-3" /> Apply Fix
                            </>
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.suggestedRewrite)}
                        className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 shadow-2xs ring-1 ring-slate-200 transition hover:bg-slate-50"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-emerald-950">
                    {item.suggestedRewrite}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
