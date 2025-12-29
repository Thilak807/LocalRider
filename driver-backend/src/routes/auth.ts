import { Router } from 'express';
import { refreshToken } from '../controllers/authController';

const router = Router();
router.post('/refresh', refreshToken);

export default router;
