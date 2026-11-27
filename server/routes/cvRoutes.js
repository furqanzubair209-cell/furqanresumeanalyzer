import express from 'express';
import mongoose from 'mongoose';
import { CvRecord } from '../models/CvRecord.js';

const router = express.Router();

const isDbReady = () => mongoose.connection.readyState === 1;

// Middleware to guard routes that require an active MongoDB connection
const requireDb = (req, res, next) => {
  if (!isDbReady()) {
    return res.status(503).json({
      error: 'MongoDB is not connected. Set MONGODB_URI in .env and ensure MongoDB is running.',
      code: 'DB_UNAVAILABLE',
    });
  }
  next();
};

// GET /api/cvs — List CV records with search, role filter, and sorting
router.get('/', requireDb, async (req, res) => {
  try {
    const { q = '', minScore = 0, starred, sort = 'newest', limit = 50 } = req.query;

    const filter = {};
    if (Number(minScore) > 0) {
      filter.overallScore = { $gte: Number(minScore) };
    }
    if (starred === 'true') {
      filter.isStarred = true;
    }
    if (q.trim()) {
      const regex = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { candidateName: regex },
        { fileName: regex },
        { targetRole: regex },
        { 'suitableRoles.title': regex },
        { 'atsKeywords.found.keyword': regex },
      ];
    }

    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      highest: { overallScore: -1, createdAt: -1 },
      lowest: { overallScore: 1, createdAt: -1 },
    };

    const records = await CvRecord.find(filter)
      .sort(sortMap[sort] || sortMap.newest)
      .limit(Math.min(Number(limit) || 50, 100))
      .lean();

    res.json({ records, count: records.length });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch CV records', details: err.message });
  }
});

// GET /api/cvs/:id — Fetch a single CV record
router.get('/:id', requireDb, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid CV record ID' });
    }
    const record = await CvRecord.findById(req.params.id).lean();
    if (!record) {
      return res.status(404).json({ error: 'CV record not found' });
    }
    res.json({ record });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch CV record', details: err.message });
  }
});

// POST /api/cvs — Create a new CV record in MongoDB
router.post('/', requireDb, async (req, res) => {
  try {
    const payload = req.body;
    if (!payload?.rawText || typeof payload.overallScore !== 'number') {
      return res.status(400).json({ error: 'rawText and overallScore are required' });
    }

    const record = await CvRecord.create(payload);
    res.status(201).json({ record, message: 'CV record saved to MongoDB' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save CV record', details: err.message });
  }
});

// PATCH /api/cvs/:id — Update notes, targetRole, or starred status
router.patch('/:id', requireDb, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid CV record ID' });
    }

    const allowedFields = ['candidateName', 'targetRole', 'notes', 'isStarred'];
    const updates = {};
    for (const key of allowedFields) {
      if (key in req.body) {
        updates[key] = req.body[key];
      }
    }

    const record = await CvRecord.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).lean();

    if (!record) {
      return res.status(404).json({ error: 'CV record not found' });
    }
    res.json({ record });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update CV record', details: err.message });
  }
});

// DELETE /api/cvs/:id — Delete a CV record
router.delete('/:id', requireDb, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid CV record ID' });
    }
    const deleted = await CvRecord.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return res.status(404).json({ error: 'CV record not found' });
    }
    res.json({ message: 'CV record deleted', id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete CV record', details: err.message });
  }
});

export default router;
