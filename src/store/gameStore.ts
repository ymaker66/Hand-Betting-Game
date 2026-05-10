/**
 * Game Store - Zustand state management for the game.
 * Bridges the pure engine functions with React components.
 */
import { create } from 'zustand';
import { GameState, LeaderboardEntry, Difficulty, TrainingData } from '../engine/types';
import { createInitialState, initGameState, placeBet as enginePlaceBet } from '../engine/GameEngine';
import { Predictor } from '../engine/Predictor';
import { api } from './api';

interface GameStore extends GameState {
  difficulty: Difficulty;
  playerName: string;
  showHint: boolean;
  startGame: () => Promise<void>;
  placeBet: (bet: 'higher' | 'lower') => void;
  returnToLanding: () => void;
  setDifficulty: (d: Difficulty) => void;
  setPlayerName: (n: string) => void;
  toggleHint: () => void;
  getLeaderboard: () => Promise<LeaderboardEntry[]>;
}

const predictor = new Predictor();

export const useGameStore = create<GameStore>((set, get) => ({
  ...createInitialState(),
  difficulty: 'medium',
  playerName: '',
  showHint: false,

  /**
   * Starts a new game by initializing the game state
   * and training the predictor on historical data.
   */
  startGame: async () => {
    try {
      const data: TrainingData[] = await api.getPredictionData();
      predictor.train(data);
    } catch (e) {
      console.warn('Failed to fetch prediction data:', e);
    }
    set(initGameState());
  },

  /**
   * Places a bet and processes the result through the engine.
   * Updates predictor with new observation and submits game history on game over.
   */
  placeBet: (bet) => {
    const state = get();
    if (state.phase !== 'betting') return;
    const newState = enginePlaceBet(state, bet);

    const currentTotal = state.currentHand.reduce((sum, tile) => sum + tile.currentValue, 0);
    const nextTotal = state.nextHand ? state.nextHand.reduce((sum, tile) => sum + tile.currentValue, 0) : 0;
    predictor.addObservation(currentTotal, nextTotal);

    if (newState.phase === 'gameOver' && newState.score > 0) {
      api.submitGameHistory(newState.history, newState.score).catch(console.error);
    }
    set(newState);
  },

  /**
   * Resets game state to initial idle values.
   * Called when player exits or returns to landing page.
   */
  returnToLanding: () => set({
    phase: 'idle',
    score: 0,
    currentHand: [],
    nextHand: null,
    drawPile: [],
    discardPile: [],
    history: [],
    emptyPileCount: 0,
    gameOverReason: null,
  }),

  setDifficulty: (difficulty) => set({ difficulty }),
  setPlayerName: (playerName) => set({ playerName }),
  toggleHint: () => set((state) => ({ showHint: !state.showHint })),

  /**
   * Fetches the leaderboard for the current difficulty.
   * @returns Array of top 5 leaderboard entries
   */
  getLeaderboard: async () => {
    const difficulty = get().difficulty;
    try {
      const entries = await api.getLeaderboard(difficulty);
      if (entries.length === 0) {
        return [];
      }
      return entries.slice(0, 5);
    } catch (err) {
      return [];
    }
  },
}));