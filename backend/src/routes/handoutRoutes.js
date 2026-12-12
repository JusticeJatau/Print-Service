import express from 'express';
import { getHandouts, getHandout, createHandout, updateHandout, deleteHandout } from '../controllers/handoutController.js';
import { protect, adminAuth } from '../middleware/auth.js';

const router = express.Router();
router.get('/', getHandouts);
router.get('/:id', getHandout);
router.post('/', protect, adminAuth, createHandout);
router.put('/:id', protect, adminAuth, updateHandout);
router.delete('/:id', protect, adminAuth, deleteHandout);
export default router;
