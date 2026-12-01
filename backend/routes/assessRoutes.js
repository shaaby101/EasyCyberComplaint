import { Router } from 'express';
import { assessIncidentController } from '../controllers/assessController.js';
import { validateAssessRequest } from '../middleware/validation.js';

const router = Router();
router.post('/assess', validateAssessRequest, assessIncidentController);

export default router;
