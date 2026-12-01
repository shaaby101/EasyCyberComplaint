import { assessIncident } from '../services/assessmentEngine.js';

export function assessIncidentController(req, res, next) {
  try {
    const result = assessIncident(req.validatedBody);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}
