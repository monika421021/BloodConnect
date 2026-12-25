import { Router } from 'express';
import {
  createDonor,
  getMyDonor,
  matchingRequests,
  requestDonorContact,
  respondToRequest,
  searchDonors,
  updateMyDonor,
} from '../controllers/donorController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/search', searchDonors);
router.post('/', protect, createDonor);
router.get('/me', protect, getMyDonor);
router.put('/me', protect, updateMyDonor);
router.get('/requests/matching', protect, matchingRequests);
router.patch('/requests/:id/accept', protect, respondToRequest);
router.post('/:id/contact', protect, requestDonorContact);

export default router;
