import express from 'express';
import { initPayment, verifyPaymentStatus, handleWebhook, getTransactionStatus, listTransactions } from '../controllers/paymentController.js';
import { protect, adminAuth } from '../middleware/auth.js';

const router = express.Router();
router.post('/initialize', initPayment);
router.get('/verify/:reference', verifyPaymentStatus);\nrouter.post('/webhook', handleWebhook);
router.get('/transaction/:reference', protect, adminAuth, getTransactionStatus);
router.get('/transactions', protect, adminAuth, listTransactions);
export default router;
