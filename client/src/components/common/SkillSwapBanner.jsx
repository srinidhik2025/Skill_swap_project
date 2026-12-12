import { useEffect, useState } from 'react';
import {
  fetchJsonWithTimeout,
  parseSkillCsv,
  calculateExchangePreview,
} from '../../utils/skillUtils.js';

const EXCHANGE_SCENARIOS = [
  {
    learnerA: 'Srinidhi',
    teachesA: 'Python',
    wantsA: 'UI/UX Design',
    learnerB: 'Arun',
    teachesB: 'UI/UX Design',
    wantsB: 'Python',
  },
  {
    learnerA: 'Kavya',
    teachesA: 'Data Science',
    wantsA: 'Public Speaking',
    learnerB: 'Rohan',
    teachesB: 'Public Speaking',
    wantsB: 'Data Science',
  },
  {
    learnerA: 'Meera',
    teachesA: 'React, Node.js',
    wantsA: 'Video Editing',
    learnerB: 'Vikram',
    teachesB: 'Video Editing',
    wantsB: 'React',
  },
];

export default function SkillSwapBanner() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [health, setHealth] = useState({ state: 'checking', data: null, error: null });
  const [yourTeach, setYourTeach] = useState('Python, Java');
  const [yourLearn, setYourLearn] = useState('UI/UX Design');
  const [partnerTeach, setPartnerTeach] = useState('UI/UX Design, Figma');
  const [partnerLearn, setPartnerLearn] = useState('Python');

  const checkBackendHealth = async () => {
    setHealth({ state: 'checking', data: null, error: null });
    try {
      const payload = await fetchJsonWithTimeout('/api/health');
      setHealth({ state: 'connected', data: payload, error: null });
    } catch (err) {
      setHealth({ state: 'offline', data: null, error: err.message });
    }
  };

  useEffect(() => {
    checkBackendHealth();
  }, []);

  const currentScenario = EXCHANGE_SCENARIOS[scenarioIdx];
  const clientProtocol =
    typeof window !== 'undefined' ? window.location.protocol.replace(':', '').toUpperCase() : 'HTTP';

  const previewResult = calculateExchangePreview(
    {
      teachingSkills: parseSkillCsv(yourTeach),
      learningInterests: parseSkillCsv(yourLearn),
    },
    {
      teachingSkills: parseSkillCsv(partnerTeach),
      learningInterests: parseSkillCsv(partnerLearn),
    }
  );

  return (
    <section className="banner-card" aria-label="Dynamic SkillSwap Banner">
      <div className="banner-header">
        <div>
          <span className="pill">Day 1 — Web Basics, ES6+ &amp; Environment Setup</span>
          <h1 className="banner-title">Share What You Know. Learn What You Love.</h1>
          <p className="banner-subtitle">
            Connect with passionate learners, exchange valuable skills and grow together through
            collaborative peer-to-peer learning.
          </p>
        </div>

        <div className="status-box">
          <div className="status-row">
            <span>Client Protocol</span>
            <strong>{clientProtocol}</strong>
          </div>
          <div className="status-row">
            <span>Express API</span>
            {health.state === 'connected' && (
              <span className="status-ok">Connected ({health.data.protocol})</span>
            )}
            {health.state === 'checking' && <span className="status-warn">Checking...</span>}
            {health.state === 'offline' && (
              <span className="status-err">Offline ({health.error})</span>
            )}
          </div>
          <div className="status-row">
            <span>Environment</span>
            <strong>{health.data?.environment || import.meta.env.MODE}</strong>
          </div>
          <div style={{ marginTop: '0.6rem' }}>
            <button type="button" className="btn btn-secondary" onClick={checkBackendHealth}>
              Refresh API Status
            </button>
          </div>
        </div>
      </div>

      <div className="exchange-strip">
        <div>
          <strong>Live Exchange Example:</strong> {currentScenario.learnerA} teaches{' '}
          <em>{currentScenario.teachesA}</em> &amp; wants <em>{currentScenario.wantsA}</em>{' '}
          &harr; {currentScenario.learnerB} teaches <em>{currentScenario.teachesB}</em> &amp; wants{' '}
          <em>{currentScenario.wantsB}</em>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setScenarioIdx((prev) => (prev + 1) % EXCHANGE_SCENARIOS.length)}
        >
          Next Exchange Pair
        </button>
      </div>

      <div className="grid-two" style={{ marginTop: '1.25rem' }}>
        <div className="card">
          <h2>ES6+ Interactive Match Utility Preview</h2>
          <div className="field">
            <label htmlFor="yourTeach">Your Teaching Skills (comma-separated)</label>
            <input
              id="yourTeach"
              value={yourTeach}
              onChange={(e) => setYourTeach(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="yourLearn">Skills You Want to Learn</label>
            <input
              id="yourLearn"
              value={yourLearn}
              onChange={(e) => setYourLearn(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="partnerTeach">Partner Teaching Skills</label>
            <input
              id="partnerTeach"
              value={partnerTeach}
              onChange={(e) => setPartnerTeach(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="partnerLearn">Partner Learning Interests</label>
            <input
              id="partnerLearn"
              value={partnerLearn}
              onChange={(e) => setPartnerLearn(e.target.value)}
            />
          </div>
        </div>

        <div className="card">
          <h2>Computed Compatibility Result</h2>
          <p style={{ marginBottom: '0.75rem' }}>
            Match Score: <strong>{previewResult.score}%</strong> (
            {previewResult.isMutual ? 'Mutual Match' : 'One-way / No Mutual Match'})
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)' }}>
            You can learn:{' '}
            <strong>
              {previewResult.aLearns.length ? previewResult.aLearns.join(', ') : 'None yet'}
            </strong>
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)', marginTop: '0.35rem' }}>
            Partner can learn:{' '}
            <strong>
              {previewResult.bLearns.length ? previewResult.bLearns.join(', ') : 'None yet'}
            </strong>
          </p>
          <div className="tag-list">
            <span className="tag">ES6+ Arrow Functions</span>
            <span className="tag">Set Deduplication</span>
            <span className="tag">Promises &amp; async/await</span>
            <span className="tag">Vite + Express Proxy</span>
          </div>
        </div>
      </div>
    </section>
  );
}
