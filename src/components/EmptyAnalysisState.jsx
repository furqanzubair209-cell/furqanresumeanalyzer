import React from 'react';
import { FileSearch, ArrowRight } from 'lucide-react';

export default function EmptyAnalysisState({ title, description, onGoToAnalyzer }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <FileSearch className="h-7 w-7" />
      </div>
      <h2 className="font-display text-xl font-bold text-slate-900">{title}</h2>
      <p className="mt-1.5 max-w-md text-sm text-slate-500">{description}</p>
      <button
        type="button"
        onClick={onGoToAnalyzer}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
      >
        Go to CV Analyzer
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
