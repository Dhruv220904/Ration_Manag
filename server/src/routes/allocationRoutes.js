import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  getAllocationByBeneficiary,
  getAllocations,
  postAllocation,
  postBulkAllocations
} from '../controllers/allocationController.js';

const router = Router();

router.get('/', asyncHandler(getAllocations));
router.get('/beneficiary/:beneficiaryId', asyncHandler(getAllocationByBeneficiary));
router.post('/', asyncHandler(postAllocation));
router.post('/bulk', asyncHandler(postBulkAllocations));

export default router;
