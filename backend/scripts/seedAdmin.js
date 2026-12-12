import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../src/config/database.js';
import User from '../src/models/User.js';

if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 8) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD (minimum 8 characters) in backend/.env');
  process.exit(1);
}

await connectDB();
const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
const existingAdmin = await User.findOne({ email });
if (existingAdmin) {
  existingAdmin.role = 'admin';
  existingAdmin.name = process.env.ADMIN_NAME || existingAdmin.name;
  if (!String(existingAdmin.password).startsWith('$2')) {
    existingAdmin.password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
  }
  await existingAdmin.save();
  console.log(`Admin account verified: ${email}`);
} else {
  const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
  await User.create({ name: process.env.ADMIN_NAME || 'Print Service Admin', email, password, role: 'admin' });
  console.log(`Admin created: ${email}`);
}
await mongoose.disconnect();
