import cors from 'cors';
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173').split(',').map(value => value.trim());
const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS'));
  },
  credentials: true,
  optionsSuccessStatus: 204,
};
export default cors(corsOptions);
