# Tic-Tac-Toe Game with AI

A modern, web-based tic-tac-toe game built with SvelteKit and Svelte 5, featuring an unbeatable AI opponent powered by the minimax algorithm.

![Tic-Tac-Toe Game](https://img.shields.io/badge/Svelte-5-FF3E00?style=flat&logo=svelte&logoColor=white)
![SvelteKit](https://img.shields.io/badge/SvelteKit-2-FF3E00?style=flat&logo=svelte&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white)

## Features

- **Svelte 5 Runes**: Modern reactive state management using `$state` runes
- **Unbeatable AI**: Implements the minimax algorithm for optimal gameplay
- **Beautiful UI**: Gradient backgrounds, smooth animations, and responsive design
- **Smart UX**: Visual feedback, thinking delays, and clear game status
- **Type-Safe**: Built with TypeScript for reliability

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or pnpm

### Installation

1. Clone or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173/`

### Build for Production

```bash
npm run build
npm run preview
```

## How to Play

- You play as **X** (blue)
- The AI plays as **O** (purple)
- Click any empty cell to make your move
- The AI will automatically respond with its optimal move
- Try to get three in a row (horizontally, vertically, or diagonally)
- Click "New Game" to start over

**Challenge**: The AI is unbeatable! Can you force a draw?

## Project Structure

```
tictactoe/
├── src/
│   ├── lib/
│   │   ├── game.svelte.ts    # Game logic with Svelte 5 runes
│   │   └── ai.ts              # Minimax algorithm implementation
│   ├── routes/
│   │   └── +page.svelte       # Main game UI component
│   └── app.html               # HTML template
├── static/                    # Static assets
├── svelte.config.js          # SvelteKit configuration
├── vite.config.js            # Vite configuration
└── package.json              # Project dependencies
```

## How It Was Built

### Technology Stack

- **SvelteKit 2**: Meta-framework for building web applications
- **Svelte 5**: UI framework with revolutionary runes syntax
- **TypeScript**: Static typing for better code quality
- **Vite**: Fast build tool and dev server

### Architecture

#### 1. Game State Management (`src/lib/game.svelte.ts`)

Uses Svelte 5's `$state` rune for reactive state management:

```typescript
let board = $state<Board>(Array(9).fill(null));
let currentPlayer = $state<Player>('X');
let winner = $state<Player | null>(null);
```

The `createGame()` function returns a reactive game object with:
- **State getters**: Access to board, currentPlayer, winner, etc.
- **Methods**: `makeMove()`, `reset()`, `getAvailableMoves()`
- **Win detection**: Checks all 8 possible winning combinations
- **Draw detection**: Determines if the board is full

#### 2. AI Strategy (`src/lib/ai.ts`)

Implements the **minimax algorithm** with the following characteristics:

- **Recursive evaluation**: Explores all possible game states
- **Optimal play**: Assumes both players play perfectly
- **Depth scoring**: Prefers faster wins and slower losses
  - AI win: `10 - depth` (faster wins score higher)
  - Human win: `depth - 10` (slower losses score better)
  - Draw: `0`

**Algorithm flow**:
1. If game is over, return terminal score
2. If maximizing (AI turn), try all moves and pick highest score
3. If minimizing (human turn), try all moves and pick lowest score
4. Recurse until all branches reach terminal states

#### 3. User Interface (`src/routes/+page.svelte`)

- **Reactive UI**: Automatically updates when game state changes
- **Event handling**: Click handlers for moves and reset
- **AI timing**: 300ms delay for better UX (makes AI seem "thoughtful")
- **Visual feedback**: Different colors for X and O, hover effects
- **Status messages**: Shows whose turn it is, winner, or draw

### Design Decisions

1. **Svelte 5 Runes**: Chose the new runes syntax for cleaner, more explicit reactivity
2. **Minimax without pruning**: Since tic-tac-toe's state space is small (~255K states), alpha-beta pruning wasn't necessary
3. **AI goes second**: Player is always X and goes first for better UX
4. **Delayed AI response**: 300ms setTimeout makes the game feel more natural
5. **Immutable board copies**: AI explores moves without mutating actual game state

## The Minimax Algorithm Explained

The minimax algorithm is a decision-making strategy for two-player zero-sum games.

### Core Concept

- **Maximizing player** (AI): Wants to maximize the score
- **Minimizing player** (Human): Wants to minimize the score (AI's perspective)

### How It Works

```
For each possible move:
  1. Simulate making the move
  2. Recursively evaluate all opponent responses
  3. Score the outcome:
     - AI wins: +10 (minus depth for faster wins)
     - Human wins: -10 (plus depth to delay loss)
     - Draw: 0
  4. Choose move with best guaranteed outcome
```

### Why It's Unbeatable

In tic-tac-toe, the AI can explore **every possible game** to completion in milliseconds. It knows the perfect move for any position, making it impossible to win against - only draws are possible with perfect play from both sides.

### Code Implementation

From `src/lib/ai.ts:33-78`:

```typescript
function minimax(board, depth, isMaximizing, aiPlayer, humanPlayer) {
  // Base case: game over
  if (winner === aiPlayer) return { score: 10 - depth };
  if (winner === humanPlayer) return { score: depth - 10 };
  if (isDraw) return { score: 0 };

  // Recursive case: try all moves
  if (isMaximizing) {
    // AI picks move with highest score
    for (each available move) {
      simulate move
      score = minimax(..., false, ...) // Opponent's turn
      pick best score
    }
  } else {
    // Human picks move with lowest score
    for (each available move) {
      simulate move
      score = minimax(..., true, ...) // AI's turn
      pick worst score (from AI perspective)
    }
  }
}
```

## Creation Process

### Initial Prompt

> "I want to create a tic-tac-toe game for the web in this directory. Write the code in SvelteKit with Svelte 5 runes and complete the game with a computer second player to play against."

### Implementation Steps

1. **Project Setup**
   - Initialized SvelteKit project structure
   - Installed dependencies: `@sveltejs/kit`, `svelte` 5, `vite`
   - Configured `svelte.config.js` and `vite.config.js`

2. **Game Logic** (`game.svelte.ts`)
   - Created board state with Svelte 5 `$state` rune
   - Implemented win detection (8 winning combinations)
   - Added draw detection and turn management
   - Exposed reactive getters and methods

3. **AI Implementation** (`ai.ts`)
   - Implemented minimax algorithm recursively
   - Added depth-aware scoring for optimal play
   - Created `getBestMove()` function for AI decisions

4. **User Interface** (`+page.svelte`)
   - Built 3×3 grid layout with CSS Grid
   - Added click handlers for player moves
   - Implemented AI turn with setTimeout delay
   - Styled with gradients, animations, and hover effects

5. **Polish**
   - Added status messages for game state
   - Disabled cells during AI thinking
   - Created reset functionality
   - Added visual distinction for X and O

### Follow-up Prompts

> "What is the minimax algorithm?"

Received an explanation of how minimax works, its complexity, and why it's perfect for tic-tac-toe.

> "Write a README.md file that describes the project, how it was built, the strategy implemented, and the prompts that created it."

This comprehensive README was generated.

## Key Learning Points

- **Svelte 5 Runes**: The new `$state` syntax is more explicit and easier to reason about than Svelte 4's reactivity
- **Game AI**: Even simple games benefit from proper AI algorithms - minimax ensures optimal play
- **UX Polish**: Small details like AI thinking delays make the game feel more natural
- **Type Safety**: TypeScript catches errors early and improves code maintainability

## Future Enhancements

Potential improvements:
- [ ] Difficulty levels (random, easy, hard)
- [ ] Two-player mode (human vs human)
- [ ] Score tracking across games
- [ ] Animations for winning line
- [ ] Sound effects
- [ ] Mobile touch optimizations
- [ ] Dark mode toggle
- [ ] AI first option

## License

This project was created as an educational example and is free to use and modify.

## Acknowledgments

Built with Claude Code, demonstrating the power of AI-assisted development with modern web technologies.
