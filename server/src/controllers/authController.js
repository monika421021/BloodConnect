import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { Donor } from '../models/Donor.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendError, sendSuccess } from '../utils/apiResponse.js';
import { hasKeys, validateLogin, validateRegister } from '../utils/validate.js';

function signToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

async function withDonorFlag(user) {
  const donor = await Donor.findOne({ user: user._id }).select('_id');
  return { ...user.toSafeJSON(), isDonor: Boolean(donor) };
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body || {};
  const errors = validateRegister({ name, email, password, phone });
  if (hasKeys(errors)) {
    return sendError(res, { status: 400, message: 'Please fix the highlighted fields.', errors });
  }

  const existing = await User.findOne({ email: String(email).toLowerCase() });
  if (existing) {
    return sendError(res, {
      status: 409,
      message: 'An account with this email already exists.',
      errors: { email: 'An account with this email already exists.' },
    });
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({
    name: name.trim(),
    email: String(email).toLowerCase().trim(),
    password: hashed,
    phone: String(phone).trim(),
    role: 'user',
  });

  const token = signToken(user._id);
  return sendSuccess(res, {
    status: 201,
    message: 'Account created successfully.',
    data: { token, user: await withDonorFlag(user) },
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  const errors = validateLogin({ email, password });
  if (hasKeys(errors)) {
    return sendError(res, { status: 400, message: 'Please fix the highlighted fields.', errors });
  }

  const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
  if (!user) {
    return sendError(res, { status: 401, message: 'Invalid email or password.' });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return sendError(res, { status: 401, message: 'Invalid email or password.' });
  }

  const token = signToken(user._id);
  return sendSuccess(res, {
    message: 'Logged in successfully.',
    data: { token, user: await withDonorFlag(user) },
  });
});

export const me = asyncHandler(async (req, res) => {
  return sendSuccess(res, {
    message: 'Current user loaded.',
    data: { user: await withDonorFlag(req.user) },
  });
});
