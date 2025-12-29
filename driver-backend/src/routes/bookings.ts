import { Router } from 'express';
import { createRide, getRide } from '../controllers/rideController';

const router = Router();
router.post('/book', createRide);
router.get('/details/:id', getRide);

export default router;
