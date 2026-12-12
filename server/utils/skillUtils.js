/**
 * SkillSwap ES6+ JavaScript Skill Utilities (Day 1)
 * Covers arrow functions, destructuring, spread/rest, Promises, async/await,
 * Sets, Maps, and pure array transformations.
 */

export const SKILL_CATEGORIES = Object.freeze([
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
]);

export const PROFICIENCY_LEVELS = Object.freeze([
  'Beginner',
  'Intermediate',
  'Advanced',
  'Expert',
]);

/**
 * Normalize a skill name for consistent comparison and matching.
 */
export const normalizeSkillName = (name = '') =>
  String(name).trim().replace(/\s+/g, ' ').toLowerCase();

/**
 * Format a skill label in clean title-like spacing without altering acronyms.
 */
export const formatSkillLabel = (name = '') =>
  String(name).trim().replace(/\s+/g, ' ');

/**
 * Validate whether a category belongs to the canonical 14 SkillSwap categories.
 */
export const isValidCategory = (category) => SKILL_CATEGORIES.includes(category);

/**
 * Compute mutual skill compatibility between two learner/teacher profiles.
 * Demonstrates ES6+ Set lookups, destructuring, and deterministic scoring.
 */
export const computeMutualCompatibility = (userA, userB) => {
  const {
    name: nameA = 'Member A',
    teachingSkills: teachA = [],
    learningInterests: learnA = [],
  } = userA || {};

  const {
    name: nameB = 'Member B',
    teachingSkills: teachB = [],
    learningInterests: learnB = [],
  } = userB || {};

  const teachASet = new Set(teachA.map(normalizeSkillName));
  const teachBSet = new Set(teachB.map(normalizeSkillName));

  // Skills A can learn from B, and B can learn from A
  const aLearnsFromB = learnA.filter((skill) => teachBSet.has(normalizeSkillName(skill)));
  const bLearnsFromA = learnB.filter((skill) => teachASet.has(normalizeSkillName(skill)));

  const isMutualMatch = aLearnsFromB.length > 0 && bLearnsFromA.length > 0;
  const totalRequested = Math.max(learnA.length + learnB.length, 1);
  const matchedCount = aLearnsFromB.length + bLearnsFromA.length;

  // Deterministic score bounded [0, 100], giving a bonus when exchange is mutual
  const baseScore = Math.round((matchedCount / totalRequested) * 75);
  const mutualBonus = isMutualMatch ? 25 : 0;
  const matchScore = Math.min(100, baseScore + mutualBonus);

  return {
    participants: [nameA, nameB],
    isMutualMatch,
    matchScore,
    aLearnsFromB: aLearnsFromB.map(formatSkillLabel),
    bLearnsFromA: bLearnsFromA.map(formatSkillLabel),
    summary: isMutualMatch
      ? `${nameA} can learn ${aLearnsFromB.join(', ')} from ${nameB}, while ${nameB} can learn ${bLearnsFromA.join(', ')} from ${nameA}.`
      : 'Partial or one-way skill overlap detected.',
  };
};

/**
 * Group an array of skill objects by category using ES6 Map.
 */
export const groupSkillsByCategory = (skills = []) => {
  const categoryMap = new Map();

  for (const skill of skills) {
    const category = isValidCategory(skill?.category) ? skill.category : 'Other';
    const existing = categoryMap.get(category) || [];
    categoryMap.set(category, [...existing, skill]);
  }

  return Object.fromEntries(categoryMap.entries());
};

/**
 * Asynchronous Promise-based skill check helper (demonstrates Promises & async/await).
 */
export const evaluateMatchAsync = (userA, userB) =>
  new Promise((resolve, reject) => {
    if (!userA || !userB) {
      reject(new Error('Both user profiles are required for skill matching.'));
      return;
    }
    const result = computeMutualCompatibility(userA, userB);
    resolve(result);
  });
