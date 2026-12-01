import { Router } from 'express';
import { createVoiceIntakeController } from '../controllers/voiceIntakeController.js';
import { validateVoiceIntakeRequest } from '../middleware/validation.js';
import { voiceIntakeRateLimiter } from '../middleware/rateLimiter.js';

export function createVoiceIntakeRouter({ llmCaller } = {}) {
  const router = Router();
  const controller = createVoiceIntakeController({ llmCaller });
  router.post(
    '/voice-intake',
    voiceIntakeRateLimiter,
    validateVoiceIntakeRequest,
    controller
  );
  return router;
}
