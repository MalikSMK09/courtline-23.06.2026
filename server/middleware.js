import rateLimit from 'express-rate-limit';

export function requireAdmin(req, res, next) {
  const apiKey = process.env.ADMIN_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'Admin API not configured' });
  }

  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token || token !== apiKey) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
}

/**
 * Rate limit for public write endpoints.
 * Default: 3 requests per 15 minutes per IP.
 */
export const writeRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
});
