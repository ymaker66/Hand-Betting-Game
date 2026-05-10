/**
 * Game Engine - Core game logic and state management.
 * Contains zero React or UI dependencies. Fully testable in isolation.
 */
import { GameState, TileInstance, HandHistory } from './types';
import { createDeck, shuffleDeck, drawTiles } from './Deck';
import { getHandTotal, updateTileValue } from './Tile';
import { determineWinner } from './Hand';

/**
 * Number of tiles in a hand.
 */
export const HAND_SIZE = 3;

/**
 * Evaluates whether the game has reached a terminal state.
 * Checks tile value boundaries (0-10 for non-number tiles) and deck exhaustion.
 * 
 * @param hand - Array of tile instances to check
 * @param emptyPileCount - Number of times the draw pile was exhausted
 * @returns Object with isGameOver boolean and reason string if terminal
 */
export function evaluateGameState(hand: TileInstance[], emptyPileCount: number): { isGameOver: boolean; reason: string | null } {
  for (const tile of hand) {
    if (tile.type !== 'number') {
      if (tile.currentValue <= 0) {
        return { isGameOver: true, reason: 'Value Bound Reached' };
      }
      if (tile.currentValue >= 10) {
        return { isGameOver: true, reason: 'Value Bound Reached' };
      }
    }
  }
  if (emptyPileCount >= 3) {
    return { isGameOver: true, reason: 'Deck Exhausted' };
  }
  return { isGameOver: false, reason: null };
}

/**
 * Creates the initial empty game state.
 * Used when returning to landing page or resetting the game.
 * 
 * @returns Fresh GameState with all fields initialized to empty/idle values
 */
export function createInitialState(): GameState {
  return {
    phase: 'idle',
    score: 0,
    currentHand: [],
    nextHand: null,
    drawPile: [],
    discardPile: [],
    history: [],
    emptyPileCount: 0,
    gameOverReason: null,
  };
}

/**
 * Initializes a new game with shuffled deck and dealt hands.
 * Draws 3 tiles for current hand and 3 for next hand.
 * 
 * @returns GameState in 'betting' phase with populated hands
 */
export function initGameState(): GameState {
  const deck = shuffleDeck(createDeck());
  const { drawn: currentHand, remaining: afterCurrent } = drawTiles(deck, HAND_SIZE);
  const { drawn: nextHand, remaining: drawPile } = drawTiles(afterCurrent, HAND_SIZE);
  return {
    phase: 'betting',
    score: 0,
    currentHand,
    nextHand,
    drawPile,
    discardPile: [],
    history: [],
    emptyPileCount: 0,
    gameOverReason: null,
  };
}

/**
 * Replenishes the draw pile by combining discard pile, remaining draw,
 * and a fresh deck, then shuffling.
 * 
 * @param discardPile - Tiles no longer in play
 * @param drawPile - Tiles remaining to draw from
 * @returns Freshly shuffled combined pile
 */
function reshuffleDrawPile(discardPile: TileInstance[], drawPile: TileInstance[]): TileInstance[] {
  return shuffleDeck([...discardPile, ...drawPile, ...createDeck()]);
}

/**
 * Processes a player's bet on the next hand.
 * Determines winner, updates tile values, manages deck, and returns new state.
 * 
 * @param state - Current game state
 * @param bet - Player's bet direction ('higher' or 'lower')
 * @returns New game state after bet resolution
 */
export function placeBet(state: GameState, bet: 'higher' | 'lower'): GameState {
  if (state.phase === 'gameOver') {
    return state;
  }
  if (!state.nextHand) {
    return { ...state, phase: 'gameOver', gameOverReason: 'No next hand to bet on' };
  }

  const result = determineWinner(state.currentHand, state.nextHand, bet);
  const won = result === 'win';

  const currentTotal = getHandTotal(state.currentHand);
  const nextTotal = getHandTotal(state.nextHand);

  const updatedCurrentTiles = state.currentHand.map(tile => {
    if (tile.type === 'number') return tile;
    return updateTileValue(tile, !won);
  });

  const updatedNextTiles = state.nextHand.map(tile => {
    if (tile.type === 'number') return tile;
    return updateTileValue(tile, won);
  });

  const updatedCurrentHand = updatedCurrentTiles;
  const updatedNextHand = updatedNextTiles;

  const boundsCheck = evaluateGameState([...updatedCurrentHand, ...updatedNextHand], state.emptyPileCount);
  if (boundsCheck.isGameOver) {
    return {
      ...state,
      phase: 'gameOver',
      gameOverReason: boundsCheck.reason,
    };
  }

  const winnerHand = won ? state.nextHand : state.currentHand;
  const loserHand = won ? state.currentHand : state.nextHand;

  const handHistory: HandHistory = {
    hand: winnerHand,
    total: won ? nextTotal : currentTotal,
    bet,
    result,
  };

  const newDiscardPile = [...state.discardPile, ...loserHand];
  let newDrawPile = state.drawPile;
  let newEmptyPileCount = state.emptyPileCount;
  let newNextHand: TileInstance[];
  let newPhase: GameState['phase'] = 'betting';
  let newGameOverReason: string | null = null;

  if (newDrawPile.length < HAND_SIZE) {
    if (newEmptyPileCount >= 2) {
      return {
        ...state,
        currentHand: updatedNextHand,
        nextHand: state.nextHand,
        discardPile: newDiscardPile,
        history: [...state.history, handHistory],
        emptyPileCount: newEmptyPileCount + 1,
        phase: 'gameOver',
        gameOverReason: 'Deck Exhausted',
      };
    }
    newEmptyPileCount++;
    newDrawPile = reshuffleDrawPile(newDiscardPile, newDrawPile);
  }

  const { drawn, remaining } = drawTiles(newDrawPile, HAND_SIZE);
  newNextHand = drawn;
  newDrawPile = remaining;

  return {
    ...state,
    phase: newPhase,
    score: won ? state.score + 1 : state.score - 1,
    currentHand: updatedNextHand,
    nextHand: newNextHand,
    drawPile: newDrawPile,
    discardPile: newDiscardPile,
    history: [...state.history, handHistory],
    emptyPileCount: newEmptyPileCount,
    gameOverReason: newGameOverReason,
  };
}