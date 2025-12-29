import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

export function refreshToken(req: Request, res: Response) {
  const { refresh } = req.body;
  if (!refresh) return res.status(400).json({ success: false, message: 'refresh required' });

  try {
    const payload = jwt.verify(refresh, JWT_SECRET) as any;
    // For scaffold: issue new access token
    const access = jwt.sign({ sub: payload.sub, role: payload.role }, JWT_SECRET, { expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m' });
    res.json({ access, refresh });
  } catch (err) {
    return res.status(401).json({ success: false, message: 'invalid refresh' });
  }
}
