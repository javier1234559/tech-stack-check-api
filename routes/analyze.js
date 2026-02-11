import { Router } from 'express';
import * as analyzeController from '../controllers/analyzeController.js';

const router = Router();
router.get('/analyze', analyzeController.analyze);
export default router;
