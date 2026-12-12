import assert from 'node:assert/strict';
import {
  SKILL_CATEGORIES,
  normalizeSkillName,
  isValidCategory,
  computeMutualCompatibility,
  groupSkillsByCategory,
  evaluateMatchAsync,
} from './skillUtils.js';

const runDay1UtilityChecks = async () => {
  assert.equal(SKILL_CATEGORIES.length, 14, 'Expected 14 canonical skill categories');
  assert.equal(normalizeSkillName('  UI/UX   Design  '), 'ui/ux design');
  assert.equal(isValidCategory('Programming'), true);
  assert.equal(isValidCategory('UnknownCategory'), false);

  const srinidhi = {
    name: 'Srinidhi',
    teachingSkills: ['Python', 'Java'],
    learningInterests: ['UI/UX Design'],
  };
  const arun = {
    name: 'Arun',
    teachingSkills: ['UI/UX Design'],
    learningInterests: ['Python'],
  };

  const syncMatch = computeMutualCompatibility(srinidhi, arun);
  assert.equal(syncMatch.isMutualMatch, true);
  assert.equal(syncMatch.matchScore, 100);
  assert.deepEqual(syncMatch.aLearnsFromB, ['UI/UX Design']);
  assert.deepEqual(syncMatch.bLearnsFromA, ['Python']);

  const asyncMatch = await evaluateMatchAsync(srinidhi, arun);
  assert.deepEqual(asyncMatch, syncMatch);

  const grouped = groupSkillsByCategory([
    { name: 'Python', category: 'Programming' },
    { name: 'Figma', category: 'UI/UX Design' },
    { name: 'React', category: 'Web Development' },
    { name: 'Custom', category: 'NonExistent' },
  ]);
  assert.equal(grouped['Programming'].length, 1);
  assert.equal(grouped['Other'].length, 1);

  console.log('All Day 1 ES6+ skillUtils assertions passed.');
};

runDay1UtilityChecks().catch((err) => {
  console.error('Day 1 utility verification failed:', err);
  process.exit(1);
});
