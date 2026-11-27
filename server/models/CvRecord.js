import mongoose from 'mongoose';

const improvementLineSchema = new mongoose.Schema(
  {
    id: String,
    lineNumber: Number,
    category: String,
    severity: { type: String, enum: ['critical', 'recommended', 'polish'], default: 'recommended' },
    title: String,
    originalLine: String,
    issue: String,
    suggestedRewrite: String,
    impact: String,
  },
  { _id: false }
);

const roleMatchSchema = new mongoose.Schema(
  {
    roleId: String,
    title: String,
    category: String,
    matchScore: Number,
    readiness: String,
    seniorityEstimate: String,
    matchedSkills: [String],
    missingSkills: [String],
    rationale: String,
  },
  { _id: false }
);

const cvRecordSchema = new mongoose.Schema(
  {
    candidateName: { type: String, required: true, trim: true, default: 'Untitled Candidate' },
    email: { type: String, trim: true, default: '' },
    phone: { type: String, trim: true, default: '' },
    fileName: { type: String, trim: true, default: 'pasted-resume.txt' },
    fileType: { type: String, trim: true, default: 'text' },
    targetRole: { type: String, trim: true, default: '' },
    jobDescription: { type: String, default: '' },
    rawText: { type: String, required: true },
    wordCount: { type: Number, default: 0 },
    overallScore: { type: Number, required: true, min: 0, max: 100 },
    subScores: {
      atsCompatibility: { type: Number, default: 0 },
      impactMetrics: { type: Number, default: 0 },
      keywordCoverage: { type: Number, default: 0 },
      structureReadability: { type: Number, default: 0 },
    },
    detectedSections: [String],
    atsKeywords: {
      found: [
        {
          keyword: String,
          category: String,
          count: Number,
        },
      ],
      missing: [
        {
          keyword: String,
          category: String,
          priority: String,
        },
      ],
      totalFound: { type: Number, default: 0 },
      densityScore: { type: Number, default: 0 },
    },
    suitableRoles: [roleMatchSchema],
    improvements: [improvementLineSchema],
    jdMatch: {
      score: { type: Number, default: null },
      matchedTerms: [String],
      missingTerms: [String],
      summary: { type: String, default: '' },
    },
    notes: { type: String, default: '' },
    isStarred: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

cvRecordSchema.index({ candidateName: 'text', targetRole: 'text', rawText: 'text' });
cvRecordSchema.index({ createdAt: -1 });
cvRecordSchema.index({ overallScore: -1 });

export const CvRecord = mongoose.model('CvRecord', cvRecordSchema);
