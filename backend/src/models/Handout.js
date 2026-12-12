import mongoose from 'mongoose';

const HandoutSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  course: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  pageCount: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
  fileUrl: { type: String, default: '' },
  fileId: { type: String, required: true },
  fileRecordId: { type: mongoose.Schema.Types.ObjectId, ref: 'File', required: true },
  fileName: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  downloads: { type: Number, default: 0 },
}, { timestamps: true });

const Handout = mongoose.models.Handout || mongoose.model('Handout', HandoutSchema);
export default Handout;
