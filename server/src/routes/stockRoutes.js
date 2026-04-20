import { Router } from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { getStock, postStock, putStock, removeStock } from '../controllers/stockController.js';

const router = Router();

router.get('/', asyncHandler(getStock));
router.post('/', asyncHandler(postStock));
router.put('/:id', asyncHandler(putStock));
router.delete('/:id', asyncHandler(removeStock));

export default router;
