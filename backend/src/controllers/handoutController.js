import Handout from '../models/Handout.js';
import File from '../models/File.js';
import asyncHandler from '../middleware/asyncHandler.js';

const getHandouts = asyncHandler(async (req, res) => {
  const { course, search } = req.query;
  const query = { isActive: true };
  if (course) query.course = course;
  if (search) query.$or = [{ title: { $regex: search, $options: 'i' } }, { course: { $regex: search, $options: 'i' } }];
  const handouts = await Handout.find(query).sort({ createdAt: -1 }).select('-fileUrl -fileId -fileRecordId');
  res.json({ success: true, data: handouts });
});
const getHandout = asyncHandler(async (req, res) => {
  const handout = await Handout.findOne({ _id: req.params.id, isActive: true }).select('-fileUrl -fileId -fileRecordId');
  if (!handout) return res.status(404).json({ success: false, message: 'Handout not found.' });
  res.json({ success: true, data: handout });
});
const createHandout = asyncHandler(async (req, res) => {
  const { title, course, description = '', price, fileId } = req.body;
  if (!title?.trim() || !course?.trim() || !fileId || !Number.isFinite(Number(price)) || Number(price) < 0) {
    return res.status(400).json({ success: false, message: 'Title, course, uploaded PDF and a valid price are required.' });
  }
  const file = await File.findOne({ _id: fileId, folder: 'prints', isDeleted: false });
  if (!file) return res.status(400).json({ success: false, message: 'Uploaded PDF could not be found.' });
  const handout = await Handout.create({
    title: title.trim(), course: course.trim(), description, pageCount: file.pageCount, price: Number(price),
    fileUrl: '', fileId: file.fileId, fileRecordId: file._id, fileName: file.fileName,
  });
  file.folder = 'handouts'; file.purpose = 'handout'; file.expiresAt = null; await file.save();
  res.status(201).json({ success: true, data: handout });
});
const updateHandout = asyncHandler(async (req, res) => {
  const handout = await Handout.findById(req.params.id);
  if (!handout) return res.status(404).json({ success: false, message: 'Handout not found.' });
  for (const field of ['title', 'course', 'description', 'price', 'isActive']) {
    if (req.body[field] !== undefined) handout[field] = req.body[field];
  }
  await handout.save();
  res.json({ success: true, data: handout });
});
const deleteHandout = asyncHandler(async (req, res) => {
  const handout = await Handout.findById(req.params.id);
  if (!handout) return res.status(404).json({ success: false, message: 'Handout not found.' });
  await handout.deleteOne();
  res.json({ success: true, message: 'Handout deleted.' });
});
export { getHandouts, getHandout, createHandout, updateHandout, deleteHandout };
