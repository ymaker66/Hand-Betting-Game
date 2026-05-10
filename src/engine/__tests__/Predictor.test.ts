import { describe, it, expect } from 'vitest';
import { Predictor } from '../Predictor';
import { createTileInstance } from '../Tile';
import { Difficulty } from '../types';

function numTile(value: number) {
  return createTileInstance('number', value as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9);
}

function hand(values: number[]) {
  return values.map(v => numTile(v));
}

describe('Predictor', () => {
  describe('train', () => {
    it('does not crash with empty data', () => {
      const p = new Predictor();
      p.train([]);
      expect(p).toBeDefined();
    });

    it('does not crash with single data point', () => {
      const p = new Predictor();
      p.train([{ currentTotal: 10, nextTotal: 12 }]);
      expect(p).toBeDefined();
    });

    it('produces valid prediction after training', () => {
      const p = new Predictor();
      p.train([
        { currentTotal: 10, nextTotal: 12 },
        { currentTotal: 15, nextTotal: 18 },
        { currentTotal: 8, nextTotal: 10 },
      ]);
      const result = p.predict(hand([3, 4, 3]));
      expect(result.higherProbability).toBeDefined();
      expect(result.lowerProbability).toBeDefined();
      expect(['higher', 'lower']).toContain(result.recommendedBet);
      expect(result.confidence).toBeTruthy();
    });
  });

  describe('addObservation', () => {
    it('can add observations incrementally', () => {
      const p = new Predictor();
      p.addObservation(10, 12);
      p.addObservation(15, 14);
      p.addObservation(8, 9);
      const result = p.predict(hand([4, 3, 2]));
      expect(result.higherProbability).toBeGreaterThan(0);
      expect(result.higherProbability).toBeLessThan(1);
    });

    it('accumulates observations', () => {
      const p = new Predictor();
      for (let i = 1; i < 10; i++) {
        p.addObservation(i * 3, i * 3 + 2);
      }
      const result = p.predict(hand([5, 5, 5]));
      expect(result.confidence).toMatch(/^(medium|high)$/);
    });
  });

  describe('predict', () => {
    it('returns random prediction when not enough data', () => {
      const p = new Predictor();
      p.addObservation(10, 12);
      const result = p.predict(hand([5, 5, 5]));
      expect(result.confidence).toBe('low');
    });

    it('predict returns higher/lower probabilities that sum to ~1', () => {
      const p = new Predictor();
      for (let i = 0; i < 10; i++) {
        p.addObservation(5 + i, 7 + i);
      }
      const result = p.predict(hand([5, 5, 5]));
      const sum = result.higherProbability + result.lowerProbability;
      expect(sum).toBeCloseTo(1, 2);
    });

    it('handles empty hand gracefully', () => {
      const p = new Predictor();
      const result = p.predict([]);
      expect(result.higherProbability).toBeDefined();
    });
  });

  describe('applyDifficulty', () => {
    function testDifficulty(difficulty: Difficulty, correctRate: number) {
      const p = new Predictor();

      // Train on known pattern: higher current → higher next
      const trainingData = [];
      for (let i = 1; i <= 20; i++) {
        trainingData.push({ currentTotal: i * 3, nextTotal: i * 3 + 3 });
      }
      p.train(trainingData);

      // Test many times
      let correct = 0;
      const trials = 100;
      for (let i = 0; i < trials; i++) {
        const result = p.predict(hand([10, 10, 10]));
        const adjusted = p.applyDifficulty(result, difficulty);

        // Ground truth: with hand total 30, expect higher (trained pattern)
        const trueAnswer = 'higher';
        if (adjusted.recommendedBet === trueAnswer) {
          correct++;
        }
      }

      const observedRate = correct / trials;
      // Allow some variance (±15%)
      expect(observedRate).toBeGreaterThan(correctRate - 0.15);
      expect(observedRate).toBeLessThan(correctRate + 0.15);
    }

    it('easy mode gives ~80% correct predictions', () => {
      testDifficulty('easy', 0.8);
    });

    it('medium mode gives ~55% correct predictions', () => {
      testDifficulty('medium', 0.55);
    });

    it('hard mode gives ~35% correct predictions (65% misleading)', () => {
      testDifficulty('hard', 0.35);
    });
  });

  describe('integration: train then predict', () => {
    it('learns from game history', () => {
      const p = new Predictor();

      // Simulate game history where low → low, high → high
      const history = [
        { currentTotal: 5, nextTotal: 7 },
        { currentTotal: 12, nextTotal: 15 },
        { currentTotal: 8, nextTotal: 6 },
        { currentTotal: 18, nextTotal: 20 },
        { currentTotal: 6, nextTotal: 8 },
      ];
      p.train(history);

      // Predict for a mid-range hand
      const result = p.predict(hand([6, 7, 8])); // total 21
      expect(result.higherProbability).toBeDefined();
      expect(result.confidence).toMatch(/^(medium|high)$/);
    });

it('predict returns recommendedBet', () => {
      const p = new Predictor();
      p.train([
        { currentTotal: 5, nextTotal: 10 },
        { currentTotal: 10, nextTotal: 15 },
      ]);
      const result = p.predict(hand([3, 4, 5]));
      expect(result.recommendedBet).toBeTruthy();
    });
  });

  describe('integration: train then predict', () => {
    it('learns from game history', () => {
      const p = new Predictor();

      // Simulate game history where low → low, high → high
      const history = [
        { currentTotal: 5, nextTotal: 7 },
        { currentTotal: 12, nextTotal: 15 },
        { currentTotal: 8, nextTotal: 6 },
        { currentTotal: 18, nextTotal: 20 },
        { currentTotal: 6, nextTotal: 8 },
      ];
      p.train(history);

      // Predict for a mid-range hand
      const result = p.predict(hand([6, 7, 8])); // total 21
      expect(result.higherProbability).toBeDefined();
      expect(result.confidence).toBeTruthy();
    });
  });
});