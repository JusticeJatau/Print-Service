import multer from 'multer';
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024, files: 1 },
  fileFilter(req, file, cb) {
    const valid = file.mimetype === 'application/pdf' && file.originalname.toLowerCase().endsWith('.pdf');
    cb(valid ? null : new Error('Only PDF files are accepted.'), valid);
  },
});
export default upload;
