import { Router } from 'express';
import * as deepAnalyzeController from '../controllers/deepAnalyzeController.js';

const router = Router();
router.post('/deep-analyze', deepAnalyzeController.deepAnalyze);
export default router;
