import { Router } from 'express';
import bookings from './bookings';
import payments from './payments';

const router = Router();
router.use('/bookings', bookings);
router.use('/payments', payments);

export default router;
