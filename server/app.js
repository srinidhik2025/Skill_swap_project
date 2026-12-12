import express from 'express';
import { env, getEnvSummary } from './config/env.js';
import {
  SKILL_CATEGORIES,
  PROFICIENCY_LEVELS,
  evaluateMatchAsync,
} from './utils/skillUtils.js';

const app = express();

// Core body parser middleware
app.use(express.json({ limit: '100kb' }));

/**
 * GET /api/health
 * Day 1 health & protocol verification endpoint.
 */
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    service: env.appName,
    version: env.appVersion,
    environment: env.nodeEnv,
    protocol: req.protocol.toUpperCase(),
    secure: req.secure,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    curriculumDay: 1,
    envStatus: getEnvSummary(),
  });
});

/**
 * GET /api/day1/overview
 * Exposes canonical SkillSwap categories and an example ES6+ Promise match computation.
 */
app.get('/api/day1/overview', async (req, res, next) => {
  try {
    const srinidhi = {
      name: 'Srinidhi',
      teachingSkills: ['Python', 'Data Structures'],
      learningInterests: ['UI/UX Design'],
    };

    const arun = {
      name: 'Arun',
      teachingSkills: ['UI/UX Design', 'Figma'],
      learningInterests: ['Python'],
    };

    const sampleMatch = await evaluateMatchAsync(srinidhi, arun);

    res.status(200).json({
      success: true,
      data: {
        categories: SKILL_CATEGORIES,
        proficiencyLevels: PROFICIENCY_LEVELS,
        sampleMatch,
      },
    });
  } catch (error) {
    next(error);
  }
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found.`,
  });
});

// Basic centralized error handler (expanded with Helmet/Winston in Days 5 & 10)
app.use((err, req, res, _next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: env.isProduction ? 'Internal server error' : err.message || 'Server error',
  });
});

export default app;
