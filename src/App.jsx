import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import AnalyzerView from './components/AnalyzerView.jsx';
import { analyzeResume } from './utils/analyzer.js';
import { exportAnalysisAsJson, exportAnalysisAsPdf } from './utils/exportUtils.js';
import {
  deleteCvRecord,
  fetchCvRecords,
  fetchHealthStatus,
  saveCvRecord,
  updateCvRecord,
} from './services/api.js';

// Code-split secondary views for fast initial bundle load
const RolesView = lazy(() => import('./components/RolesView.jsx'));
const KeywordsView = lazy(() => import('./components/KeywordsView.jsx'));
const ImprovementsView = lazy(() => import('./components/ImprovementsView.jsx'));
const JdMatchView = lazy(() => import('./components/JdMatchView.jsx'));
const VaultView = lazy(() => import('./components/VaultView.jsx'));

const ViewFallback = () => (
  <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white py-20 text-sm font-medium text-slate-500">
    Loading view...
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('analyzer');
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState('text');
  const [targetRole, setTargetRole] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState(null);

  const [dbConnected, setDbConnected] = useState(false);
  const [vaultRecords, setVaultRecords] = useState([]);
  const [vaultSource, setVaultSource] = useState('local');
  const [vaultLoading, setVaultLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const loadVault = useCallback(async () => {
    setVaultLoading(true);
    try {
      const [health, vault] = await Promise.all([fetchHealthStatus(), fetchCvRecords()]);
      setDbConnected(Boolean(health?.mongodb?.connected));
      setVaultRecords(vault.records || []);
      setVaultSource(vault.source || 'local');
    } finally {
      setVaultLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVault();
  }, [loadVault]);

  const handleRunAnalysis = useCallback((params) => {
    const result = analyzeResume(params);
    setAnalysis(result);
    setSaveMessage('');
  }, []);

  const handleSaveToDb = useCallback(async () => {
    if (!analysis) return;
    setSaving(true);
    setSaveMessage('');
    try {
      const { record, source } = await saveCvRecord(analysis);
      setVaultRecords((prev) => [record, ...prev]);
      setVaultSource(source);
      setSaveMessage(
        source === 'mongodb'
          ? 'Saved CV record to MongoDB!'
          : 'Saved to local browser cache (connect MongoDB in .env for cloud persistence).'
      );
    } finally {
      setSaving(false);
    }
  }, [analysis]);

  const handleSelectTargetRole = useCallback(
    (roleTitle) => {
      setTargetRole(roleTitle);
      if (resumeText.trim()) {
        const updated = analyzeResume({
          rawText: resumeText,
          fileName: fileName || 'pasted-resume.txt',
          fileType,
          targetRole: roleTitle,
          jobDescription,
        });
        setAnalysis(updated);
      }
      setActiveTab('analyzer');
    },
    [resumeText, fileName, fileType, jobDescription]
  );

  const handleLoadRecord = useCallback((record) => {
    setResumeText(record.rawText || '');
    setFileName(record.fileName || '');
    setFileType(record.fileType || 'text');
    setTargetRole(record.targetRole || '');
    setJobDescription(record.jobDescription || '');
    setAnalysis(record);
    setActiveTab('analyzer');
  }, []);

  const handleToggleStar = useCallback(async (record) => {
    const nextStar = !record.isStarred;
    setVaultRecords((prev) =>
      prev.map((r) => (r._id === record._id ? { ...r, isStarred: nextStar } : r))
    );
    await updateCvRecord(record._id, { isStarred: nextStar });
  }, []);

  const handleApplyFix = useCallback(
    (item) => {
      if (!item?.originalLine || !item?.suggestedRewrite) return;
      const updatedText = resumeText.includes(item.originalLine)
        ? resumeText.replace(item.originalLine, item.suggestedRewrite)
        : `${resumeText}\n${item.suggestedRewrite}`;

      setResumeText(updatedText);
      const updatedAnalysis = analyzeResume({
        rawText: updatedText,
        fileName: fileName || 'pasted-resume.txt',
        fileType,
        targetRole,
        jobDescription,
      });
      setAnalysis(updatedAnalysis);
    },
    [resumeText, fileName, fileType, targetRole, jobDescription]
  );

  const handleDeleteRecord = useCallback(async (id) => {
    setVaultRecords((prev) => prev.filter((r) => r._id !== id));
    await deleteCvRecord(id);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        analysis={analysis}
        vaultCount={vaultRecords.length}
        dbConnected={dbConnected}
        onExportPdf={() => analysis && exportAnalysisAsPdf(analysis)}
        onExportJson={() => analysis && exportAnalysisAsJson(analysis)}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'analyzer' && (
          <AnalyzerView
            resumeText={resumeText}
            setResumeText={setResumeText}
            fileName={fileName}
            setFileName={setFileName}
            fileType={fileType}
            setFileType={setFileType}
            targetRole={targetRole}
            setTargetRole={setTargetRole}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
            analysis={analysis}
            onRunAnalysis={handleRunAnalysis}
            onSaveToDb={handleSaveToDb}
            saving={saving}
            saveMessage={saveMessage}
            onNavigate={setActiveTab}
          />
        )}

        <Suspense fallback={<ViewFallback />}>
          {activeTab === 'roles' && (
            <RolesView
              analysis={analysis}
              onSelectTargetRole={handleSelectTargetRole}
              onGoToAnalyzer={() => setActiveTab('analyzer')}
            />
          )}

          {activeTab === 'keywords' && (
            <KeywordsView analysis={analysis} onGoToAnalyzer={() => setActiveTab('analyzer')} />
          )}

          {activeTab === 'improvements' && (
            <ImprovementsView
              analysis={analysis}
              onApplyFix={handleApplyFix}
              onGoToAnalyzer={() => setActiveTab('analyzer')}
            />
          )}

          {activeTab === 'jd-match' && (
            <JdMatchView
              analysis={analysis}
              jobDescription={jobDescription}
              setJobDescription={setJobDescription}
              onReanalyze={() =>
                handleRunAnalysis({
                  rawText: resumeText,
                  fileName: fileName || 'pasted-resume.txt',
                  fileType,
                  targetRole,
                  jobDescription,
                })
              }
              onGoToAnalyzer={() => setActiveTab('analyzer')}
            />
          )}

          {activeTab === 'vault' && (
            <VaultView
              records={vaultRecords}
              loading={vaultLoading}
              dbConnected={dbConnected}
              source={vaultSource}
              onRefresh={loadVault}
              onLoadRecord={handleLoadRecord}
              onToggleStar={handleToggleStar}
              onDeleteRecord={handleDeleteRecord}
            />
          )}
        </Suspense>
      </main>
    </div>
  );
}
