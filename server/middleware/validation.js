/**
 * Reusable validation helpers for Express routes.
 */

/**
 * Generates a unique ID using timestamp and random string.
 * @returns A unique identifier string
 */
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

/**
 * Validates that a difficulty value is one of the allowed options.
 * @param difficulty - The difficulty string to validate
 * @returns true if valid, false otherwise
 */
export function isValidDifficulty(difficulty) {
  return ['easy', 'medium', 'hard'].includes(difficulty);
}

/**
 * Sanitizes a player name by trimming whitespace and limiting length.
 * @param name - The raw name input
 * @returns Sanitized name (max 20 characters)
 */
export function sanitizeName(name) {
  return name.trim().substring(0, 20);
}