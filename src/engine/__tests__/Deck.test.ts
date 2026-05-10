import { describe, it, expect } from 'vitest';
import { createDeck, shuffleDeck, drawTiles } from '../Deck';

describe('createDeck', () => {
  it('creates expected tile counts', () => {
    const deck = createDeck();
    const numbers = deck.filter(t => t.type === 'number');
    const dragons = deck.filter(t => t.type === 'dragon');
    const winds = deck.filter(t => t.type === 'wind');

    expect(numbers.length).toBe(36);  // 9 values × 4 copies
    expect(dragons.length).toBe(12);  // 3 types × 4 copies
    expect(winds.length).toBe(16);   // 4 types × 4 copies
    expect(deck.length).toBe(64);     // 36 + 12 + 16
  });

  it('all number tiles have correct subtypes', () => {
    const deck = createDeck();
    const numbers = deck.filter(t => t.type === 'number');
    const values = numbers.map(t => t.subtype as number);
    for (let i = 1; i <= 9; i++) {
      const count = values.filter(v => v === i).length;
      expect(count).toBe(4);
    }
  });

  it('all dragon tiles have correct subtypes', () => {
    const deck = createDeck();
    const dragons = deck.filter(t => t.type === 'dragon');
    const subtypes = dragons.map(t => t.subtype);
    expect(subtypes.filter(s => s === 'red').length).toBe(4);
    expect(subtypes.filter(s => s === 'green').length).toBe(4);
    expect(subtypes.filter(s => s === 'white').length).toBe(4);
  });

  it('all wind tiles have correct subtypes', () => {
    const deck = createDeck();
    const winds = deck.filter(t => t.type === 'wind');
    const subtypes = winds.map(t => t.subtype);
    expect(subtypes.filter(s => s === 'east').length).toBe(4);
    expect(subtypes.filter(s => s === 'south').length).toBe(4);
    expect(subtypes.filter(s => s === 'west').length).toBe(4);
    expect(subtypes.filter(s => s === 'north').length).toBe(4);
  });

  it('each tile has unique instanceId', () => {
    const deck = createDeck();
    const ids = deck.map(t => t.instanceId);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(deck.length);
  });

  it('number tiles have baseValue matching subtype', () => {
    const deck = createDeck();
    const numbers = deck.filter(t => t.type === 'number');
    numbers.forEach(tile => {
      expect(tile.baseValue).toBe(tile.subtype);
    });
  });

  it('dragon and wind tiles have baseValue of 5', () => {
    const deck = createDeck();
    const dragons = deck.filter(t => t.type === 'dragon');
    const winds = deck.filter(t => t.type === 'wind');
    dragons.forEach(t => expect(t.baseValue).toBe(5));
    winds.forEach(t => expect(t.baseValue).toBe(5));
  });
});

describe('shuffleDeck', () => {
  it('returns deck of same length', () => {
    const deck = createDeck();
    const shuffled = shuffleDeck(deck);
    expect(shuffled.length).toBe(deck.length);
  });

  it('contains same tiles as original', () => {
    const deck = createDeck();
    const shuffled = shuffleDeck(deck);
    const originalIds = deck.map(t => t.instanceId).sort();
    const shuffledIds = shuffled.map(t => t.instanceId).sort();
    expect(shuffledIds).toEqual(originalIds);
  });

  it('does not mutate original deck', () => {
    const deck = createDeck();
    const deckCopy = [...deck];
    shuffleDeck(deck);
    deck.forEach((tile, i) => {
      expect(tile.instanceId).toBe(deckCopy[i].instanceId);
    });
  });

  it('produces different order (not always sorted)', () => {
    const deck = createDeck();
    let differentCount = 0;
    for (let trial = 0; trial < 10; trial++) {
      const shuffled = shuffleDeck(deck);
      if (shuffled[0].instanceId !== deck[0].instanceId) {
        differentCount++;
      }
    }
    expect(differentCount).toBeGreaterThan(0);
  });
});

describe('drawTiles', () => {
  it('draws exact count requested', () => {
    const deck = createDeck();
    const { drawn, remaining } = drawTiles(deck, 3);
    expect(drawn.length).toBe(3);
    expect(remaining.length).toBe(61);
  });

  it('drawn tiles are from top of deck', () => {
    const deck = createDeck();
    const { drawn } = drawTiles(deck, 3);
    expect(drawn[0].instanceId).toBe(deck[0].instanceId);
    expect(drawn[1].instanceId).toBe(deck[1].instanceId);
    expect(drawn[2].instanceId).toBe(deck[2].instanceId);
  });

  it('remaining contains the rest', () => {
    const deck = createDeck();
    const { remaining } = drawTiles(deck, 3);
    expect(remaining.length).toBe(deck.length - 3);
    expect(remaining[0].instanceId).toBe(deck[3].instanceId);
  });

it('handles drawing entire deck', () => {
    const deck = createDeck();
    const { remaining } = drawTiles(deck, deck.length);
    expect(remaining.length).toBe(0);
  });

  it('handles drawing zero tiles', () => {
    const deck = createDeck();
    const { drawn, remaining } = drawTiles(deck, 0);
    expect(drawn.length).toBe(0);
    expect(remaining.length).toBe(deck.length);
  });

  it('does not mutate original deck', () => {
    const deck = createDeck();
    const deckLength = deck.length;
    drawTiles(deck, 5);
    expect(deck.length).toBe(deckLength);
  });
});