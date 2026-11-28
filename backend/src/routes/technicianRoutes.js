import { Router } from 'express';
import { getAssignedVisits, updateVisitStatus } from '../controllers/technicianController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.use(protect, authorize('technician'));

router.get('/visits', getAssignedVisits);
router.patch('/visits/:id/status', updateVisitStatus);

export default router;
