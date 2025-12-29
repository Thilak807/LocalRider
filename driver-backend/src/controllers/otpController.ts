import { Request, Response } from 'express';
import Driver from '../models/Driver';
import User from '../models/User';
import { otpService } from '../services/otpService';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

export async function sendOtpRider(req: Request, res: Response) {
  const { phoneNumber } = req.body;
  if (!phoneNumber) return res.status(400).json({ success: false, message: 'phoneNumber is required' });

  // ensure driver record exists
  let driver = await Driver.findOne({ phone: phoneNumber });
  if (!driver) {
    driver = await Driver.create({ phone: phoneNumber });
  }

  const otp = otpService.sendOtp(phoneNumber);
  return res.json({ success: true, message: 'OTP sent', devOtp: otp });
}

export async function verifyOtpRider(req: Request, res: Response) {
  const { phoneNumber, otp } = req.body;
  if (!phoneNumber || !otp) return res.status(400).json({ success: false, message: 'phoneNumber and otp required' });

  const ok = otpService.verifyOtp(phoneNumber, otp);
  if (!ok) return res.status(400).json({ success: false, message: 'invalid otp' });

  const driver = await Driver.findOneAndUpdate({ phone: phoneNumber }, { isVerified: true }, { new: true });
  const access = jwt.sign({ sub: driver?.id, role: 'driver' }, JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m' });
  const refresh = jwt.sign({ sub: driver?.id, role: 'driver' }, JWT_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRES || '30d' });

  return res.json({ success: true, access, refresh });
}

export async function sendOtpUser(req: Request, res: Response) {
  const { phoneNumber } = req.body;
  if (!phoneNumber) return res.status(400).json({ success: false, message: 'phoneNumber is required' });

  let user = await User.findOne({ phone: phoneNumber });
  if (!user) user = await User.create({ phone: phoneNumber });

  const otp = otpService.sendOtp(phoneNumber);
  return res.json({ success: true, message: 'OTP sent', devOtp: otp });
}

export async function verifyOtpUser(req: Request, res: Response) {
  const { phoneNumber, otp, firstName, lastName } = req.body;
  if (!phoneNumber || !otp) return res.status(400).json({ success: false, message: 'phoneNumber and otp required' });

  const ok = otpService.verifyOtp(phoneNumber, otp);
  if (!ok) return res.status(400).json({ success: false, message: 'invalid otp' });

  const user = await User.findOneAndUpdate({ phone: phoneNumber }, { isVerified: true, firstName, lastName }, { new: true, upsert: true });
  const access = jwt.sign({ sub: user?.id, role: 'user' }, JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m' });
  const refresh = jwt.sign({ sub: user?.id, role: 'user' }, JWT_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRES || '30d' });

  return res.json({ success: true, token: access, refreshToken: refresh, user, isNewUser: false });
}
