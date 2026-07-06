import express from 'express';
import {
  getStats,
  getAllOrders,
  getOrderDetails,
  updateOrderStatus,
  getAllUsers,
} from '../controllers/adminController.js';
// import { protect, adminAuth } from '../middleware/auth.js';

const router = express.Router();

// router.use(protect, adminAuth);

router.get('/stats', getStats);
router.get('/orders', getAllOrders);
router.get('/orders/:id', getOrderDetails);
router.put('/orders/:id/status', updateOrderStatus);
router.get('/users', getAllUsers);

const adminRoutes = router

export default adminRoutes;