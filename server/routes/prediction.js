import { Router } from 'express';
import { db } from '../db/schema.js';

const router = Router();

/**
 * GET /api/prediction-data
 * Returns training data pairs extracted from historical games.
 * Used to train the Predictor ML model.
 */
router.get('/', (req, res) => {
  try {
    const stmt = db.prepare('SELECT hands, final_score FROM game_history ORDER BY final_score DESC LIMIT 250');
    const rows = stmt.all();
    const pairs = [];
    for (const row of rows) {
      const gameHands = JSON.parse(row.hands);
      let currentTotal = 0;
      for (const hand of gameHands) {
        if (Array.isArray(hand.tiles)) {
          for (const tile of hand.tiles) {
            currentTotal += tile.value || 0;
          }
        }
        pairs.push({
          currentTotal,
          nextTotal: currentTotal
        });
      }
    }
    res.json(pairs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load prediction data' });
  }
});

export default router;