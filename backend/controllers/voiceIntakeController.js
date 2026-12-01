import { extractVoiceIntake } from '../services/voiceExtractionService.js';

export function createVoiceIntakeController({ llmCaller } = {}) {
  return async function voiceIntakeController(req, res, next) {
    try {
      const { transcript, language } = req.validatedVoiceBody;
      const result = await extractVoiceIntake({
        transcript,
        language,
        ...(llmCaller ? { llmCaller } : {}),
      });
      return res.json(result);
    } catch (err) {
      return next(err);
    }
  };
}
