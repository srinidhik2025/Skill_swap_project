import SkillSwapBanner from './components/common/SkillSwapBanner.jsx';
import { SKILL_CATEGORIES } from './utils/skillUtils.js';

export default function App() {
  const appName = import.meta.env.VITE_APP_NAME || 'SkillSwap';

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">SS</div>
          <span>{appName}</span>
        </div>
        <span className="pill">SECE Internship — Day 1 Foundation</span>
      </header>

      <main>
        <SkillSwapBanner />

        <section className="card">
          <h2>Supported Skill Categories ({SKILL_CATEGORIES.length})</h2>
          <div className="tag-list">
            {SKILL_CATEGORIES.map((category) => (
              <span key={category} className="tag">
                {category}
              </span>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
