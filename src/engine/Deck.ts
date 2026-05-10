/**
 * Deck - Mahjong tile deck operations.
 * Handles deck creation, shuffling, and tile drawing.
 */
import { TileInstance, DragonSubtype, WindSubtype, NumberSubtype } from './types';
import { createTileInstance } from './Tile';

/**
 * Creates a standard Mahjong tile deck.
 * Contains 36 number tiles (1-9, 4 of each), 12 dragon tiles (3 types, 4 each),
 * and 16 wind tiles (4 types, 4 each) = 64 tiles total.
 * 
 * @returns Array of 64 unshuffled tile instances
 */
export function createDeck(): TileInstance[] {
  const deck: TileInstance[] = [];

  for (let i = 1; i <= 9; i++) {
    for (let j = 0; j < 4; j++) {
      deck.push(createTileInstance('number', i as NumberSubtype));
    }
  }

  const dragons: DragonSubtype[] = ['red', 'green', 'white'];
  for (const dragon of dragons) {
    for (let j = 0; j < 4; j++) {
      deck.push(createTileInstance('dragon', dragon));
    }
  }

  const winds: WindSubtype[] = ['east', 'south', 'west', 'north'];
  for (const wind of winds) {
    for (let j = 0; j < 4; j++) {
      deck.push(createTileInstance('wind', wind));
    }
  }

  return deck;
}

/**
 * Shuffles an array of tiles using Fisher-Yates algorithm.
 * Returns a new array; does not mutate the input.
 * 
 * @param tiles - Array of tiles to shuffle
 * @returns Newly shuffled array of tiles
 */
export function shuffleDeck(tiles: TileInstance[]): TileInstance[] {
  const shuffled = [...tiles];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled;
}

/**
 * Draws a specified number of tiles from the front of the draw pile.
 * 
 * @param drawPile - The pile to draw from
 * @param count - Number of tiles to draw
 * @returns Object containing drawn tiles and remaining pile
 */
export function drawTiles(drawPile: TileInstance[], count: number): { drawn: TileInstance[]; remaining: TileInstance[] } {
  const drawn = drawPile.slice(0, count);
  const remaining = drawPile.slice(count);
  return { drawn, remaining };
}