import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import asyncHandler from '../middleware/asyncHandler.js';

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  console.log("Credentials: ", req.body)

  if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required.' });\n  const user = await User.findOne({ email: String(email).toLowerCase().trim() });
  
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({
      status: 401,
      success: false,
      message: 'Invalid email or password',
    });
    // res.status(401);
    // throw new Error('Invalid email or password');
  }

  // Update last login
  user.lastLogin = Date.now();
  await user.save();

  res.json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    },
  });
});

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;\n  if (!name?.trim() || !email || typeof password !== 'string' || password.length < 8) return res.status(400).json({ success: false, message: 'Name, valid email and a password of at least 8 characters are required.' });

  const normalizedEmail = String(email).toLowerCase().trim();\n  const userExists = await User.findOne({ email: normalizedEmail });
  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  const hashedpassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedpassword,
    phone,
    role: 'student',
  });

  res.status(201).json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    },
  });
});

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.json({ success: true, data: user });
});

export { login, register, getMe };