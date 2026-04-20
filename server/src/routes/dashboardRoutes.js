import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { getStats } from '../controllers/dashboardController.js';

const router = Router();

router.get('/stats', asyncHandler(getStats));

export default router;
