import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from '../src/config/database.js'
import User from '../src/models/User.js'

if (
  !process.env.ADMIN_EMAIL ||
  !process.env.ADMIN_PASSWORD ||
  process.env.ADMIN_PASSWORD.length < 8
) {
  console.error(
    'Set ADMIN_EMAIL and ADMIN_PASSWORD (minimum 8 characters) in backend/.env'
  )
  process.exit(1)
}

await connectDB()

const email = process.env.ADMIN_EMAIL.toLowerCase()

const existingAdmin = await User.findOne({ email })

if (existingAdmin) {
  console.log(`Admin already exists: ${email}`)
} else {
  await User.create({
    name: process.env.ADMIN_NAME || 'Print Service Admin',
    email,
    password: process.env.ADMIN_PASSWORD,
    role: 'admin',
  })

  console.log(`Admin created: ${email}`)
}

await mongoose.disconnect()