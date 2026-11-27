import React from 'react';
import { Target, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import ScoreRing from './ScoreRing.jsx';
import EmptyAnalysisState from './EmptyAnalysisState.jsx';

export default function JdMatchView({
  analysis,
  jobDescription,
  setJobDescription,
  onReanalyze,
  onGoToAnalyzer,
}) {
  if (!analysis) {
    return (
      <EmptyAnalysisState
        title="Upload a CV First"
        description="Once your CV is loaded in the Analyzer, compare it side-by-side against any target Job Description here."
        onGoToAnalyzer={onGoToAnalyzer}
      />
    );
  }

  const jdMatch = analysis.jdMatch || { score: null, matchedTerms: [], missingTerms: [], summary: '' };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: JD Input */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6 sm:p-6">
        <h1 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
          <Target className="h-5 w-5 text-indigo-600" />
          Job Description Match Studio
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Paste the full job posting below to measure exact keyword alignment and uncover missing
          requirements.
        </p>

        <textarea
          rows={11}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the full Job Description (responsibilities, required skills, tech stack)..."
          className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 text-sm leading-relaxed text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />

        <button
          type="button"
          onClick={onReanalyze}
          disabled={!jobDescription.trim()}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
        >
          <Sparkles className="h-4 w-4" />
          Compare CV vs Job Description
        </button>
      </div>

      {/* Right: Match Results */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-6 sm:p-6">
        {jdMatch.score === null ? (
          <div className="flex h-full flex-col items-center justify-center py-12 text-center">
            <Target className="mb-3 h-10 w-10 text-slate-300" />
            <h2 className="font-display text-lg font-bold text-slate-800">Waiting for Job Description</h2>
            <p className="mt-1 max-w-xs text-sm text-slate-500">
              Paste a job description on the left and click Compare to see your exact JD fit score.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  JD Alignment Score
                </span>
                <h2 className="mt-0.5 font-display text-xl font-bold text-slate-900">
                  {analysis.candidateName}
                </h2>
                <p className="mt-1 text-xs text-slate-600">{jdMatch.summary}</p>
              </div>
              <ScoreRing score={jdMatch.score} size={104} strokeWidth={9} label="JD Fit" />
            </div>

            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Matched JD Terms ({jdMatch.matchedTerms.length})
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {jdMatch.matchedTerms.map((term) => (
                  <span
                    key={term}
                    className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200/70"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700">
                <XCircle className="h-4 w-4" />
                Missing JD Terms ({jdMatch.missingTerms.length})
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {jdMatch.missingTerms.length > 0 ? (
                  jdMatch.missingTerms.map((term) => (
                    <span
                      key={term}
                      className="rounded-md bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-800 ring-1 ring-rose-200/70"
                    >
                      {term}
                    </span>
                  ))
                ) : (
                  <span className="text-xs font-medium text-emerald-700">
                    All key JD terms are already present in your CV!
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
