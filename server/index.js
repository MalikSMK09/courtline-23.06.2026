import express from 'express';
import cors from 'cors';
import db, { updateVenueStatsTx } from './db.js';
import { requireAdmin, writeRateLimiter } from './middleware.js';
import { validateVenueStats, validateComment } from './validators.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '16kb' }));

function formatVenueStats(stats) {
  return {
    rating: stats.rating,
    review_count: stats.review_count,
    review_total: stats.review_total,
    cleanliness_rating: stats.cleanliness_rating,
    court_condition_rating: stats.court_condition_rating,
    communication_rating: stats.communication_rating,
    updated_at: stats.updated_at,
  };
}

function getVenueStats(_req, res) {
  try {
    const stats = db.prepare('SELECT * FROM venue_stats WHERE id = 1').get();
    if (!stats) return res.status(404).json({ error: 'Venue stats not found' });
    res.json(formatVenueStats(stats));
  } catch {
    res.status(500).json({ error: 'Failed to fetch venue stats' });
  }
}

function putVenueStats(req, res) {
  const validation = validateVenueStats(req.body);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.errors.join('; ') });
  }

  try {
    const current = db.prepare('SELECT * FROM venue_stats WHERE id = 1').get();
    const merged = {
      ...validation.data,
      cleanliness_rating:
        req.body.cleanliness_rating !== undefined
          ? validation.data.cleanliness_rating
          : current?.cleanliness_rating ?? null,
      court_condition_rating:
        req.body.court_condition_rating !== undefined
          ? validation.data.court_condition_rating
          : current?.court_condition_rating ?? null,
      communication_rating:
        req.body.communication_rating !== undefined
          ? validation.data.communication_rating
          : current?.communication_rating ?? null,
    };

    const stats = updateVenueStatsTx(merged, 'admin', 'manual_put');
    res.json(formatVenueStats(stats));
  } catch {
    res.status(500).json({ error: 'Failed to update venue stats' });
  }
}

function getReviews(_req, res) {
  try {
    const reviews = db
      .prepare(`
        SELECT id, source, name, message, court, rating, review_date, created_at, updated_at
        FROM reviews
        WHERE is_published = 1
        ORDER BY review_date DESC, created_at DESC
      `)
      .all();
    res.json(reviews);
  } catch {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
}

function getComments(_req, res) {
  try {
    const comments = db
      .prepare(`
        SELECT id, name, message, created_at
        FROM comments
        WHERE status = 'approved'
        ORDER BY created_at DESC
      `)
      .all();
    res.json(comments);
  } catch {
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
}

function postComment(req, res) {
  const validation = validateComment(req.body);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.errors.join('; ') });
  }

  try {
    const result = db
      .prepare(`INSERT INTO comments (name, message, status) VALUES (?, ?, 'pending')`)
      .run(validation.data.name, validation.data.message);
    const comment = db.prepare('SELECT id, name, message, status, created_at FROM comments WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(comment);
  } catch {
    res.status(500).json({ error: 'Failed to create comment' });
  }
}

function postFeedback(req, res) {
  const { name, email, subject, message } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: 'Name is required' });
  if (!message || !message.trim()) return res.status(400).json({ error: 'Message is required' });
  if (message.trim().length > 2000) {
    return res.status(400).json({ error: 'Message must be at most 2000 characters' });
  }

  try {
    const result = db
      .prepare('INSERT INTO feedback (name, email, subject, message) VALUES (?, ?, ?, ?)')
      .run(name.trim(), (email || '').trim(), (subject || '').trim(), message.trim());
    const fb = db.prepare('SELECT * FROM feedback WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(fb);
  } catch {
    res.status(500).json({ error: 'Failed to create feedback' });
  }
}

// Public read endpoints
app.get('/api/venue_stats', getVenueStats);
app.get('/api/venue-stats', getVenueStats);
app.get('/api/reviews', getReviews);
app.get('/api/comments', getComments);

// Admin write endpoints — require Authorization: Bearer <ADMIN_API_KEY>
app.put('/api/venue_stats', requireAdmin, putVenueStats);
app.put('/api/venue-stats', requireAdmin, putVenueStats);

// Public write endpoints — rate limited (3 req / 15 min per IP)
app.post('/api/comments', writeRateLimiter, postComment);
app.post('/api/feedback', writeRateLimiter, postFeedback);
app.post('/api/contact', writeRateLimiter, postFeedback);

// Internal read — no public exposure in production (restrict via Nginx if needed)
app.get('/api/feedback', (_req, res) => {
  try {
    const feedback = db.prepare('SELECT * FROM feedback ORDER BY created_at DESC').all();
    res.json(feedback);
  } catch {
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

app.listen(PORT, () => {
  console.log(`Courtline API running on http://localhost:${PORT}`);
});
