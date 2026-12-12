import File from '../models/File.js';
import parsePDFPages from '../services/pdfParser.js';
import { uploadFile, downloadFile } from '../services/backblazeService.js';
import asyncHandler from '../middleware/asyncHandler.js';

const uploadPrintFile = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'Choose a PDF file to upload.' });
  if (req.file.mimetype !== 'application/pdf' || !req.file.originalname.toLowerCase().endsWith('.pdf')) {
    return res.status(415).json({ success: false, message: 'Only PDF documents are supported.' });
  }
  const pageCount = await parsePDFPages(req.file.buffer);
  const stored = await uploadFile(req.file.buffer, req.file.originalname, 'prints');
  const file = await File.create({
    originalName: req.file.originalname, fileName: stored.fileName, fileId: stored.fileId,
    fileUrl: '', storageProvider: 'backblaze', fileSize: req.file.size,
    mimeType: req.file.mimetype, pageCount, folder: 'prints', purpose: 'print',
  });
  res.status(201).json({
    success: true,
    data: { id: file._id, fileId: file._id, fileName: file.originalName, pages: file.pageCount, pageCount: file.pageCount, fileSize: file.fileSize },
  });
});

const downloadPrintFile = asyncHandler(async (req, res) => {\n  const file = await File.findById(req.params.id);\n  if (!file || file.isDeleted) return res.status(404).json({ success: false, message: 'File not found.' });\n  const buffer = await downloadFile(file.fileId);\n  res.setHeader('Content-Type', 'application/pdf');\n  res.setHeader('Content-Disposition', 'attachment');\n  res.send(Buffer.from(buffer));\n});\n\nconst getFileInfo = asyncHandler(async (req, res) => {
  const file = await File.findById(req.params.id).select('-fileUrl');
  if (!file || file.isDeleted) return res.status(404).json({ success: false, message: 'File not found.' });
  res.json({ success: true, data: file });
});
export { uploadPrintFile, getFileInfo, downloadPrintFile };
