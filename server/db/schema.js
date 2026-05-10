import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const db = new Database(dirname(__dirname) + '/database.sqlite');

/**
 * Initializes database tables for leaderboard and game history.
 * Creates tables if they don't exist already.
 */
export function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS leaderboard (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      score INTEGER NOT NULL,
      difficulty TEXT NOT NULL,
      date TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS game_history (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL,
      hands TEXT NOT NULL,
      final_score INTEGER NOT NULL
    );
  `);
}