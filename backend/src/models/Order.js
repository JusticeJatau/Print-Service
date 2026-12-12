import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true, index: true },
  customerInfo: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
  },
  totalAmount: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['pending', 'printing', 'ready', 'completed', 'cancelled'], default: 'pending' },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  paymentReference: { type: String, default: '' },
  trackingCode: { type: String, select: false },
  pickupLocation: { type: String, default: 'Campus Café' },
}, { timestamps: true });

const Order = mongoose.models.Order || mongoose.model('Order', OrderSchema);
export default Order;
