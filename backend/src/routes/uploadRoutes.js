import express from 'express';
import upload from '../config/multer.js';
import { uploadPrintFile, getFileInfo, downloadPrintFile } from '../controllers/uploadController.js';
import { protect, adminAuth } from '../middleware/auth.js';

const router = express.Router();
router.post('/', upload.single('file'), uploadPrintFile);
router.get('/:id/download', protect, adminAuth, downloadPrintFile);\nrouter.get('/:id', protect, adminAuth, getFileInfo);
export default router;
