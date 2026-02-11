import { Router } from 'express';
import * as domController from '../controllers/domController.js';

const router = Router();
router.get('/dom', domController.getDom);
export default router;
