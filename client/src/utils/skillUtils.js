/**
 * Client-side ES6+ Skill Utilities (Day 1)
 * Pure helper functions for formatting, parsing, and evaluating skill compatibility.
 */

export const SKILL_CATEGORIES = [
  'Programming',
  'Web Development',
  'Artificial Intelligence',
  'Data Science',
  'Machine Learning',
  'UI/UX Design',
  'Graphic Design',
  'Communication',
  'Languages',
  'Business',
  'Marketing',
  'Photography',
  'Video Editing',
  'Other',
];

export const parseSkillCsv = (input = '') =>
  input
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export const normalizeSkill = (skill = '') =>
  skill.trim().replace(/\s+/g, ' ').toLowerCase();

export const calculateExchangePreview = (userA, userB) => {
  const teachASet = new Set((userA.teachingSkills || []).map(normalizeSkill));
  const teachBSet = new Set((userB.teachingSkills || []).map(normalizeSkill));

  const aLearns = (userA.learningInterests || []).filter((s) =>
    teachBSet.has(normalizeSkill(s))
  );
  const bLearns = (userB.learningInterests || []).filter((s) =>
    teachASet.has(normalizeSkill(s))
  );

  const isMutual = aLearns.length > 0 && bLearns.length > 0;
  const denom = Math.max(
    (userA.learningInterests?.length || 0) + (userB.learningInterests?.length || 0),
    1
  );
  const score = Math.min(
    100,
    Math.round(((aLearns.length + bLearns.length) / denom) * 75) + (isMutual ? 25 : 0)
  );

  return { isMutual, score, aLearns, bLearns };
};

export const fetchJsonWithTimeout = (url, timeoutMs = 4000) =>
  new Promise((resolve, reject) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    fetch(url, { signal: controller.signal })
      .then(async (res) => {
        clearTimeout(timer);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then(resolve)
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
