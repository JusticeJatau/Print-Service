const errorHandler = (err, req, res, next) => {
  console.error('API error:', err);
  let status = err.statusCode || err.status || 500;
  let message = err.message || 'Server error';
  if (err.name === 'CastError') { status = 404; message = 'Resource not found'; }
  if (err.code === 11000) { status = 409; message = 'A record with this value already exists'; }
  if (err.name === 'ValidationError') { status = 400; message = Object.values(err.errors).map(item => item.message).join(', '); }
  if (err.name === 'MulterError' && err.code === 'LIMIT_FILE_SIZE') { status = 413; message = 'File exceeds the 50MB limit'; }\n  if (err.message?.includes('Only PDF files')) { status = 415; message = err.message; }
  res.status(status).json({ success: false, message: status >= 500 && process.env.NODE_ENV === 'production' ? 'An unexpected server error occurred.' : message });
};
export default errorHandler;
