import React, { useMemo, useState } from 'react';
import {
  Tags,
  Search,
  Copy,
  Check,
  PlusCircle,
  CheckCircle2,
  XCircle,
  ShieldCheck,
} from 'lucide-react';
import EmptyAnalysisState from './EmptyAnalysisState.jsx';

export default function KeywordsView({ analysis, onGoToAnalyzer }) {
  const [query, setQuery] = useState('');
  const [copiedAll, setCopiedAll] = useState(false);

  const groupedFound = useMemo(() => {
    const found = analysis?.atsKeywords?.found || [];
    const filtered = query.trim()
      ? found.filter(
          (item) =>
            item.keyword.toLowerCase().includes(query.toLowerCase()) ||
            item.category.toLowerCase().includes(query.toLowerCase())
        )
      : found;

    return filtered.reduce((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {});
  }, [analysis, query]);

  if (!analysis) {
    return (
      <EmptyAnalysisState
        title="No ATS Keywords Extracted Yet"
        description="Analyze your CV first to inspect every detected ATS keyword and missing high-priority terms."
        onGoToAnalyzer={onGoToAnalyzer}
      />
    );
  }

  const allFoundList = analysis.atsKeywords?.found || [];
  const missingList = analysis.atsKeywords?.missing || [];

  const atsChecks = [
    { label: 'Email address detected', pass: Boolean(analysis.email) },
    { label: 'Phone number detected', pass: Boolean(analysis.phone) },
    {
      label: 'Optimal length (220–950 words)',
      pass: analysis.wordCount >= 220 && analysis.wordCount <= 950,
    },
    { label: '4+ standard resume sections', pass: (analysis.detectedSections?.length || 0) >= 4 },
    { label: '10+ ATS keywords matched', pass: allFoundList.length >= 10 },
    { label: 'Impact & metrics score ≥ 60%', pass: (analysis.subScores?.impactMetrics || 0) >= 60 },
  ];

  const handleCopyAll = async () => {
    const text = allFoundList.map((k) => k.keyword).join(', ');
    await navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Summary Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            All ATS Keywords ({allFoundList.length})
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Every recognized technical, domain, and leadership keyword detected across your CV,
            grouped by ATS taxonomy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter keywords..."
              className="rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {copiedAll ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            {copiedAll ? 'Copied!' : 'Copy All Keywords'}
          </button>
        </div>
      </div>

      {/* ATS Parseability Audit Checklist */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <h2 className="mb-3 flex items-center gap-2 font-display text-base font-bold text-slate-900">
          <ShieldCheck className="h-5 w-5 text-indigo-600" />
          ATS Parseability & Readiness Audit
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {atsChecks.map((check) => (
            <div
              key={check.label}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold ${
                check.pass
                  ? 'border-emerald-200 bg-emerald-50/60 text-emerald-800'
                  : 'border-rose-200 bg-rose-50/60 text-rose-800'
              }`}
            >
              {check.pass ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
              )}
              <span>{check.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Found Keywords by Category */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Object.entries(groupedFound).map(([category, items]) => (
          <div key={category} className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
                <Tags className="h-4 w-4 text-indigo-600" />
                {category}
              </h2>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 tabular-nums">
                {items.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item.keyword}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-1 text-xs font-semibold text-emerald-800"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  {item.keyword}
                  <span className="rounded bg-white/80 px-1 text-[10px] font-bold text-emerald-700 tabular-nums">
                    ×{item.count}
                  </span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Missing High-Impact ATS Keywords */}
      <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <PlusCircle className="h-5 w-5 text-amber-600" />
              Recommended Missing ATS Keywords for {analysis.targetRole}
            </h2>
            <p className="text-xs text-slate-600">
              Adding truthful experience with these keywords can significantly boost ATS ranking.
            </p>
          </div>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 tabular-nums">
            {missingList.length} Missing
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {missingList.length > 0 ? (
            missingList.map((item) => (
              <span
                key={item.keyword}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs"
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.priority === 'High' ? 'bg-rose-500' : 'bg-amber-500'
                  }`}
                />
                {item.keyword}
                <span className="text-[10px] font-medium text-slate-400">{item.priority}</span>
              </span>
            ))
          ) : (
            <p className="text-sm font-medium text-emerald-700">
              Awesome! Your CV already covers all core & bonus ATS keywords for this target role.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
