import * as paymentService from '../services/paymentService.js';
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
const getTransactionStatus = asyncHandler(async (req, res) => {
  const result = await paymentService.getTransactionStatus(req.params.reference);
  if (!result.success) return res.status(404).json(result);
  res.json({ success: true, data: result });
});
const listTransactions = asyncHandler(async (req, res) => {
  const result = await paymentService.listTransactions(req.query.orderId);
  res.json({ success: true, data: result.data });
});
export { initPayment, verifyPaymentStatus, getTransactionStatus, listTransactions };
