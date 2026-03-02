import { Router } from 'express';
import { analyticsOverview } from '../controllers/admin-controller.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.get('/analytics', protect, authorize('admin'), analyticsOverview);

export default router;
