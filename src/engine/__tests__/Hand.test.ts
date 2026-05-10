import { describe, it, expect } from 'vitest';
import { createTileInstance } from '../Tile';
import { determineWinner } from '../Hand';

function numTile(value: number) {
  return createTileInstance('number', value as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9);
}

function dragonTile(subtype: 'red' | 'green' | 'white' = 'red') {
  return createTileInstance('dragon', subtype);
}

function windTile(subtype: 'east' | 'south' | 'west' | 'north' = 'east') {
  return createTileInstance('wind', subtype);
}

describe('determineWinner', () => {
  describe('higher bet', () => {
    it('wins when next hand total > current hand total', () => {
      const current = [numTile(2), numTile(3), numTile(1)]; // total 6
      const next = [numTile(4), numTile(3), numTile(2)];     // total 9
      expect(determineWinner(current, next, 'higher')).toBe('win');
    });

    it('wins when next hand total is exactly 1 higher', () => {
      const current = [numTile(5), numTile(1), numTile(1)]; // total 7
      const next = [numTile(4), numTile(2), numTile(2)];     // total 8
      expect(determineWinner(current, next, 'higher')).toBe('win');
    });

    it('loses when next hand total < current hand total', () => {
      const current = [numTile(8), numTile(1), numTile(1)]; // total 10
      const next = [numTile(3), numTile(3), numTile(2)];     // total 8
      expect(determineWinner(current, next, 'higher')).toBe('loss');
    });

    it('loses when next hand total equals current (tie goes to loss)', () => {
      const current = [numTile(5), numTile(2), numTile(3)]; // total 10
      const next = [numTile(4), numTile(4), numTile(2)];     // total 10
      expect(determineWinner(current, next, 'higher')).toBe('loss');
    });
  });

  describe('lower bet', () => {
    it('wins when next hand total < current hand total', () => {
      const current = [numTile(8), numTile(1), numTile(1)]; // total 10
      const next = [numTile(2), numTile(2), numTile(1)];     // total 5
      expect(determineWinner(current, next, 'lower')).toBe('win');
    });

    it('wins when next hand total is exactly 1 lower', () => {
      const current = [numTile(5), numTile(3), numTile(2)]; // total 10
      const next = [numTile(4), numTile(3), numTile(2)];     // total 9
      expect(determineWinner(current, next, 'lower')).toBe('win');
    });

    it('loses when next hand total > current hand total', () => {
      const current = [numTile(3), numTile(2), numTile(1)]; // total 6
      const next = [numTile(7), numTile(2), numTile(1)];   // total 10
      expect(determineWinner(current, next, 'lower')).toBe('loss');
    });

    it('loses when next hand total equals current (tie goes to loss)', () => {
      const current = [numTile(4), numTile(4), numTile(2)]; // total 10
      const next = [numTile(5), numTile(2), numTile(3)];   // total 10
      expect(determineWinner(current, next, 'lower')).toBe('loss');
    });
  });

  describe('with dragon/wind tiles', () => {
    it('handles hand with mixed tile types', () => {
      const current = [numTile(3), dragonTile('red'), windTile('east')]; // 3 + 5 + 5 = 13
      const next = [numTile(4), numTile(4), numTile(4)];                   // 12
      // current(13) > next(12), so higher bet loses, lower bet wins
      expect(determineWinner(current, next, 'higher')).toBe('loss');
      expect(determineWinner(current, next, 'lower')).toBe('win');
    });

    it('uses currentValue (dynamic) not baseValue', () => {
      const current = [dragonTile('green'), dragonTile('green'), dragonTile('green')]; // starts at 15
      const next = [numTile(9), numTile(3), numTile(2)]; // 14

      // current(15) > next(14), so higher loses, lower wins
      expect(determineWinner(current, next, 'higher')).toBe('loss');
      expect(determineWinner(current, next, 'lower')).toBe('win');
    });
  });
});