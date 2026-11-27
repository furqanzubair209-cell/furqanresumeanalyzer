import * as pdfjsLib from 'pdfjs-dist/build/pdf.mjs';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import mammoth from 'mammoth';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Extracts plain text from an uploaded PDF, DOCX, or TXT/MD resume file.
 */
export async function extractTextFromFile(file) {
  const name = file.name.toLowerCase();

  if (name.endsWith('.pdf') || file.type === 'application/pdf') {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pages = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      // Preserve line breaks by grouping items with similar Y coordinates
      const lines = [];
      let currentY = null;
      let currentLine = [];

      for (const item of textContent.items) {
        const y = Math.round(item.transform[5]);
        if (currentY !== null && Math.abs(y - currentY) > 4) {
          lines.push(currentLine.join(' ').trim());
          currentLine = [];
        }
        currentY = y;
        if (item.str) currentLine.push(item.str);
      }
      if (currentLine.length) lines.push(currentLine.join(' ').trim());
      pages.push(lines.filter(Boolean).join('\n'));
    }

    return {
      text: pages.join('\n\n').trim(),
      fileType: 'pdf',
      pageCount: pdf.numPages,
    };
  }

  if (
    name.endsWith('.docx') ||
    file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return {
      text: (result.value || '').trim(),
      fileType: 'docx',
      pageCount: null,
    };
  }

  if (name.endsWith('.txt') || name.endsWith('.md') || file.type.startsWith('text/')) {
    const text = await file.text();
    return {
      text: text.trim(),
      fileType: 'text',
      pageCount: null,
    };
  }

  throw new Error('Unsupported file format. Please upload a PDF, DOCX, or TXT file.');
}
