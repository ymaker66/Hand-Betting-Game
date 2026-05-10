# Hand Betting Game

A Mahjong tile-based card game where players bet on whether the next hand 
will be higher or lower than the current hand.

## Setup

```bash
# Install dependencies
npm install

# Run development server (frontend + backend concurrently)
npm run dev

# Backend runs on http://localhost:3001
# Frontend runs on http://localhost:5173
```

## Game Rules

1. Player sees a current hand of 3 Mahjong tiles
2. Player bets if the next hand will be **higher** or **lower**
3. Winning a bet: score +1, tiles inch toward boundary (0 or 10)
4. Losing a bet: score -1, tiles inch toward opposite boundary
5. Game ends when: tile reaches boundary, or deck exhausted 3 times

## Project Structure

| Directory | Purpose |
|-----------|---------|
| `src/engine/` | Pure TypeScript game logic (Deck, Tile, Hand, GameEngine) |
| `src/store/` | Zustand state management |
| `src/components/` | React UI components |
| `src/assets/` | SVG tile illustrations |
| `server/` | Express API server |

### Engine (`src/engine/`)

The engine contains zero React or UI dependencies — fully testable in isolation.

- **types.ts** - Type definitions (Tile, GameState, etc.)
- **Deck.ts** - Deck creation, shuffling, drawing tiles
- **Tile.ts** - Tile instance creation and value updates
- **Hand.ts** - Winner determination logic
- **GameEngine.ts** - Game state management, bet processing
- **Predictor.ts** - ML-based prediction for hint system

### Components (`src/components/`)

- **LandingPage.tsx** - Entry point with name input, difficulty select
- **GameBoard.tsx** - Main gameplay view
- **ScoreSummary.tsx** - Post-game score display and submission
- **Leaderboard.tsx** - Score leaderboard with medal animations
- **TileHand.tsx** - Renders a group of 3 tiles
- **Tile.tsx** - Individual tile with value badge
- **HistoryPanel.tsx** - Recent hand history sidebar
- **DifficultySelect.tsx** - Modal for difficulty selection

## Development

```bash
# Run tests
npm test

# Build for production
npm run build

# Preview production build
npm run preview
```

## Technical Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State**: Zustand
- **Backend**: Express.js
- **Database**: SQLite (via better-sqlite3)
- **Testing**: Vitest

## Authorship

This project was designed and built by **Yusuf** as the primary developer.
AI assistance was used selectively for:

- Test scaffolding (repetitive `describe/it` boilerplate)
- SVG tile illustrations (rendering Mahjong characters correctly)
- Refactoring suggestions during code review
- Code Quality: Serving as a secondary reviewer for refactoring suggestions and ensuring comprehensive documentation standards.

All architectural decisions, game logic, and core implementation were 
written by hand. The code reflects personal design choices in state 
management, component structure, and API organization.