import express from 'express';
import { getPricing, calculatePrice, updatePricing } from '../controllers/pricingController.js';
// import { protect, adminAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getPricing);
router.post('/calculate', calculatePrice);
// router.put('/', protect, adminAuth, updatePricing);
router.put('/', updatePricing);

export default router;