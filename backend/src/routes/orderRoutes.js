import express from 'express'
import {
  createOrder,
  getOrder,
  getOrders,
  getMyOrders,
  updateOrderStatus,
} from '../controllers/orderController.js';
// import { protect, adminAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/', createOrder);
router.get('/', getOrders)
router.get('/my-orders', getMyOrders);
router.get('/:id', getOrder);
// router.put('/:id/status', protect, adminAuth, updateOrderStatus);
router.put('/:id/status', updateOrderStatus);

export default router;