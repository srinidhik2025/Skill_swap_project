/**
 * Dynamic SkillSwap CLI Startup Banner (Day 1)
 * Demonstrates ES6+ template literals, arrow functions, and environment inspection.
 */
export const createStartupBanner = ({
  appName,
  appVersion,
  nodeEnv,
  port,
  protocol,
  curriculumDay = 1,
}) => {
  const timestamp = new Date().toISOString();
  const baseUrl = `http://localhost:${port}`;

  return [
    '',
    '============================================================',
    `  ${appName} v${appVersion} — Peer-to-Peer Skill Exchange Ecosystem`,
    '============================================================',
    `  Environment    : ${nodeEnv}`,
    `  Protocol Mode  : ${protocol}`,
    `  Server URL     : ${baseUrl}`,
    `  Health Check   : ${baseUrl}/api/health`,
    `  Node Runtime   : ${process.version}`,
    `  Curriculum Day : Day ${curriculumDay} (Web Basics & ES6+ Foundation)`,
    `  Started At     : ${timestamp}`,
    '============================================================',
    '',
  ].join('\n');
};
