import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  getBeneficiaries,
  getBeneficiary,
  postBeneficiary,
  putBeneficiary,
  removeBeneficiary
} from '../controllers/beneficiaryController.js';

const router = Router();

router.get('/', asyncHandler(getBeneficiaries));
router.get('/:id', asyncHandler(getBeneficiary));
router.post('/', asyncHandler(postBeneficiary));
router.put('/:id', asyncHandler(putBeneficiary));
router.delete('/:id', asyncHandler(removeBeneficiary));

export default router;
