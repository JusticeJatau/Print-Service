import express from 'express';
import {
  getHandouts,
  getHandout,
  createHandout,
  updateHandout,
  deleteHandout,
} from '../controllers/handoutController.js';
// import upload from '../config/multer.js';
// import  { protect, adminAuth } from '../middleware/auth.js';

const router = express.Router();


router.get('/', getHandouts);
router.get('/:id', getHandout);
// router.post('/', protect, adminAuth, upload.single('file'), createHandout);
router.post('/', createHandout);
// router.put('/:id', protect, adminAuth, updateHandout);
router.put('/:id', updateHandout);
// router.delete('/:id', protect, adminAuth, deleteHandout);
router.delete('/:id', deleteHandout);

export default router;