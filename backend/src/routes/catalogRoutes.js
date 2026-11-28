import { Router } from 'express';
import { getCategories, getServiceById, getServices } from '../controllers/catalogController.js';

const router = Router();

router.get('/categories', getCategories);
router.get('/services', getServices);
router.get('/services/:id', getServiceById);

export default router;
