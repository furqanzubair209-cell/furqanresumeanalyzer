import {
  ATS_KEYWORD_TAXONOMY,
  ROLE_PROFILES,
  WEAK_VERB_REPLACEMENTS,
} from '../data/knowledgeBase.js';

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const countKeywordOccurrences = (text, keyword) => {
  const regex = new RegExp(`(?<![a-zA-Z0-9])${escapeRegex(keyword)}(?![a-zA-Z0-9])`, 'gi');
  const matches = text.match(regex);
  return matches ? matches.length : 0;
};

const extractContactInfo = (rawText) => {
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = rawText.match(/(\+?\d[\d\s\-()]{7,18}\d)/);
  const hasLinkedIn = /linkedin\.com/i.test(rawText);
  const hasGitHub = /github\.com/i.test(rawText);

  let candidateName = 'Untitled Candidate';
  for (const line of lines.slice(0, 5)) {
    const cleaned = line.replace(/[|•·]/g, ' ').trim();
    if (
      cleaned.length >= 3 &&
      cleaned.length <= 45 &&
      !cleaned.includes('@') &&
      !/http|www\.|resume|curriculum|summary|experience/i.test(cleaned) &&
      /^[A-Za-z.\s'-]+$/.test(cleaned)
    ) {
      candidateName = cleaned;
      break;
    }
  }

  return {
    candidateName,
    email: emailMatch ? emailMatch[0] : '',
    phone: phoneMatch ? phoneMatch[0].trim() : '',
    hasLinkedIn,
    hasGitHub,
  };
};

const detectSections = (rawText) => {
  const sectionPatterns = [
    { name: 'Summary / Profile', regex: /\b(summary|profile|objective|about me)\b/i },
    { name: 'Work Experience', regex: /\b(experience|employment|work history|career)\b/i },
    { name: 'Skills', regex: /\b(skills|technologies|tech stack|competencies)\b/i },
    { name: 'Education', regex: /\b(education|academic|university|degree)\b/i },
    { name: 'Projects', regex: /\b(projects|portfolio|open[- ]source)\b/i },
    { name: 'Certifications', regex: /\b(certifications?|licenses?|awards?)\b/i },
  ];

  return sectionPatterns.filter((s) => s.regex.test(rawText)).map((s) => s.name);
};

const analyzeAtsKeywords = (rawText) => {
  const found = [];
  const foundSet = new Set();

  for (const [category, keywords] of Object.entries(ATS_KEYWORD_TAXONOMY)) {
    for (const keyword of keywords) {
      const count = countKeywordOccurrences(rawText, keyword);
      if (count > 0) {
        found.push({ keyword, category, count });
        foundSet.add(keyword.toLowerCase());
      }
    }
  }

  found.sort((a, b) => b.count - a.count || a.keyword.localeCompare(b.keyword));
  return { found, foundSet };
};

const matchSuitableRoles = (foundSet, rawText) => {
  const yearsMatch = rawText.match(/(\d+)\+?\s*(years?|yrs?)\s*(of)?\s*(experience|exp)?/i);
  const yearsExp = yearsMatch ? Number(yearsMatch[1]) : null;
  const hasSeniorKeywords = /\b(senior|lead|architect|principal|staff|mentoring)\b/i.test(rawText);

  let seniorityEstimate = 'Mid-Level';
  if ((yearsExp !== null && yearsExp >= 5) || hasSeniorKeywords) {
    seniorityEstimate = 'Senior';
  } else if (yearsExp !== null && yearsExp <= 1) {
    seniorityEstimate = 'Junior / Entry';
  }

  const roles = ROLE_PROFILES.map((role) => {
    const matchedCore = role.coreSkills.filter((s) => foundSet.has(s.toLowerCase()));
    const matchedBonus = role.bonusSkills.filter((s) => foundSet.has(s.toLowerCase()));
    const missingSkills = [
      ...role.coreSkills.filter((s) => !foundSet.has(s.toLowerCase())),
      ...role.bonusSkills.filter((s) => !foundSet.has(s.toLowerCase())).slice(0, 3),
    ];

    const coreWeight = role.coreSkills.length ? (matchedCore.length / role.coreSkills.length) * 75 : 0;
    const bonusWeight = role.bonusSkills.length ? (matchedBonus.length / role.bonusSkills.length) * 25 : 0;
    const matchScore = Math.min(98, Math.round(coreWeight + bonusWeight));

    let readiness = 'Explore / Upskill';
    if (matchScore >= 72) readiness = 'Strong Fit — Apply Now';
    else if (matchScore >= 48) readiness = 'Good Fit — Tailor CV';
    else if (matchScore >= 30) readiness = 'Stretch Role';

    return {
      roleId: role.roleId,
      title: role.title,
      category: role.category,
      matchScore,
      readiness,
      seniorityEstimate,
      matchedSkills: [...matchedCore, ...matchedBonus],
      missingSkills: missingSkills.slice(0, 6),
      rationale: role.rationale,
    };
  });

  return roles.sort((a, b) => b.matchScore - a.matchScore);
};

const generateLineByLineImprovements = (rawText, contactInfo, detectedSections) => {
  const lines = rawText.split(/\r?\n/);
  const improvements = [];
  let idCounter = 1;

  const addImprovement = (item) => {
    improvements.push({
      id: `imp-${idCounter++}`,
      ...item,
    });
  };

  // 1. Structural & contact line checks
  if (!contactInfo.email) {
    addImprovement({
      lineNumber: 1,
      category: 'Contact & ATS Header',
      severity: 'critical',
      title: 'Missing professional email address',
      originalLine: lines[0]?.trim() || '(Header)',
      issue: 'ATS parsers and recruiters require a clearly formatted email address at the top of the CV.',
      suggestedRewrite: `${contactInfo.candidateName} | your.name@domain.com | linkedin.com/in/your-profile`,
      impact: '+8 ATS Parseability',
    });
  }

  if (!contactInfo.hasLinkedIn && !contactInfo.hasGitHub) {
    addImprovement({
      lineNumber: 2,
      category: 'Contact & ATS Header',
      severity: 'recommended',
      title: 'Add LinkedIn or GitHub profile URLs',
      originalLine: lines[1]?.trim() || '(Contact Line)',
      issue: 'Technical and hiring managers verify work history and code samples via LinkedIn/GitHub links.',
      suggestedRewrite: 'Include clickable URLs: linkedin.com/in/username | github.com/username',
      impact: '+5 Recruiter Trust',
    });
  }

  if (!detectedSections.includes('Summary / Profile')) {
    addImprovement({
      lineNumber: 3,
      category: 'Structure & Sections',
      severity: 'recommended',
      title: 'Add a targeted 2–3 line Executive Summary',
      originalLine: '(Missing Summary Section)',
      issue: 'Without a top summary, recruiters spend extra time guessing your target role and core stack.',
      suggestedRewrite:
        'SUMMARY: Results-driven Software Engineer with X+ years building high-traffic React & Node.js applications, improving performance by 35%+.',
      impact: '+7 Clarity Score',
    });
  }

  // 2. Inspect every bullet / experience line individually
  const weakVerbEntries = Object.entries(WEAK_VERB_REPLACEMENTS);
  const hasMetricRegex = /(\d+%|\$\d+|\d+x|\d+\+|\b\d{2,}\b)/;

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.length < 18) return;

    const isBullet = /^[-•*▪◦]/.test(trimmed) || trimmed.split(/\s+/).length >= 7;
    if (!isBullet) return;

    // Skip obvious section headers or contact lines
    if (trimmed.includes('@') || /^(skills|education|experience|summary|projects)\b/i.test(trimmed)) {
      return;
    }

    const cleanContent = trimmed.replace(/^[-•*▪◦]\s*/, '');
    const lower = cleanContent.toLowerCase();

    // Check weak opening verbs
    const weakMatch = weakVerbEntries.find(([weak]) => lower.startsWith(weak));
    if (weakMatch) {
      const [weak, strong] = weakMatch;
      const rewritten = cleanContent.replace(new RegExp(`^${escapeRegex(weak)}`, 'i'), strong);
      addImprovement({
        lineNumber: idx + 1,
        category: 'Action Verbs',
        severity: 'recommended',
        title: `Replace passive phrase "${weak}" with a high-impact verb`,
        originalLine: trimmed,
        issue: `Opening a bullet with "${weak}" understates your ownership and fails to stand out in 6-second recruiter scans.`,
        suggestedRewrite: `• ${rewritten}${hasMetricRegex.test(cleanContent) ? '' : ', measurably improving delivery speed by 25%.'}`,
        impact: '+4 Impact Score',
      });
    }

    // Check missing quantifiable metrics on experience-like bullets
    const looksLikeWorkBullet =
      /^[-•*▪◦]/.test(trimmed) ||
      /^(developed|engineered|built|created|designed|managed|led|implemented|architected|optimized|deployed)/i.test(
        cleanContent
      );

    if (looksLikeWorkBullet && !hasMetricRegex.test(cleanContent) && !weakMatch) {
      addImprovement({
        lineNumber: idx + 1,
        category: 'Quantifiable Impact',
        severity: 'critical',
        title: 'Add measurable metrics (%, $, latency, users, or scale)',
        originalLine: trimmed,
        issue: 'This line describes a responsibility without an outcome. Quantified bullets are 2.4x more likely to pass screening.',
        suggestedRewrite: `• ${cleanContent.replace(/\.$/, '')}, serving 10,000+ users and reducing latency by 30%.`,
        impact: '+6 Impact Score',
      });
    }

    // Check overly long bullets (> 34 words)
    const wordCount = cleanContent.split(/\s+/).length;
    if (wordCount > 34) {
      addImprovement({
        lineNumber: idx + 1,
        category: 'Clarity & Brevity',
        severity: 'polish',
        title: `Condense verbose bullet (${wordCount} words → aim for ≤ 25)`,
        originalLine: trimmed,
        issue: 'Long multi-clause bullets reduce readability on mobile and ATS preview panes.',
        suggestedRewrite: `Split into two crisp 1-line bullets: lead with the action + metric, then state the core tech stack.`,
        impact: '+3 Readability',
      });
    }
  });

  // 3. Ensure at least one polish tip if CV is already very strong
  if (improvements.length === 0) {
    addImprovement({
      lineNumber: 1,
      category: 'Polish & Tailoring',
      severity: 'polish',
      title: 'Tailor top 3 bullets to mirror your target Job Description',
      originalLine: lines.find((l) => l.trim().startsWith('-'))?.trim() || '(Top Experience Bullet)',
      issue: 'Your CV structure and metrics are strong. Mirroring exact JD terminology maximizes ATS ranking.',
      suggestedRewrite: 'Align your top 3 bullets with the exact nouns and tools listed in the target role posting.',
      impact: '+3 ATS Rank',
    });
  }

  return improvements;
};

const analyzeJobDescriptionMatch = (rawText, jobDescription) => {
  if (!jobDescription || !jobDescription.trim()) {
    return { score: null, matchedTerms: [], missingTerms: [], summary: '' };
  }

  const stopWords = new Set([
    'with', 'that', 'this', 'from', 'your', 'have', 'will', 'they', 'their', 'about',
    'more', 'than', 'into', 'over', 'such', 'work', 'team', 'years', 'experience',
    'role', 'using', 'able', 'good', 'strong', 'skills', 'including', 'required',
    'preferred', 'looking', 'seeking', 'build', 'building', 'develop', 'developing',
  ]);

  // Extract meaningful technical & domain terms from JD
  const jdLower = jobDescription.toLowerCase();
  const cvLower = rawText.toLowerCase();

  const allTaxonomyTerms = Object.values(ATS_KEYWORD_TAXONOMY).flat();
  const matchedTerms = [];
  const missingTerms = [];

  for (const term of allTaxonomyTerms) {
    if (countKeywordOccurrences(jobDescription, term) > 0) {
      if (countKeywordOccurrences(rawText, term) > 0) {
        matchedTerms.push(term);
      } else {
        missingTerms.push(term);
      }
    }
  }

  // Also extract significant standalone words from JD if taxonomy yielded few
  if (matchedTerms.length + missingTerms.length < 6) {
    const jdWords = [...new Set(jdLower.match(/\b[a-z][a-z0-9+#.-]{3,}\b/g) || [])]
      .filter((w) => !stopWords.has(w))
      .slice(0, 20);

    for (const w of jdWords) {
      if (cvLower.includes(w)) {
        if (!matchedTerms.some((t) => t.toLowerCase() === w)) matchedTerms.push(w);
      } else {
        if (!missingTerms.some((t) => t.toLowerCase() === w)) missingTerms.push(w);
      }
    }
  }

  const total = matchedTerms.length + missingTerms.length;
  const score = total > 0 ? Math.round((matchedTerms.length / total) * 100) : 50;

  let summary = `Matched ${matchedTerms.length} of ${total} key requirements from the job description.`;
  if (missingTerms.length > 0) {
    summary += ` Consider incorporating: ${missingTerms.slice(0, 5).join(', ')}.`;
  }

  return {
    score,
    matchedTerms: matchedTerms.slice(0, 25),
    missingTerms: missingTerms.slice(0, 20),
    summary,
  };
};

/**
 * Runs a complete deterministic CV analysis returning scores, suitable roles,
 * full ATS keyword breakdown, and separate line-by-line improvements.
 */
export function analyzeResume({ rawText, fileName = 'pasted-resume.txt', fileType = 'text', targetRole = '', jobDescription = '' }) {
  const cleanText = (rawText || '').trim();
  const wordCount = cleanText ? cleanText.split(/\s+/).length : 0;

  const contactInfo = extractContactInfo(cleanText);
  const detectedSections = detectSections(cleanText);
  const { found, foundSet } = analyzeAtsKeywords(cleanText);
  const suitableRoles = matchSuitableRoles(foundSet, cleanText);

  // Determine missing ATS keywords based on target role or top matched role
  const primaryRole =
    ROLE_PROFILES.find((r) => r.title.toLowerCase() === targetRole.toLowerCase()) ||
    ROLE_PROFILES.find((r) => r.roleId === suitableRoles[0]?.roleId) ||
    ROLE_PROFILES[0];

  const missingKeywords = [];
  for (const skill of primaryRole.coreSkills) {
    if (!foundSet.has(skill.toLowerCase())) {
      missingKeywords.push({ keyword: skill, category: primaryRole.category, priority: 'High' });
    }
  }
  for (const skill of primaryRole.bonusSkills) {
    if (!foundSet.has(skill.toLowerCase())) {
      missingKeywords.push({ keyword: skill, category: primaryRole.category, priority: 'Medium' });
    }
  }

  const improvements = generateLineByLineImprovements(cleanText, contactInfo, detectedSections);
  const jdMatch = analyzeJobDescriptionMatch(cleanText, jobDescription);

  // Calculate sub-scores (0–100)
  const metricMatches = cleanText.match(/(\d+%|\$\d+|\d+x|\d+\+)/g) || [];
  const atsCompatibility = Math.min(
    100,
    40 +
      (contactInfo.email ? 15 : 0) +
      (contactInfo.phone ? 10 : 0) +
      detectedSections.length * 6
  );
  const impactMetrics = Math.min(100, 35 + Math.min(metricMatches.length, 8) * 8);
  const keywordCoverage = Math.min(100, 25 + Math.min(found.length, 25) * 3);
  const structureReadability = Math.min(
    100,
    45 +
      (wordCount >= 220 && wordCount <= 950 ? 25 : wordCount >= 120 ? 15 : 5) +
      (detectedSections.length >= 4 ? 20 : detectedSections.length * 5) +
      (contactInfo.hasLinkedIn || contactInfo.hasGitHub ? 10 : 0)
  );

  const overallScore = Math.round(
    atsCompatibility * 0.28 +
      impactMetrics * 0.26 +
      keywordCoverage * 0.26 +
      structureReadability * 0.2
  );

  return {
    candidateName: contactInfo.candidateName,
    email: contactInfo.email,
    phone: contactInfo.phone,
    fileName,
    fileType,
    targetRole: targetRole || suitableRoles[0]?.title || 'Full-Stack Software Engineer',
    jobDescription,
    rawText: cleanText,
    wordCount,
    overallScore,
    subScores: {
      atsCompatibility,
      impactMetrics,
      keywordCoverage,
      structureReadability,
    },
    detectedSections,
    atsKeywords: {
      found,
      missing: missingKeywords,
      totalFound: found.length,
      densityScore: keywordCoverage,
    },
    suitableRoles,
    improvements,
    jdMatch,
  };
}
