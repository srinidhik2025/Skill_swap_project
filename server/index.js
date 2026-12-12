import app from './app.js';
import { env, getEnvSummary } from './config/env.js';
import { createStartupBanner } from './utils/banner.js';

const startServer = () => {
  const server = app.listen(env.port, () => {
    const summary = getEnvSummary();
    console.log(
      createStartupBanner({
        ...summary,
        curriculumDay: 1,
      })
    );
  });

  server.on('error', (error) => {
    console.error('Failed to start SkillSwap server:', error.message);
    process.exit(1);
  });
};

startServer();
