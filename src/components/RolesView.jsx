import React, { useMemo, useState } from 'react';
import { Briefcase, CheckCircle2, AlertTriangle, Sparkles, Target } from 'lucide-react';
import EmptyAnalysisState from './EmptyAnalysisState.jsx';

export default function RolesView({ analysis, onSelectTargetRole, onGoToAnalyzer }) {
  const [filterReadiness, setFilterReadiness] = useState('all');

  const roles = useMemo(() => {
    if (!analysis?.suitableRoles) return [];
    if (filterReadiness === 'strong') return analysis.suitableRoles.filter((r) => r.matchScore >= 72);
    if (filterReadiness === 'good') return analysis.suitableRoles.filter((r) => r.matchScore >= 48);
    return analysis.suitableRoles;
  }, [analysis, filterReadiness]);

  if (!analysis) {
    return (
      <EmptyAnalysisState
        title="No CV Analyzed Yet"
        description="Upload or paste your CV in the Analyzer tab to discover which roles you are best suited to apply for."
        onGoToAnalyzer={onGoToAnalyzer}
      />
    );
  }

  const topRole = analysis.suitableRoles[0];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-indigo-200/80 bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-sm sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            Best Role Recommendation
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            {topRole?.title || 'Role Recommendations'}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-indigo-100">
            Based on your CV skills and experience, you have a{' '}
            <strong className="text-white">{topRole?.matchScore}% match</strong> for{' '}
            <strong className="text-white">{topRole?.title}</strong> ({topRole?.seniorityEstimate} level).
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-xl bg-white/15 p-1.5 backdrop-blur-xs">
          {[
            { id: 'all', label: 'All Roles' },
            { id: 'good', label: 'Apply Ready (48%+)' },
            { id: 'strong', label: 'Strong Fit (72%+)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterReadiness(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filterReadiness === tab.id ? 'bg-white text-indigo-700' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Role Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {roles.map((role, index) => {
          const isStrong = role.matchScore >= 72;
          const isGood = role.matchScore >= 48 && role.matchScore < 72;
          const badgeTone = isStrong
            ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
            : isGood
            ? 'bg-indigo-50 text-indigo-700 ring-indigo-200'
            : 'bg-amber-50 text-amber-700 ring-amber-200';

          return (
            <div
              key={role.roleId}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-indigo-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-600 tabular-nums">
                        #{index + 1}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {role.category}
                      </span>
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                      {role.title}
                    </h2>
                  </div>

                  <div className="text-right">
                    <span className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                      {role.matchScore}%
                    </span>
                    <p className="text-[11px] font-medium text-slate-400">{role.seniorityEstimate}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isStrong ? 'bg-emerald-500' : isGood ? 'bg-indigo-600' : 'bg-amber-500'
                    }`}
                    style={{ width: `${role.matchScore}%` }}
                  />
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${badgeTone}`}>
                    <Briefcase className="h-3.5 w-3.5" />
                    {role.readiness}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectTargetRole(role.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    <Target className="h-3.5 w-3.5" />
                    Set as Target Role
                  </button>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600">{role.rationale}</p>

                {/* Matched Skills */}
                <div className="mt-4">
                  <p className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Matched Skills ({role.matchedSkills.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {role.matchedSkills.length > 0 ? (
                      role.matchedSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200/70"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">No direct core matches yet</span>
                    )}
                  </div>
                </div>

                {/* Missing Skills */}
                {role.missingSkills.length > 0 && (
                  <div className="mt-3">
                    <p className="mb-1.5 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber-700">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Skills to Add for Higher Fit
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {role.missingSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200/70"
                        >
                          + {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
