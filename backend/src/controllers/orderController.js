import crypto from 'crypto';
import Order from '../models/Order.js';
import OrderItem from '../models/OrderItem.js';
import File from '../models/File.js';
import Handout from '../models/Handout.js';
import Pricing from '../models/Pricing.js';
import { calculatePrintPrice } from '../utils/calculatePrice.js';
import generateOrderId from '../utils/generateOrderId.js';
import asyncHandler from '../middleware/asyncHandler.js';

const createOrder = asyncHandler(async (req, res) => {
  const { customerInfo, items } = req.body;
  if (!customerInfo?.name?.trim() || !customerInfo?.phone?.trim() || !customerInfo?.email?.trim()) {
    return res.status(400).json({ success: false, message: 'Name, phone and email are required.' });
  }
  if (!Array.isArray(items) || !items.length || items.length > 20) {
    return res.status(400).json({ success: false, message: 'Add between 1 and 20 print jobs.' });
  }
  const pricing = await Pricing.findOne() || await Pricing.create({});
  const prepared = [];
  const fileIds = [];
  for (const item of items) {
    const copies = Number(item.copies);
    if (!Number.isInteger(copies) || copies < 1 || copies > 100) {
      return res.status(400).json({ success: false, message: 'Copies must be between 1 and 100.' });
    }
    if (item.handoutId) {
      const handout = await Handout.findOne({ _id: item.handoutId, isActive: true });
      if (!handout) return res.status(400).json({ success: false, message: 'A selected handout is unavailable.' });\n      if (!handout.fileRecordId) return res.status(409).json({ success: false, message: 'This handout needs to be re-uploaded by the administrator before it can be ordered.' });
      const totalPrice = Math.round(handout.price * copies);
      prepared.push({ fileName: handout.title, fileUrl: '', fileId: handout.fileId, fileRecordId: handout.fileRecordId, pages: handout.pageCount, copies, printType: 'blackAndWhite', isDoubleSided: true, pricePerCopy: handout.price, totalPrice });
      continue;
    }
    const file = await File.findOne({ _id: item.fileId, isDeleted: false, purpose: 'print', expiresAt: { $gt: new Date() } });
    if (!file) return res.status(400).json({ success: false, message: 'A print file is missing or expired. Upload it again.' });
    const printType = item.printType === 'color' ? 'color' : 'blackAndWhite';
    const totalPrice = calculatePrintPrice(file.pageCount, copies, printType, Boolean(item.isDoubleSided), pricing);
    prepared.push({ fileName: file.originalName, fileUrl: '', fileId: file._id.toString(), fileRecordId: file._id, pages: file.pageCount, copies, printType, isDoubleSided: Boolean(item.isDoubleSided), pricePerCopy: totalPrice / copies, totalPrice });
    fileIds.push(file._id);
  }
  const totalAmount = prepared.reduce((sum, item) => sum + item.totalPrice, 0);
  const order = await Order.create({
    orderId: generateOrderId(), customerInfo: { name: customerInfo.name.trim(), phone: customerInfo.phone.trim(), email: customerInfo.email.trim().toLowerCase() },
    totalAmount, status: 'pending', paymentStatus: 'pending',
    trackingCode: String(crypto.randomInt(0, 1000000)).padStart(6, '0'),
  });
  try {
    await OrderItem.insertMany(prepared.map(item => ({ ...item, orderId: order._id })));
    if (fileIds.length) await File.updateMany({ _id: { $in: fileIds } }, { $set: { orderId: order._id } });
  } catch (error) {
    await Order.findByIdAndDelete(order._id);
    throw error;
  }
  res.status(201).json({ success: true, data: { orderId: order.orderId, totalAmount: order.totalAmount } });
});

const getOrder = asyncHandler(async (req, res) => res.status(400).json({ success: false, message: 'Use the private order tracking form.' }));
const trackOrder = asyncHandler(async (req, res) => {
  const { orderId, code } = req.body;
  if (!orderId || !/^\d{6}$/.test(String(code || ''))) return res.status(400).json({ success: false, message: 'Enter a valid order ID and six-digit code.' });
  const order = await Order.findOne({ orderId: String(orderId).trim(), paymentStatus: 'paid', trackingCode: String(code) }).lean();
  if (!order) return res.status(404).json({ success: false, message: 'Order not found. Check your order ID and private code.' });
  const items = await OrderItem.find({ orderId: order._id }).select('-fileUrl -fileId -fileRecordId').lean();
  delete order.trackingCode;
  res.json({ success: true, data: { ...order, items } });
});
export { createOrder, getOrder, trackOrder };
