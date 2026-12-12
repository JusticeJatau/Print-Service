import mongoose from 'mongoose';

const FileSchema = new mongoose.Schema({
  originalName: { type: String, required: true, trim: true },
  fileName: { type: String, required: true },
  fileId: { type: String, required: true },
  fileUrl: { type: String, default: '' },
  storageProvider: { type: String, enum: ['backblaze', 'local'], default: 'backblaze' },
  fileSize: { type: Number, required: true },
  mimeType: { type: String, required: true },
  pageCount: { type: Number, required: true, min: 1 },
  folder: { type: String, enum: ['prints', 'handouts'], default: 'prints' },
  purpose: { type: String, enum: ['print', 'handout'], default: 'print' },
  expiresAt: { type: Date, default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', default: null },
  isDeleted: { type: Boolean, default: false },
}, { timestamps: true });

const File = mongoose.models.File || mongoose.model('File', FileSchema);
export default File;
