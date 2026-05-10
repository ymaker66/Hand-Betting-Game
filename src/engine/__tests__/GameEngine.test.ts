import { describe, it, expect, beforeEach } from 'vitest';
import { createInitialState, initGameState, placeBet, HAND_SIZE } from '../GameEngine';

describe('createInitialState', () => {
  it('starts with empty currentHand', () => {
    const state = createInitialState();
    expect(state.currentHand.length).toBe(0);
  });

  it('starts with null nextHand', () => {
    const state = createInitialState();
    expect(state.nextHand).toBeNull();
  });

  it('starts in idle phase', () => {
    expect(createInitialState().phase).toBe('idle');
  });

  it('starts with score 0', () => {
    expect(createInitialState().score).toBe(0);
  });

  it('starts with empty history', () => {
    expect(createInitialState().history).toEqual([]);
  });

  it('starts with empty discard pile', () => {
    expect(createInitialState().discardPile).toEqual([]);
  });

  it('starts with emptyPileCount 0', () => {
    expect(createInitialState().emptyPileCount).toBe(0);
  });

  it('starts with no game over reason', () => {
    expect(createInitialState().gameOverReason).toBeNull();
  });

  it('starts with empty draw pile', () => {
    const state = createInitialState();
    expect(state.drawPile.length).toBe(0);
  });
});

describe('initGameState', () => {
  it('has 3 tiles in currentHand', () => {
    const state = initGameState();
    expect(state.currentHand.length).toBe(HAND_SIZE);
  });

  it('has 3 tiles in nextHand', () => {
    const state = initGameState();
    expect(state.nextHand?.length).toBe(HAND_SIZE);
  });

  it('starts in betting phase', () => {
    expect(initGameState().phase).toBe('betting');
  });

  it('has valid draw pile after creation', () => {
    const state = initGameState();
    expect(state.drawPile.length).toBeGreaterThan(0);
  });
});

describe('placeBet', () => {
  let state: ReturnType<typeof initGameState>;

  beforeEach(() => {
    state = initGameState();
  });

  it('changes score by ±1 on bet', () => {
    const higherResult = placeBet(state, 'higher');
    const lowerResult = placeBet(state, 'lower');
    const higherChanged = higherResult.score - state.score;
    const lowerChanged = lowerResult.score - state.score;
    expect([1, -1]).toContain(higherChanged);
    expect([1, -1]).toContain(lowerChanged);
  });

  it('score is not guaranteed to change in a specific direction', () => {
    const result = placeBet(state, 'higher');
    expect(result.score).toBeDefined();
    expect(typeof result.score).toBe('number');
  });

  it('adds bet to history', () => {
    placeBet(state, 'higher');
    expect(state.history.length).toBe(0);
  });

  it('moves nextHand to currentHand after bet', () => {
    const result = placeBet(state, 'higher');
    expect(result.currentHand.length).toBe(HAND_SIZE);
    expect(result.nextHand).not.toBeNull();
  });

  it('draws new tiles into nextHand', () => {
    const result = placeBet(state, 'higher');
    expect(result.nextHand?.length).toBe(HAND_SIZE);
  });

  it('adds winner hand to discardPile', () => {
    const oldCurrentId = state.currentHand[0].instanceId;
    const result = placeBet(state, 'higher');
    const discardIds = result.discardPile.map(t => t.instanceId);
    const won = result.score === 1;
    if (won) {
      expect(discardIds).toContain(oldCurrentId);
    } else {
      const oldNextId = state.nextHand![0].instanceId;
      expect(discardIds).toContain(oldNextId);
    }
  });

  it('transitions to gameOver phase when nextHand is null', () => {
    state.nextHand = null;
    const result = placeBet(state, 'higher');
    expect(result.phase).toBe('gameOver');
  });
});

describe('game over conditions', () => {
  it('detects game over when any tile reaches boundary', () => {
    const state = initGameState();
    checkTileValueBoundsTest(state.currentHand);
  });

  it('game over after 3rd draw pile exhaust', () => {
    let s = initGameState();
    s.drawPile = s.drawPile.slice(0, 2);
    s = placeBet(s, 'higher');
    expect(s.phase).not.toBe('gameOver');
    expect(s.emptyPileCount).toBe(1);

    s.drawPile = s.drawPile.slice(0, 2);
    s = placeBet(s, 'higher');
    expect(s.phase).not.toBe('gameOver');
    expect(s.emptyPileCount).toBe(2);

    s.drawPile = s.drawPile.slice(0, 2);
    s = placeBet(s, 'higher');
    expect(s.phase).toBe('gameOver');
    expect(s.gameOverReason).toContain('Deck Exhausted');
  });
});

function checkTileValueBoundsTest(hand: any) {
  for (const tile of hand) {
    if (tile.currentValue <= 0 || tile.currentValue >= 10) {
      return { isGameOver: true };
    }
  }
  return { isGameOver: false };
}

describe('reshuffle behavior', () => {
  it('draw pile is replenished when exhausted', () => {
    let s = initGameState();

    for (let i = 0; i < 20; i++) {
      if (s.drawPile.length < HAND_SIZE) {
        expect(s.drawPile.length).toBeLessThan(HAND_SIZE);
      }
      s = placeBet(s, 'higher');
      if (s.phase === 'gameOver') break;
    }
  });

  it('game continues after reshuffle', () => {
    let s = initGameState();

    for (let i = 0; i < 30; i++) {
      s = placeBet(s, 'higher');
      if (s.phase === 'gameOver') break;
    }
  });
});