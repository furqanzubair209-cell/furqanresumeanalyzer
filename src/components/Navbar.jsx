import React, { useState, memo } from 'react';
import {
  FileSearch,
  Briefcase,
  Tags,
  ListChecks,
  Target,
  Database,
  Menu,
  X,
  Download,
  FileJson,
  Sparkles,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'analyzer', label: 'Analyzer', icon: FileSearch },
  { id: 'roles', label: 'Role Matcher', icon: Briefcase },
  { id: 'keywords', label: 'ATS Keywords', icon: Tags },
  { id: 'improvements', label: 'Line Fixes', icon: ListChecks },
  { id: 'jd-match', label: 'JD Studio', icon: Target },
  { id: 'vault', label: 'CV Vault', icon: Database },
];

const Navbar = memo(function Navbar({
  activeTab,
  onSelectTab,
  analysis,
  vaultCount,
  dbConnected,
  onExportPdf,
  onExportJson,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const getBadge = (id) => {
    if (id === 'vault' && vaultCount > 0) return vaultCount;
    if (!analysis) return null;
    if (id === 'roles') return analysis.suitableRoles?.filter((r) => r.matchScore >= 48).length || 0;
    if (id === 'keywords') return analysis.atsKeywords?.totalFound || 0;
    if (id === 'improvements') return analysis.improvements?.length || 0;
    return null;
  };

  const handleNav = (id) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNav('analyzer')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-500/25">
            <Sparkles className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-base font-bold tracking-tight text-slate-900">
                ResumeAI
              </span>
              <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                Pro
              </span>
            </div>
            <p className="hidden text-[11px] text-slate-500 sm:block">Career & ATS Intelligence</p>
          </div>
        </button>

        {/* Desktop 6-item Navigation */}
        <nav className="hidden items-center gap-1 rounded-xl border border-slate-200/80 bg-slate-100/70 p-1 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            const badge = getBadge(id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-indigo-700 shadow-xs ring-1 ring-slate-200/70'
                    : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
                {badge !== null && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      isActive ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200/80 text-slate-700'
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions & DB Status */}
        <div className="flex items-center gap-2">
          <div
            title={
              dbConnected
                ? 'Connected to MongoDB database'
                : 'MongoDB offline — using local browser cache'
            }
            className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium sm:inline-flex ${
              dbConnected
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-amber-200 bg-amber-50 text-amber-700'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                dbConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
              }`}
            />
            <span>{dbConnected ? 'MongoDB Live' : 'Local Cache'}</span>
          </div>

          {analysis && (
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={onExportPdf}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>PDF</span>
              </button>
              <button
                type="button"
                onClick={onExportJson}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <FileJson className="h-3.5 w-3.5" />
                <span>JSON</span>
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeTab === id;
              const badge = getBadge(id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNav(id)}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    isActive
                      ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {label}
                  </span>
                  {badge !== null && (
                    <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-700 shadow-xs">
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {analysis && (
            <div className="mt-3 flex gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={onExportPdf}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700"
              >
                <Download className="h-3.5 w-3.5" /> Export PDF
              </button>
              <button
                type="button"
                onClick={onExportJson}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700"
              >
                <FileJson className="h-3.5 w-3.5" /> Export JSON
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
});

export default Navbar;
