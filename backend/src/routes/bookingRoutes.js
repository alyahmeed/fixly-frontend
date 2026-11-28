import { Router } from 'express';
import {
  cancelBooking,
  createBooking,
  createReview,
  getBookingById,
  getMyBookings,
} from '../controllers/bookingController.js';
import { authorize, protect } from '../middleware/auth.js';

const router = Router();

router.post('/', protect, authorize('customer'), createBooking);
router.get('/my', protect, authorize('customer'), getMyBookings);
router.get('/:id', protect, getBookingById);
router.patch('/:id/cancel', protect, authorize('customer'), cancelBooking);
router.post('/:id/review', protect, authorize('customer'), createReview);

export default router;
