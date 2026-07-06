import dotenv from 'dotenv'
import express from 'express'
import path from 'path'
import cors from 'cors'
import connectDB from './src/config/database.js'

import handoutRoutes from './src/routes/handoutRoutes.js'
import pricingRoutes from './src/routes/pricingRoutes.js'
import orderRoutes from './src/routes/orderRoutes.js'
import adminRoutes from './src/routes/adminRoutes.js'
import authRoutes from './src/routes/authRoutes.js'

import { swaggerDocs } from './src/config/swagger.js'

dotenv.config()
connectDB()

const app = express()
app.use(express.json())
app.use(cors())
const router = express.Router()

//gives acces to video in the upload folder
app.use("/uploads", express.static("uploads"));
// app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use('/api/handouts', handoutRoutes)
app.use('/api/pricing', pricingRoutes);
app.use('/api/orders', orderRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/auth', authRoutes);

swaggerDocs(app);

const port = process.env.PORT || 5000
app.listen(port, () => {
  console.log(`Print-service backend listening on port ${port}`)
})