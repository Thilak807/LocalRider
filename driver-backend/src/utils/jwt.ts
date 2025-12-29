import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

export function signAccess(payload: object, expiresIn?: string) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: expiresIn || process.env.JWT_ACCESS_EXPIRES || '15m' });
}

export function signRefresh(payload: object, expiresIn?: string) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: expiresIn || process.env.JWT_REFRESH_EXPIRES || '30d' });
}
