import { jsPDF } from 'jspdf';

export function exportAnalysisAsJson(record) {
  const blob = new Blob([JSON.stringify(record, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${(record.candidateName || 'resume').toLowerCase().replace(/\s+/g, '-')}-analysis.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportAnalysisAsPdf(record) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const margin = 42;
  let y = 50;

  const addLine = (text, size = 10, bold = false, color = [30, 41, 59]) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const wrapped = doc.splitTextToSize(String(text), 510);
    for (const line of wrapped) {
      if (y > 780) {
        doc.addPage();
        y = 50;
      }
      doc.text(line, margin, y);
      y += size + 5;
    }
  };

  addLine('ResumeAI Pro — Comprehensive CV Analysis Report', 16, true, [79, 70, 229]);
  y += 6;
  addLine(`Candidate: ${record.candidateName} | Target Role: ${record.targetRole}`, 11, true);
  addLine(`Overall Score: ${record.overallScore}/100 | Words: ${record.wordCount}`, 10);
  y += 10;

  addLine('Top Suitable Roles', 13, true, [15, 23, 42]);
  (record.suitableRoles || []).slice(0, 5).forEach((role, i) => {
    addLine(`${i + 1}. ${role.title} — ${role.matchScore}% (${role.readiness})`, 10);
  });
  y += 10;

  addLine(`ATS Keywords Found (${record.atsKeywords?.totalFound || 0})`, 13, true, [15, 23, 42]);
  const kwList = (record.atsKeywords?.found || []).map((k) => k.keyword).join(', ');
  addLine(kwList || 'None detected', 9);
  y += 10;

  addLine(`Line-by-Line Improvements (${record.improvements?.length || 0})`, 13, true, [15, 23, 42]);
  (record.improvements || []).forEach((imp, i) => {
    addLine(`${i + 1}. [Line ${imp.lineNumber} | ${imp.severity.toUpperCase()}] ${imp.title}`, 10, true);
    addLine(`   Original: ${imp.originalLine}`, 9, false, [100, 116, 139]);
    addLine(`   Rewrite:  ${imp.suggestedRewrite}`, 9, false, [5, 150, 105]);
    y += 4;
  });

  doc.save(`${(record.candidateName || 'resume').toLowerCase().replace(/\s+/g, '-')}-report.pdf`);
}
