import { Router } from 'express';

const router = Router();

// Placeholder endpoints for payments
router.get('/config', (_req, res) => res.json({ success: true, key: null }));
router.get('/history', (_req, res) => res.json({ payments: [] }));

export default router;
