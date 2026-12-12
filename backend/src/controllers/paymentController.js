import crypto from 'crypto';\nimport * as paymentService from '../services/paymentService.js';
import asyncHandler from '../middleware/asyncHandler.js';

const initPayment = asyncHandler(async (req, res) => {
  const { orderId } = req.body;
  if (!orderId) return res.status(400).json({ success: false, message: 'Order ID is required.' });
  const result = await paymentService.initializePayment({ orderId });
  res.json({ success: true, data: result });
});
const verifyPaymentStatus = asyncHandler(async (req, res) => {
  const result = await paymentService.verifyPayment(req.params.reference);
  res.json({ success: true, data: result });
});
const handleWebhook = asyncHandler(async (req, res) => {
  const signature = req.headers['x-paystack-signature'];
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret || !signature || !req.rawBody) return res.status(401).json({ success: false, message: 'Invalid webhook signature.' });
  const expected = crypto.createHmac('sha512', secret).update(req.rawBody).digest('hex');
  const receivedBuffer = Buffer.from(String(signature));
  const expectedBuffer = Buffer.from(expected);
  if (receivedBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(receivedBuffer, expectedBuffer)) {
    return res.status(401).json({ success: false, message: 'Invalid webhook signature.' });
  }
  if (req.body?.event === 'charge.success' && req.body?.data?.reference) {
    await paymentService.verifyPayment(req.body.data.reference);
  }
  res.status(200).json({ received: true });
});

const getTransactionStatus = asyncHandler(async (req, res) => {
  const result = await paymentService.getTransactionStatus(req.params.reference);
  if (!result.success) return res.status(404).json(result);
  res.json({ success: true, data: result });
});
const listTransactions = asyncHandler(async (req, res) => {
  const result = await paymentService.listTransactions(req.query.orderId);
  res.json({ success: true, data: result.data });
});
export { initPayment, verifyPaymentStatus, handleWebhook, getTransactionStatus, listTransactions };
