import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { getDistributions, postDistribution } from '../controllers/distributionController.js';

const router = Router();

router.get('/', asyncHandler(getDistributions));
router.post('/', asyncHandler(postDistribution));

export default router;
