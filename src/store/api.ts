/**
 * API Client - HTTP client for backend server communication.
 * Handles all REST API calls to the Express server.
 */
import { HandHistory } from '../engine/types';
import { Difficulty } from '../engine/types';

const API_BASE = 'http://localhost:3001/api';

export const api = {
  /**
   * Fetches the leaderboard for a given difficulty.
   * @param difficulty - Game difficulty ('easy' | 'medium' | 'hard')
   * @returns Array of leaderboard entries
   */
  async getLeaderboard(difficulty: Difficulty) {
    const res = await fetch(`${API_BASE}/leaderboard/${difficulty}`);
    if (!res.ok) throw new Error('Failed to fetch leaderboard');
    return res.json();
  },

  /**
   * Submits a new score to the leaderboard.
   * @param name - Player name
   * @param score - Final score
   * @param difficulty - Game difficulty
   * @returns The created leaderboard entry
   */
  async submitScore(name: string, score: number, difficulty: Difficulty) {
    const res = await fetch(`${API_BASE}/leaderboard`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, score, difficulty }),
    });
    if (!res.ok) throw new Error('Failed to submit score');
    return res.json();
  },

  /**
   * Fetches the game history.
   * @returns Array of past game entries
   */
  async getHistory() {
    const res = await fetch(`${API_BASE}/history`);
    if (!res.ok) throw new Error('Failed to fetch history');
    return res.json();
  },

  /**
   * Submits a completed game's history for storage.
   * @param hands - Array of hand histories (without result)
   * @param finalScore - The player's final score
   * @returns The created history entry
   */
  async submitGameHistory(hands: Omit<HandHistory, 'result'>[], finalScore: number) {
    const res = await fetch(`${API_BASE}/history`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hands, finalScore }),
    });
    if (!res.ok) throw new Error('Failed to submit game history');
    return res.json();
  },

  /**
   * Fetches training data for the predictor ML model.
   * @returns Array of currentTotal/nextTotal pairs
   */
  async getPredictionData() {
    const res = await fetch(`${API_BASE}/prediction-data`);
    if (!res.ok) throw new Error('Failed to fetch prediction data');
    return res.json();
  },
};