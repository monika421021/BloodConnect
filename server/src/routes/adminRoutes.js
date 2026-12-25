import { Router } from 'express';
import {
  listDonors,
  listRequests,
  listUsers,
  updateDonor,
  updateRequestStatus,
} from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.use(protect, authorize('admin'));
router.get('/users', listUsers);
router.get('/donors', listDonors);
router.put('/donors/:id', updateDonor);
router.get('/requests', listRequests);
router.patch('/requests/:id/status', updateRequestStatus);

export default router;
