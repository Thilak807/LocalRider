import { Router } from 'express';
import { sendOtpUser, verifyOtpUser } from '../controllers/otpController';

const router = Router();

router.post('/send-otp', sendOtpUser);
router.post('/verify-otp', verifyOtpUser);

export default router;
