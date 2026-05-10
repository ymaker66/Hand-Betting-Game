/**
 * Type definitions for the game engine.
 * Shared by all engine modules and referenced by the store and components.
 */

export type TileType = 'number' | 'dragon' | 'wind';

export type DragonSubtype = 'red' | 'green' | 'white';
export type WindSubtype = 'east' | 'south' | 'west' | 'north';
export type NumberSubtype = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface Tile {
  id: string;
  type: TileType;
  subtype: DragonSubtype | WindSubtype | NumberSubtype;
  baseValue: number;
  currentValue: number;
}

export interface TileInstance extends Tile {
  instanceId: string;
}

export type GamePhase = 'idle' | 'betting' | 'reveal' | 'gameOver';

export interface HandHistory {
  hand: TileInstance[];
  total: number;
  bet: 'higher' | 'lower' | null;
  result: 'win' | 'loss' | null;
}

export interface GameState {
  phase: GamePhase;
  score: number;
  currentHand: TileInstance[];
  nextHand: TileInstance[] | null;
  drawPile: TileInstance[];
  discardPile: TileInstance[];
  history: HandHistory[];
  emptyPileCount: number;
  gameOverReason: string | null;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  date: string;
  difficulty?: Difficulty;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface PredictionResult {
  higherProbability: number;
  lowerProbability: number;
  recommendedBet: 'higher' | 'lower';
  confidence: 'low' | 'medium' | 'high';
}

export interface TrainingData {
  currentTotal: number;
  nextTotal: number;
}