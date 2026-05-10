/**
 * Tile - Tile instance creation and value management.
 * Handles the creation of individual Mahjong tiles and their value updates.
 */
import { TileInstance, DragonSubtype, WindSubtype, NumberSubtype, TileType } from './types';

let idCounter = 0;
let instanceIdCounter = 0;

/**
 * Generates a unique tile ID.
 * @returns A unique identifier string prefixed with 'tile-'
 */
function generateId(): string {
  return `tile-${++idCounter}`;
}

/**
 * Generates a unique instance ID for tile instances.
 * @returns A unique identifier string prefixed with 'inst-'
 */
function generateInstanceId(): string {
  return `inst-${++instanceIdCounter}`;
}

/**
 * Creates a new tile instance with assigned values.
 * Number tiles get their face value as base; dragon/wind tiles default to 5.
 * 
 * @param type - The category of tile ('number', 'dragon', 'wind')
 * @param subtype - The specific variant within that category
 * @returns A new TileInstance with unique IDs and initial values
 */
export function createTileInstance(type: TileType, subtype: DragonSubtype | WindSubtype | NumberSubtype): TileInstance {
  const baseValue = type === 'number' ? (subtype as NumberSubtype) : 5;
  return {
    id: generateId(),
    type,
    subtype,
    baseValue,
    currentValue: baseValue,
    instanceId: generateInstanceId(),
  };
}

/**
 * Calculates the sum of all tile current values in a hand.
 * Used for hand comparison and win determination.
 * 
 * @param hand - Array of tile instances
 * @returns Total sum of all tile values
 */
export function getHandTotal(hand: TileInstance[]): number {
  return hand.reduce((sum, tile) => sum + tile.currentValue, 0);
}

/**
 * Updates a tile's current value based on bet outcome.
 * Number tiles are unaffected. Dragon/wind tiles move toward the winning side.
 * Value is clamped between 0 and 10 inclusive.
 * 
 * @param tile - The tile instance to update
 * @param won - Whether the player won the bet
 * @returns New tile instance with updated currentValue
 */
export function updateTileValue(tile: TileInstance, won: boolean): TileInstance {
  if (tile.type === 'number') {
    return tile;
  }
  let newValue: number;
  if (won) {
    newValue = Math.min(10, tile.currentValue + 1);
  } else {
    newValue = Math.max(0, tile.currentValue - 1);
  }
  return { ...tile, currentValue: newValue };
}