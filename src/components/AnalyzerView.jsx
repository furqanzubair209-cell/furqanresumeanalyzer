import React, { useRef, useState } from 'react';
import {
  UploadCloud,
  Sparkles,
  FileText,
  CheckCircle2,
  ArrowRight,
  BookmarkPlus,
  Loader2,
  AlertCircle,
  Briefcase,
  Tags,
  ListChecks,
} from 'lucide-react';
import ScoreRing from './ScoreRing.jsx';
import { SAMPLE_CVS, ROLE_PROFILES } from '../data/knowledgeBase.js';
import { extractTextFromFile } from '../utils/fileParser.js';

export default function AnalyzerView({
  resumeText,
  setResumeText,
  fileName,
  setFileName,
  fileType,
  setFileType,
  targetRole,
  setTargetRole,
  jobDescription,
  setJobDescription,
  analysis,
  onRunAnalysis,
  onSaveToDb,
  saving,
  saveMessage,
  onNavigate,
}) {
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parseError, setParseError] = useState('');

  const handleFile = async (file) => {
    if (!file) return;
    setParsing(true);
    setParseError('');
    try {
      const result = await extractTextFromFile(file);
      if (!result.text) {
        throw new Error('Could not extract readable text from this file.');
      }
      setResumeText(result.text);
      setFileName(file.name);
      setFileType(result.fileType);
      onRunAnalysis({
        rawText: result.text,
        fileName: file.name,
        fileType: result.fileType,
        targetRole,
        jobDescription,
      });
    } catch (err) {
      setParseError(err.message || 'Failed to parse file.');
    } finally {
      setParsing(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const loadSample = (sample) => {
    setResumeText(sample.text);
    setFileName(`${sample.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`);
    setFileType('text');
    setTargetRole(sample.targetRole);
    onRunAnalysis({
      rawText: sample.text,
      fileName: `${sample.label}.txt`,
      fileType: 'text',
      targetRole: sample.targetRole,
      jobDescription,
    });
  };

  return (
    <div className="space-y-6">
      {/* Hero / Input Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Upload & Paste */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-7 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                Analyze Your CV
              </h1>
              <p className="text-sm text-slate-500">
                Upload PDF, DOCX, or TXT — or paste your resume below for instant career intelligence.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_CVS.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => loadSample(sample)}
                  className="rounded-lg border border-indigo-200 bg-indigo-50/70 px-2.5 py-1 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                >
                  Try: {sample.label.split(' ')[0]} CV
                </button>
              ))}
            </div>
          </div>

          {/* Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
            className={`group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition ${
              dragging
                ? 'border-indigo-500 bg-indigo-50/70'
                : 'border-slate-300 bg-slate-50/60 hover:border-indigo-400 hover:bg-indigo-50/30'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt,.md"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            {parsing ? (
              <Loader2 className="mb-2 h-8 w-8 animate-spin text-indigo-600" />
            ) : (
              <UploadCloud className="mb-2 h-8 w-8 text-indigo-500 transition group-hover:scale-105" />
            )}
            <p className="text-sm font-semibold text-slate-800">
              {parsing ? 'Extracting resume text...' : 'Drop your CV here, or click to browse'}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Supports PDF, DOCX, and TXT • Parsed privately in your browser
            </p>
            {fileName && (
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-xs ring-1 ring-slate-200">
                <FileText className="h-3.5 w-3.5 text-indigo-600" />
                {fileName}
              </span>
            )}
          </div>

          {parseError && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {parseError}
            </div>
          )}

          {/* Resume Textarea */}
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="cv-text" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Resume Content
              </label>
              <span className="text-xs text-slate-400 tabular-nums">
                {resumeText.trim() ? resumeText.trim().split(/\s+/).length : 0} words
              </span>
            </div>
            <textarea
              id="cv-text"
              rows={9}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your full resume text here..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 font-mono text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Target Role & Action Bar */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="target-role" className="mb-1 block text-xs font-semibold text-slate-600">
                Target Role (Optional)
              </label>
              <select
                id="target-role"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="">Auto-detect best role from CV</option>
                {ROLE_PROFILES.map((r) => (
                  <option key={r.roleId} value={r.title}>
                    {r.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="jd-quick" className="mb-1 block text-xs font-semibold text-slate-600">
                Quick Job Description (Optional)
              </label>
              <input
                id="jd-quick"
                type="text"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste key JD requirements..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={!resumeText.trim()}
              onClick={() =>
                onRunAnalysis({
                  rawText: resumeText,
                  fileName: fileName || 'pasted-resume.txt',
                  fileType: fileType || 'text',
                  targetRole,
                  jobDescription,
                })
              }
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-violet-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
            >
              <Sparkles className="h-4 w-4" />
              Run Comprehensive Analysis
            </button>

            {analysis && (
              <button
                type="button"
                disabled={saving}
                onClick={onSaveToDb}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <BookmarkPlus className="h-4 w-4 text-indigo-600" />}
                Save CV to MongoDB
              </button>
            )}
          </div>

          {saveMessage && (
            <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              {saveMessage}
            </p>
          )}
        </div>

        {/* Right: Executive Summary Scorecard */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs lg:col-span-5 sm:p-6">
          {!analysis ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Sparkles className="h-7 w-7" />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900">Ready to Score Your CV</h2>
              <p className="mt-1.5 max-w-xs text-sm text-slate-500">
                Upload a resume or load a sample CV to unlock role recommendations, full ATS keyword
                extraction, and line-by-line fixes.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                    Candidate Profile
                  </span>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {analysis.candidateName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Best Fit: <strong className="text-slate-700">{analysis.suitableRoles?.[0]?.title}</strong>
                  </p>
                </div>
                <ScoreRing score={analysis.overallScore} size={108} strokeWidth={9} label="Score" />
              </div>

              {/* 4 Sub-scores */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'ATS Compatibility', value: analysis.subScores.atsCompatibility },
                  { label: 'Impact & Metrics', value: analysis.subScores.impactMetrics },
                  { label: 'Keyword Coverage', value: analysis.subScores.keywordCoverage },
                  { label: 'Structure & Clarity', value: analysis.subScores.structureReadability },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-600">{metric.label}</span>
                      <span className="text-sm font-bold text-slate-900 tabular-nums">{metric.value}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                        style={{ width: `${metric.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Detected Sections */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Detected Resume Sections
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.detectedSections.map((sec) => (
                    <span
                      key={sec}
                      className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200/70"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {sec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deep-Dive Quick Navigation Cards */}
              <div className="grid grid-cols-1 gap-2 border-t border-slate-100 pt-4 sm:grid-cols-3 lg:grid-cols-1">
                <button
                  type="button"
                  onClick={() => onNavigate('roles')}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-left transition hover:border-indigo-300 hover:bg-indigo-50/40"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <Briefcase className="h-4 w-4 text-indigo-600" />
                    Top Role: {analysis.suitableRoles?.[0]?.title} ({analysis.suitableRoles?.[0]?.matchScore}%)
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('keywords')}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-left transition hover:border-indigo-300 hover:bg-indigo-50/40"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <Tags className="h-4 w-4 text-emerald-600" />
                    {analysis.atsKeywords?.totalFound} ATS Keywords Detected
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('improvements')}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-left transition hover:border-indigo-300 hover:bg-indigo-50/40"
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <ListChecks className="h-4 w-4 text-amber-600" />
                    {analysis.improvements?.length} Line-by-Line Improvements Ready
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
