import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import cvRoutes from './routes/cvRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/resumeai';

app.use(cors());
app.use(express.json({ limit: '5mb' }));

// MongoDB connection with non-crashing retry/status reporting
let dbConnectionError = null;

async function connectMongo() {
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    dbConnectionError = null;
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    dbConnectionError = err.message;
    console.warn('⚠️  MongoDB not reachable yet:', err.message);
    console.warn('   The app will continue running; configure MONGODB_URI in .env to enable DB persistence.');
  }
}

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  dbConnectionError = null;
  console.log('✅ MongoDB reconnected');
});

// Health & DB status endpoint
app.get('/api/health', (req, res) => {
  const readyState = mongoose.connection.readyState;
  const states = { 0: 'disconnected', 1: 'connected', 2: 'connecting', 3: 'disconnecting' };
  res.json({
    ok: true,
    server: 'running',
    mongodb: {
      status: states[readyState] || 'unknown',
      connected: readyState === 1,
      database: readyState === 1 ? mongoose.connection.name : null,
      error: readyState === 1 ? null : dbConnectionError,
    },
    aiConfigured: Boolean(process.env.OPENAI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// CV CRUD routes
app.use('/api/cvs', cvRoutes);

// Optional AI enhancement endpoint when OPENAI_API_KEY is configured
app.post('/api/ai-enhance', async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({
      mode: 'local',
      message: 'No OPENAI_API_KEY configured; using deterministic local analyzer.',
    });
  }

  try {
    const { rawText, targetRole } = req.body;
    if (!rawText) {
      return res.status(400).json({ error: 'rawText is required' });
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.3,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content:
              'You are a senior technical recruiter and ATS expert. Return JSON with keys: executiveSummary (string), bonusTips (array of 3 concise strings).',
          },
          {
            role: 'user',
            content: `Target Role: ${targetRole || 'Best Fit'}\n\nResume:\n${rawText.slice(0, 6000)}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API returned ${response.status}`);
    }

    const data = await response.json();
    const parsed = JSON.parse(data.choices?.[0]?.message?.content || '{}');
    res.json({ mode: 'ai', ...parsed });
  } catch (err) {
    res.status(200).json({
      mode: 'local',
      error: err.message,
    });
  }
});

// Serve built frontend in production
const distPath = path.resolve(__dirname, '../dist');
app.use(express.static(distPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next();
  });
});

connectMongo().finally(() => {
  app.listen(PORT, () => {
    console.log(`🚀 ResumeAI Pro server listening on http://localhost:${PORT}`);
  });
});
