import { describe, it, expect } from 'vitest';
import { createTileInstance, getHandTotal, updateTileValue } from '../Tile';

describe('createTileInstance', () => {
  it('number tile has face value', () => {
    const tile = createTileInstance('number', 5);
    expect(tile.baseValue).toBe(5);
    expect(tile.currentValue).toBe(5);
  });

  it('number tile of each value 1-9', () => {
    for (let i = 1; i <= 9; i++) {
      const tile = createTileInstance('number', i as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9);
      expect(tile.baseValue).toBe(i);
      expect(tile.currentValue).toBe(i);
    }
  });

  it('dragon tile has base value 5', () => {
    const tile = createTileInstance('dragon', 'red');
    expect(tile.baseValue).toBe(5);
    expect(tile.currentValue).toBe(5);
  });

  it('wind tile has base value 5', () => {
    const tile = createTileInstance('wind', 'east');
    expect(tile.baseValue).toBe(5);
    expect(tile.currentValue).toBe(5);
  });

  it('all tile types have unique instanceIds', () => {
    const t1 = createTileInstance('dragon', 'red');
    const t2 = createTileInstance('dragon', 'red');
    expect(t1.instanceId).not.toBe(t2.instanceId);
  });
});

describe('updateTileValue', () => {
  it('number tile NEVER changes on win', () => {
    const num = createTileInstance('number', 7);
    const won = updateTileValue(num, true);
    expect(won.currentValue).toBe(7);
  });

  it('number tile NEVER changes on loss', () => {
    const num = createTileInstance('number', 7);
    const lost = updateTileValue(num, false);
    expect(lost.currentValue).toBe(7);
  });

  it('number tile stays same across multiple wins/losses', () => {
    const num = createTileInstance('number', 3);
    let tile = num;
    for (let i = 0; i < 10; i++) {
      tile = updateTileValue(tile, i % 2 === 0);
    }
    expect(tile.currentValue).toBe(3);
  });

  it('dragon tile increases by 1 on win', () => {
    const dragon = createTileInstance('dragon', 'green');
    expect(updateTileValue(dragon, true).currentValue).toBe(6);
  });

  it('dragon tile decreases by 1 on loss', () => {
    const dragon = createTileInstance('dragon', 'green');
    expect(updateTileValue(dragon, false).currentValue).toBe(4);
  });

  it('wind tile increases by 1 on win', () => {
    const wind = createTileInstance('wind', 'north');
    expect(updateTileValue(wind, true).currentValue).toBe(6);
  });

  it('wind tile decreases by 1 on loss', () => {
    const wind = createTileInstance('wind', 'south');
    expect(updateTileValue(wind, false).currentValue).toBe(4);
  });

  it('dragon tile clamps at 10 on consecutive wins', () => {
    const dragon = createTileInstance('dragon', 'red');
    let tile = dragon;
    tile = updateTileValue(tile, true); // 6
    tile = updateTileValue(tile, true); // 7
    tile = updateTileValue(tile, true); // 8
    tile = updateTileValue(tile, true); // 9
    tile = updateTileValue(tile, true); // 10 (max)
    expect(tile.currentValue).toBe(10);
    tile = updateTileValue(tile, true); // stays 10
    expect(tile.currentValue).toBe(10);
  });

  it('dragon tile clamps at 0 on consecutive losses', () => {
    const dragon = createTileInstance('dragon', 'white');
    let tile = dragon;
    tile = updateTileValue(tile, false); // 4
    tile = updateTileValue(tile, false); // 3
    tile = updateTileValue(tile, false); // 2
    tile = updateTileValue(tile, false); // 1
    tile = updateTileValue(tile, false); // 0 (min)
    expect(tile.currentValue).toBe(0);
    tile = updateTileValue(tile, false); // stays 0
    expect(tile.currentValue).toBe(0);
  });

  it('returns new object, does not mutate original', () => {
    const original = createTileInstance('dragon', 'red');
    const updated = updateTileValue(original, true);
    expect(original.currentValue).toBe(5);
    expect(updated.currentValue).toBe(6);
    expect(updated).not.toBe(original);
  });
});

describe('getHandTotal', () => {
  it('sums tile currentValues', () => {
    const hand = [
      createTileInstance('number', 3),
      createTileInstance('number', 5),
      createTileInstance('dragon', 'red'),
    ];
    expect(getHandTotal(hand)).toBe(3 + 5 + 5);
  });

  it('hand of all number tiles equals sum of face values', () => {
    const hand = [
      createTileInstance('number', 1),
      createTileInstance('number', 2),
      createTileInstance('number', 3),
    ];
    expect(getHandTotal(hand)).toBe(6);
  });

  it('hand of all dragon/wind tiles equals 15 (3 * 5)', () => {
    const hand = [
      createTileInstance('dragon', 'red'),
      createTileInstance('wind', 'east'),
      createTileInstance('dragon', 'green'),
    ];
    expect(getHandTotal(hand)).toBe(15);
  });

  it('empty hand returns 0', () => {
    expect(getHandTotal([])).toBe(0);
  });
});