# Snake Pixel Runner Game

A classic retro Snake game built with React and styled with Tailwind CSS. Features pixel-perfect graphics, smooth gameplay, and progressive difficulty.

![Snake Pixel Runner](https://img.shields.io/badge/Game-Snake-green?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3-blue?style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-5.4-purple?style=for-the-badge)

## Features

- **Retro Pixel Graphics**: Classic 8-bit style visuals with pixel-perfect rendering
- **Smooth Gameplay**: Responsive controls with 60 FPS gameplay
- **Multiple Control Options**:
  - Arrow Keys (↑ ↓ ← →)
  - WASD Keys
  - Touch Controls (mobile-friendly on-screen buttons)
  - Space Bar to pause/resume
- **Progressive Difficulty**: Game speed increases as your score grows
- **Score Tracking**:
  - Real-time score display
  - High score saved in localStorage
  - New high score celebration
- **Game States**:
  - Start screen
  - Pause functionality
  - Game over screen with restart option
- **Sound Effects**:
  - Food collection sound
  - Game over sound
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Steps

1. **Clone or download the project**
   ```bash
   cd snake-pixel-runner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The game should load automatically

## How to Play

### Objective
- Control the snake to eat red food pellets
- Each food item makes the snake grow longer
- Avoid hitting the walls or the snake's own body
- Score as many points as possible before game over

### Controls

#### Keyboard
- **Arrow Keys**: Move the snake (Up, Down, Left, Right)
- **WASD Keys**: Alternative movement controls
  - W = Up
  - A = Left
  - S = Down
  - D = Right
- **Space Bar**: Pause/Resume the game

#### Mobile/Touch
- Use the on-screen directional buttons
- Tap Start/Pause/Restart buttons as needed

### Game Rules
1. The snake moves continuously in the current direction
2. You can only change direction, not stop
3. You cannot reverse direction instantly (e.g., can't go left if moving right)
4. Eating food increases your score by 1 and grows the snake
5. Game speeds up every 5 points scored
6. Game ends if you hit a wall or yourself

## Project Structure

```
snake-pixel-runner/
├── public/
│   └── index.html              # Main HTML file
├── src/
│   ├── components/
│   │   ├── Game.jsx           # Main game logic and state
│   │   ├── Board.jsx          # Game board with grid
│   │   ├── Snake.jsx          # Snake rendering
│   │   ├── Food.jsx           # Food rendering
│   │   ├── Controls.jsx       # Game control buttons
│   │   └── Scoreboard.jsx     # Score display
│   ├── utils/
│   │   └── gameLogic.js       # Core game logic functions
│   ├── App.jsx                # Root component
│   ├── App.css                # Custom styles and fonts
│   ├── main.tsx               # Application entry point
│   └── index.css              # Tailwind CSS imports
├── package.json               # Dependencies and scripts
├── vite.config.ts            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
└── README.md                 # This file
```

## Available Scripts

### `npm run dev`
Starts the development server on `http://localhost:5173`

### `npm run build`
Creates an optimized production build in the `dist/` folder

### `npm run preview`
Preview the production build locally

### `npm run lint`
Run ESLint to check code quality

### `npm run typecheck`
Run TypeScript type checking

## Technologies Used

- **React 18.3**: Modern React with hooks
- **Vite 5.4**: Fast build tool and dev server
- **Tailwind CSS 3.4**: Utility-first CSS framework
- **Lucide React**: Beautiful icon library
- **Press Start 2P Font**: Retro pixel font from Google Fonts
- **Web Audio API**: For sound effects

## Game Configuration

You can modify game settings in `src/utils/gameLogic.js`:

```javascript
export const GRID_SIZE = 20;          // Grid dimensions (20x20)
export const CELL_SIZE = 20;          // Cell size in pixels
export const INITIAL_SPEED = 150;     // Starting speed (ms per move)
export const SPEED_INCREMENT = 5;     // Speed increase per level
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Game not loading
- Clear browser cache and refresh
- Check browser console for errors
- Ensure all dependencies are installed (`npm install`)

### Controls not working
- Make sure the game is in "Playing" state
- Check that the game window has focus
- On mobile, use the on-screen touch controls

### Sound not playing
- Some browsers require user interaction before playing audio
- Check browser audio permissions
- Sound is generated using Web Audio API (no external files needed)

## Performance Tips

- The game runs at variable speed based on your score
- Close other browser tabs for best performance
- Use a modern browser for optimal experience

## Future Enhancements

Potential features for future versions:
- Multiple difficulty levels
- Power-ups and special items
- Obstacles and maze modes
- Multiplayer support
- Leaderboard with backend
- Custom themes and skins
- Level progression system

## License

This project is open source and available for educational purposes.

## Credits

Created with React, Vite, and Tailwind CSS.
Font: Press Start 2P by Google Fonts.
Icons: Lucide React.

---

**Enjoy playing Snake Pixel Runner!** 🐍

Try to beat your high score and challenge your friends!
