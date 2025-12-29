import { Router } from 'express';
import { sendOtpRider, verifyOtpRider } from '../controllers/otpController';
import { jwtAuth } from '../middleware/auth';
import { acceptAssignment, postLocation } from '../controllers/riderController';

const router = Router();

router.post('/send-otp', sendOtpRider);
router.post('/verify-otp', verifyOtpRider);

// driver accepts assignment (HTTP fallback)
router.post('/assign', jwtAuth, acceptAssignment);

// driver posts location pings
router.post('/location', jwtAuth, postLocation);

export default router;
