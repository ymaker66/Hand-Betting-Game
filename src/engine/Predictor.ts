/**
 * Predictor - ML-based prediction for hint system.
 * Uses simple linear regression trained on historical game data
 * to suggest likely bet outcomes.
 */
import { TileInstance, TrainingData, PredictionResult, Difficulty } from './types';

const EASY_CORRECT_RATE = 0.8;
const MEDIUM_CORRECT_RATE = 0.55;
const HARD_CORRECT_RATE = 0.35;

const MIN_DET = 1e-10;

/**
 * Prediction engine that learns from historical game data.
 * Uses linear regression to predict next hand totals based on current hand.
 */
export class Predictor {
  private observations: TrainingData[] = [];
  private weights = { w0: 0, w1: 1, w2: 0 };
  private historyTrend: number = 0;

  /**
   * Trains the predictor on historical game data.
   * @param data - Array of currentTotal/nextTotal pairs from past games
   */
  train(data: TrainingData[]): void {
    this.observations = [...data];
    this.fitModel();
  }

  /**
   * Adds a new observation from the current game session.
   * Updates the model in real-time as bets are placed.
   * 
   * @param currentTotal - Sum of current hand values
   * @param nextTotal - Sum of next hand values
   */
  addObservation(currentTotal: number, nextTotal: number): void {
    this.observations.push({ currentTotal, nextTotal });
    if (this.observations.length > 1) {
      this.historyTrend = nextTotal - currentTotal;
    }
    this.fitModel();
  }

  /**
   * Predicts the likely outcome for the next hand.
   * 
   * @param currentHand - The current hand of tiles (can be null for early game)
   * @returns PredictionResult with probabilities and recommended bet
   */
  predict(currentHand: TileInstance[] | null | undefined): PredictionResult {
    if (!currentHand || currentHand.length === 0) {
      return this.randomPrediction();
    }

    const currentTotal = currentHand.reduce((sum, tile) => sum + tile.currentValue, 0);

    if (this.observations.length < 3) {
      return this.randomPrediction();
    }

    const predictedNext = this.weights.w0 + this.weights.w1 * currentTotal + this.weights.w2 * this.historyTrend;
    const diff = predictedNext - currentTotal;
    const absDiff = Math.abs(diff);

    const higherProbability = Math.min(1, Math.max(0, 0.5 + (diff / 20)));
    const lowerProbability = 1 - higherProbability;

    const recommendedBet: 'higher' | 'lower' = diff >= 0 ? 'higher' : 'lower';

    let confidence: 'low' | 'medium' | 'high';
    if (absDiff < 2) {
      confidence = 'low';
    } else if (absDiff < 4) {
      confidence = 'medium';
    } else {
      confidence = 'high';
    }

    return { higherProbability, lowerProbability, recommendedBet, confidence };
  }

  /**
   * Applies difficulty modifiers to the prediction.
   * Higher difficulty makes the hint less reliable.
   * 
   * @param result - The raw prediction to modify
   * @param difficulty - The game difficulty level
   * @returns Adjusted prediction with difficulty factored in
   */
  applyDifficulty(result: PredictionResult, difficulty: Difficulty): PredictionResult {
    const random = Math.random();
    let adjustedResult = { ...result };

    if (difficulty === 'easy') {
      if (random > EASY_CORRECT_RATE) {
        adjustedResult.recommendedBet = result.recommendedBet === 'higher' ? 'lower' : 'higher';
      }
    } else if (difficulty === 'medium') {
      if (random > MEDIUM_CORRECT_RATE) {
        adjustedResult.recommendedBet = result.recommendedBet === 'higher' ? 'lower' : 'higher';
      }
    } else if (difficulty === 'hard') {
      if (random > HARD_CORRECT_RATE) {
        adjustedResult.recommendedBet = result.recommendedBet === 'higher' ? 'lower' : 'higher';
      }
    }

    return adjustedResult;
  }

  /**
   * Fits a linear regression model to the observations.
   * Uses ordinary least squares to find optimal weights.
   */
  private fitModel(): void {
    const n = this.observations.length;
    if (n < 3) return;

    const x = this.observations.map(o => o.currentTotal);
    const y = this.observations.map(o => o.nextTotal);

    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumX2 = x.reduce((a, b) => a + b * b, 0);
    const sumXY = x.reduce((a, b, i) => a + b * y[i], 0);

    const denominator = n * sumX2 - sumX * sumX;

    if (Math.abs(denominator) < MIN_DET) {
      this.weights = { w0: sumY / n, w1: 1, w2: 0 };
      return;
    }

    this.weights.w1 = (n * sumXY - sumX * sumY) / denominator;
    this.weights.w0 = (sumY - this.weights.w1 * sumX) / n;
    this.weights.w2 = 0;
  }

  /**
   * Returns a random prediction when insufficient data is available.
   * Used early in the game before the model is trained.
   */
  private randomPrediction(): PredictionResult {
    const recommendedBet = Math.random() < 0.5 ? 'higher' : 'lower';
    return {
      higherProbability: 0.5,
      lowerProbability: 0.5,
      recommendedBet,
      confidence: 'low',
    };
  }
}

/**
 * Default predictor instance for the application.
 */
export const predictor = new Predictor();