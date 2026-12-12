import express from 'express';
import { createOrder, getOrder, trackOrder } from '../controllers/orderController.js';

const router = express.Router();
router.post('/', createOrder);
router.post('/track', trackOrder);
router.get('/:id', getOrder);

export default router;
