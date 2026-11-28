import { Router } from 'express';
import {
  assignTechnician,
  createCategory,
  createService,
  deleteCategory,
  deleteService,
  getAdminServices,
  getAllBookings,
  getDailyStats,
  getUsers,
  toggleUserStatus,
  updateCategory,
  updateService,
} from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.use(protect, authorize('admin'));

router.get('/bookings', getAllBookings);
router.patch('/bookings/:id/assign', assignTechnician);
router.get('/stats', getDailyStats);

router.post('/categories', createCategory);
router.patch('/categories/:id', updateCategory);
router.delete('/categories/:id', deleteCategory);

router.get('/services', getAdminServices);
router.post('/services', createService);
router.patch('/services/:id', updateService);
router.delete('/services/:id', deleteService);

router.get('/users', getUsers);
router.patch('/users/:id/status', toggleUserStatus);

export default router;
