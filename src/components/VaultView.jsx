import React, { useState } from 'react';
import {
  Database,
  Search,
  Star,
  Trash2,
  FolderOpen,
  Download,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  GitCompare,
  X,
} from 'lucide-react';
import { exportAnalysisAsPdf } from '../utils/exportUtils.js';

export default function VaultView({
  records,
  loading,
  dbConnected,
  source,
  onRefresh,
  onLoadRecord,
  onToggleStar,
  onDeleteRecord,
}) {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [starredOnly, setStarredOnly] = useState(false);
  const [compareIds, setCompareIds] = useState([]);

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const compared = compareIds
    .map((id) => records.find((r) => r._id === id))
    .filter(Boolean);

  const filtered = records
    .filter((r) => {
      if (starredOnly && !r.isStarred) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        r.candidateName?.toLowerCase().includes(q) ||
        r.targetRole?.toLowerCase().includes(q) ||
        r.fileName?.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sort === 'highest') return b.overallScore - a.overallScore;
      if (sort === 'lowest') return a.overallScore - b.overallScore;
      if (sort === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  return (
    <div className="space-y-6">
      {/* Vault Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-indigo-600" />
              <h1 className="font-display text-2xl font-bold text-slate-900">
                CV Records Vault ({records.length})
              </h1>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Persistent MongoDB storage for analyzed CVs. Select any 2 records to compare side-by-side.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                dbConnected
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-amber-200 bg-amber-50 text-amber-700'
              }`}
            >
              {dbConnected ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" /> Connected to MongoDB
                </>
              ) : (
                <>
                  <AlertTriangle className="h-3.5 w-3.5" /> Offline Cache ({source})
                </>
              )}
            </span>
            <button
              type="button"
              onClick={onRefresh}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by candidate name, role, or filename..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            <option value="newest">Newest First</option>
            <option value="highest">Highest Score</option>
            <option value="lowest">Lowest Score</option>
            <option value="oldest">Oldest First</option>
          </select>

          <button
            type="button"
            onClick={() => setStarredOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              starredOnly
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Star className={`h-3.5 w-3.5 ${starredOnly ? 'fill-amber-400 text-amber-500' : ''}`} />
            Starred
          </button>
        </div>
      </div>

      {/* Side-by-Side Comparison Drawer */}
      {compared.length === 2 && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <GitCompare className="h-5 w-5 text-indigo-600" />
              Side-by-Side CV Comparison
            </h2>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            >
              <X className="h-3.5 w-3.5" /> Clear
            </button>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {compared.map((rec) => (
              <div key={rec._id} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-slate-900">{rec.candidateName}</h3>
                    <p className="text-xs text-indigo-600">{rec.targetRole}</p>
                  </div>
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-sm font-extrabold text-white tabular-nums">
                    {rec.overallScore}/100
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg bg-slate-50 p-2">
                    ATS: <strong>{rec.subScores?.atsCompatibility || 0}%</strong>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2">
                    Impact: <strong>{rec.subScores?.impactMetrics || 0}%</strong>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2">
                    Keywords: <strong>{rec.atsKeywords?.totalFound || 0}</strong>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-2">
                    Line Fixes: <strong>{rec.improvements?.length || 0}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Records List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Database className="mx-auto mb-3 h-10 w-10 text-slate-300" />
          <h2 className="font-display text-lg font-bold text-slate-800">No CV Records Found</h2>
          <p className="mt-1 text-sm text-slate-500">
            Analyze a resume and click &ldquo;Save CV to MongoDB&rdquo; to store it in your vault.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((record) => {
            const isCompared = compareIds.includes(record._id);
            return (
              <div
                key={record._id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition hover:shadow-md ${
                  isCompared ? 'border-indigo-500 ring-2 ring-indigo-500/20' : 'border-slate-200/90 hover:border-indigo-200'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {record.candidateName}
                      </h3>
                      <p className="text-xs font-medium text-indigo-600">{record.targetRole}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-lg bg-slate-900 px-2 py-1 text-xs font-extrabold text-white tabular-nums">
                        {record.overallScore}/100
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleStar(record)}
                        aria-label="Toggle favorite"
                        className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            record.isStarred ? 'fill-amber-400 text-amber-500' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-500">
                    <span className="rounded bg-slate-100 px-2 py-0.5">{record.fileName}</span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 tabular-nums">
                      {record.atsKeywords?.totalFound || 0} ATS keywords
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 tabular-nums">
                      {record.improvements?.length || 0} line fixes
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => toggleCompare(record._id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                      isCompared
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <GitCompare className="h-3.5 w-3.5" />
                    {isCompared ? 'Selected' : 'Compare'}
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => exportAnalysisAsPdf(record)}
                      title="Export PDF"
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRecord(record._id)}
                      title="Delete record"
                      className="rounded-lg border border-slate-200 p-1.5 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onLoadRecord(record)}
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                    >
                      <FolderOpen className="h-3.5 w-3.5" />
                      Open
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
