import axios from 'axios';
import crypto from 'crypto';
import Transaction from '../models/Transaction.js';
import Order from '../models/Order.js';

const paystack = axios.create({
  baseURL: 'https://api.paystack.co',
  timeout: 20000,
  headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json' },
});
const generateReference = () => `CP-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;

const initializePayment = async ({ orderId }) => {
  if (!process.env.PAYSTACK_SECRET_KEY) throw new Error('Payment provider is not configured.');
  const order = await Order.findOne({ orderId, paymentStatus: 'pending' }).select('+trackingCode');
  if (!order) throw new Error('Pending order not found.');
  const reference = generateReference();
  const amount = Math.round(order.totalAmount * 100);
  const response = await paystack.post('/transaction/initialize', {
    email: order.customerInfo.email, amount, currency: 'NGN', reference,
    callback_url: process.env.PAYSTACK_CALLBACK_URL || `${process.env.FRONTEND_URL}/payment/callback`,
    metadata: { orderId: order.orderId, customerName: order.customerInfo.name, customerPhone: order.customerInfo.phone },
  });
  if (!response.data?.status) throw new Error(response.data?.message || 'Could not initialize payment.');
  await Transaction.create({ orderId: order._id, amount: order.totalAmount, reference, status: 'pending', metadata: { orderId: order.orderId } });
  order.paymentReference = reference;
  await order.save();
  return { success: true, authorization_url: response.data.data.authorization_url, reference };
};

const verifyPayment = async (reference) => {
  const transaction = await Transaction.findOne({ reference });
  if (!transaction) throw new Error('Payment reference not found.');
  if (transaction.status === 'success') {
    const order = await Order.findById(transaction.orderId).select('+trackingCode');
    return { success: true, status: 'success', amount: transaction.amount, reference, orderId: order.orderId, trackingCode: order.trackingCode, paidAt: transaction.paidAt };
  }
  const response = await paystack.get(`/transaction/verify/${encodeURIComponent(reference)}`);
  const payment = response.data?.data;
  if (!response.data?.status || payment?.status !== 'success') throw new Error('Payment has not been confirmed by Paystack.');
  if (payment.reference !== reference || payment.currency !== 'NGN' || Number(payment.amount) !== Math.round(transaction.amount * 100)) {
    throw new Error('The verified payment amount does not match this order.');
  }
  const order = await Order.findById(transaction.orderId).select('+trackingCode');
  if (!order || order.paymentReference !== reference) throw new Error('Payment does not match an active order.');
  transaction.status = 'success';
  transaction.paidAt = payment.paid_at ? new Date(payment.paid_at) : new Date();
  await transaction.save();
  order.paymentStatus = 'paid';
  await order.save();
  return { success: true, status: 'success', amount: transaction.amount, reference, orderId: order.orderId, trackingCode: order.trackingCode, paidAt: transaction.paidAt };
};

const getTransactionStatus = async (reference) => {
  const transaction = await Transaction.findOne({ reference }).lean();
  return transaction ? { success: true, ...transaction } : { success: false, message: 'Transaction not found' };
};
const listTransactions = async (orderId) => {
  const query = {};
  if (orderId) {
    const order = await Order.findOne({ orderId });
    if (!order) return { success: true, data: [] };
    query.orderId = order._id;
  }
  return { success: true, data: await Transaction.find(query).sort({ createdAt: -1 }).lean() };
};

export { generateReference, initializePayment, verifyPayment, getTransactionStatus, listTransactions };
