import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load server/.env if present, fallback to root .env without failing if absent
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const parseNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseNumber(process.env.PORT, 5000),
  appName: process.env.APP_NAME || 'SkillSwap',
  appVersion: process.env.APP_VERSION || '1.0.0',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  isProduction: (process.env.NODE_ENV || 'development') === 'production',
});

export const getEnvSummary = () => ({
  appName: env.appName,
  appVersion: env.appVersion,
  nodeEnv: env.nodeEnv,
  port: env.port,
  protocol: env.isProduction ? 'HTTPS (TLS Terminated)' : 'HTTP (Local Dev)',
  hasMongoUri: Boolean(process.env.MONGODB_URI && !process.env.MONGODB_URI.includes('<username>')),
  hasJwtSecret: Boolean(process.env.JWT_SECRET && !process.env.JWT_SECRET.startsWith('replace_')),
});
