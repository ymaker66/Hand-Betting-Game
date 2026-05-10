import { Router } from 'express';
import { db } from '../db/schema.js';
import { generateId, isValidDifficulty, sanitizeName } from '../middleware/validation.js';

const router = Router();

/**
 * GET /api/leaderboard/:difficulty
 * Returns top 5 scores for a given difficulty level.
 */
router.get('/:difficulty', (req, res) => {
  try {
    const { difficulty } = req.params;
    if (!isValidDifficulty(difficulty)) {
      return res.status(400).json({ error: 'Invalid difficulty' });
    }
    const stmt = db.prepare(`
      SELECT name, MAX(score) as score, MAX(date) as date, difficulty FROM leaderboard
      WHERE difficulty = ?
      GROUP BY name
      ORDER BY score DESC LIMIT 5
    `);
    const rows = stmt.all(difficulty);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load leaderboard' });
  }
});

/**
 * POST /api/leaderboard
 * Submits a new score to the leaderboard.
 * Body: { name: string, score: number, difficulty: string }
 */
router.post('/', (req, res) => {
  try {
    const { name, score, difficulty } = req.body;
    if (!name || typeof score !== 'number' || score < 0) {
      return res.status(400).json({ error: 'Invalid name or score' });
    }
    if (!isValidDifficulty(difficulty)) {
      return res.status(400).json({ error: 'Invalid difficulty' });
    }
    const entryName = sanitizeName(name);
    const stmt = db.prepare('INSERT INTO leaderboard (id, name, score, difficulty, date) VALUES (?, ?, ?, ?, ?)');
    stmt.run(generateId(), entryName, score, difficulty, new Date().toISOString());
    res.status(201).json({ name: entryName, score, difficulty });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save score' });
  }
});

export default router;