import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'sweet-delights-dev-secret';

export const signToken = (payload: { userId: string; isAdmin?: boolean }) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
};

export const verifyToken = (token?: string) => {
  if (!token) return null;
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; isAdmin?: boolean };
  } catch {
    return null;
  }
};
