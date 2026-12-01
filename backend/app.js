import express from 'express';
import helmet from 'helmet';
import { createCorsMiddleware } from './middleware/corsConfig.js';
import { apiRateLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import healthRoutes from './routes/healthRoutes.js';
import incidentRoutes from './routes/incidentRoutes.js';
import assessRoutes from './routes/assessRoutes.js';
import { createVoiceIntakeRouter } from './routes/voiceIntakeRoutes.js';
import languageRoutes from './routes/languageRoutes.js';

export function createApp({ llmCaller } = {}) {
  const app = express();

  // Security headers
  app.use(helmet());

  // Restricted CORS for frontend origin
  app.use(createCorsMiddleware());

  // Safe JSON body limit
  app.use(express.json({ limit: '32kb' }));

  // Global API rate limit
  app.use('/api', apiRateLimiter);

  // Routes
  app.use('/api', healthRoutes);
  app.use('/api', incidentRoutes);
  app.use('/api', assessRoutes);
  app.use('/api', createVoiceIntakeRouter({ llmCaller }));
  app.use('/api', languageRoutes);

  // 404 & safe error handler
  app.use('/api', notFoundHandler);
  app.use(errorHandler);

  return app;
}
