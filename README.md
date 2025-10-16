### Tenzies — React Dice Game

A simple Tenzies game built with React and Vite. Players roll ten dice and strategically “hold” dice until all show the same value. When all dice are held and match, a win is triggered and confetti is displayed. The project was created as part of a learning journey in modern React development.

## Features
- **Core gameplay**: Roll dice, toggle hold per die, win when all dice match.
- **Win state**: Automatic detection with celebratory confetti and clear CTA to start a new game.
- **Keyboard focus**: The “New Game” button is focused automatically after a win for quick replay.
- **Lightweight IDs**: Stable die identity managed via `nanoid`.

## Tech Stack
- **React** (functional components with hooks)
- **Vite** (fast dev server and build)
- **react-confetti** (win animation)
- **nanoid** (unique IDs)

## Project Structure
- `src/App.jsx`: Main game logic, state, win detection, and UI layout.
- `src/components/Die.jsx`: Presentational die component.
- `src/main.jsx`: React root mounting.
- `src/index.css`: Global styles.
- `index.html`: App entry HTML.

## Scripts
- `npm install`: Install dependencies
- `npm run dev`: Start the development server
- `npm run build`: Production build
- `npm run preview`: Preview the production build locally

## How to Play
1. Click “Roll” to roll all dice.
2. Click a die to toggle “hold” on it.
3. Keep rolling until all dice are held and show the same value.
4. Upon victory, the “New Game” button can be used to start again.

## Possible Enhancements
- Roll counter and best score (with `localStorage`)
- Keyboard controls for accessibility
- Visual states for held vs. unheld dice via CSS classes
- Memoization of components for performance on larger boards