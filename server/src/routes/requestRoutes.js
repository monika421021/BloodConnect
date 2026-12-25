import { Router } from 'express';
import { cancelRequest, createRequest, myRequests } from '../controllers/requestController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.post('/', protect, createRequest);
router.get('/mine', protect, myRequests);
router.patch('/:id/cancel', protect, cancelRequest);

export default router;
