import { Router } from 'express';
import { db } from '../db/schema.js';
import { generateId } from '../middleware/validation.js';

const router = Router();

/**
 * GET /api/history
 * Returns the last 50 game history entries.
 */
router.get('/', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM game_history ORDER BY date DESC LIMIT 50');
    res.json(stmt.all());
  } catch (err) {
    res.status(500).json({ error: 'Failed to load history' });
  }
});

/**
 * POST /api/history
 * Stores a completed game's history.
 * Body: { hands: array, finalScore: number }
 */
router.post('/', (req, res) => {
  try {
    const { hands, finalScore } = req.body;
    if (!hands || !Array.isArray(hands) || typeof finalScore !== 'number') {
      return res.status(400).json({ error: 'Invalid hands or finalScore' });
    }
    const entry = {
      id: generateId(),
      date: new Date().toISOString(),
      hands,
      finalScore
    };
    const stmt = db.prepare('INSERT INTO game_history (id, date, hands, final_score) VALUES (?, ?, ?, ?)');
    stmt.run(entry.id, entry.date, JSON.stringify(hands), entry.finalScore);
    res.status(201).json(entry);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save history' });
  }
});

export default router;