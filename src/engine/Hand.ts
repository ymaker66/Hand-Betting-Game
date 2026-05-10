/**
 * Hand - Hand comparison and winner determination.
 * Contains pure logic for comparing two hands and determining bet outcomes.
 */
import { TileInstance } from './types';
import { getHandTotal } from './Tile';

/**
 * Determines the winner of a bet based on hand totals.
 * A tie always results in a loss for the player.
 * 
 * @param currentHand - The currently active hand
 * @param nextHand - The hand the player is betting on
 * @param bet - The player's bet direction
 * @returns 'win' if the bet was correct, 'loss' otherwise
 */
export function determineWinner(currentHand: TileInstance[], nextHand: TileInstance[], bet: 'higher' | 'lower'): 'win' | 'loss' {
  const currentTotal = getHandTotal(currentHand);
  const nextTotal = getHandTotal(nextHand);

  if (bet === 'higher') {
    return nextTotal > currentTotal ? 'win' : 'loss';
  } else {
    return nextTotal < currentTotal ? 'win' : 'loss';
  }
}