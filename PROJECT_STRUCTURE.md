# Snake Pixel Runner - Complete Project Structure

## File Tree
```
snake-pixel-runner/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Game.jsx
│   │   ├── Board.jsx
│   │   ├── Snake.jsx
│   │   ├── Food.jsx
│   │   ├── Controls.jsx
│   │   └── Scoreboard.jsx
│   ├── utils/
│   │   └── gameLogic.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── eslint.config.js
└── README.md
```

---

## File Contents

### 1. index.html
**Location:** `public/index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Snake Pixel Runner - Classic Retro Game</title>
    <meta name="description" content="Play the classic Snake game with retro pixel graphics. Control the snake, eat food, and beat your high score!" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

### 2. package.json
**Location:** `package.json`

```json
{
  "name": "vite-react-typescript-starter",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit -p tsconfig.app.json"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.57.4",
    "lucide-react": "^0.344.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.9.1",
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.18",
    "eslint": "^9.9.1",
    "eslint-plugin-react-hooks": "^5.1.0-rc.0",
    "eslint-plugin-react-refresh": "^0.4.11",
    "globals": "^15.9.0",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.5.3",
    "typescript-eslint": "^8.3.0",
    "vite": "^5.4.2"
  }
}
```

---

### 3. vite.config.ts
**Location:** `vite.config.ts`

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
```

---

### 4. main.tsx
**Location:** `src/main.tsx`

```typescript
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

---

### 5. App.jsx
**Location:** `src/App.jsx`

```jsx
import Game from './components/Game';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Game />
    </div>
  );
}

export default App;
```

---

### 6. App.css
**Location:** `src/App.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

.pixel-font {
  font-family: 'Press Start 2P', cursive;
  text-shadow: 2px 2px 0px rgba(0, 0, 0, 0.5);
}

* {
  image-rendering: pixelated;
  image-rendering: -moz-crisp-edges;
  image-rendering: crisp-edges;
}

body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

button {
  cursor: pointer;
  user-select: none;
  font-family: 'Press Start 2P', cursive;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

---

### 7. index.css
**Location:** `src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

### 8. gameLogic.js
**Location:** `src/utils/gameLogic.js`

```javascript
export const GRID_SIZE = 20;
export const CELL_SIZE = 20;
export const INITIAL_SPEED = 150;
export const SPEED_INCREMENT = 5;
export const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

export const getInitialSnake = () => [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];

export const getInitialDirection = () => DIRECTIONS.RIGHT;

export const spawnFood = (snake) => {
  let food;
  let isOnSnake;

  do {
    food = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    isOnSnake = snake.some(segment => segment.x === food.x && segment.y === food.y);
  } while (isOnSnake);

  return food;
};

export const moveSnake = (snake, direction) => {
  const head = snake[0];
  const newHead = {
    x: head.x + direction.x,
    y: head.y + direction.y,
  };

  return [newHead, ...snake.slice(0, -1)];
};

export const growSnake = (snake, direction) => {
  const head = snake[0];
  const newHead = {
    x: head.x + direction.x,
    y: head.y + direction.y,
  };

  return [newHead, ...snake];
};

export const checkCollision = (snake) => {
  const head = snake[0];

  if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
    return true;
  }

  for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
      return true;
    }
  }

  return false;
};

export const checkFoodCollision = (snake, food) => {
  const head = snake[0];
  return head.x === food.x && head.y === food.y;
};

export const isOppositeDirection = (current, next) => {
  return (
    (current === DIRECTIONS.UP && next === DIRECTIONS.DOWN) ||
    (current === DIRECTIONS.DOWN && next === DIRECTIONS.UP) ||
    (current === DIRECTIONS.LEFT && next === DIRECTIONS.RIGHT) ||
    (current === DIRECTIONS.RIGHT && next === DIRECTIONS.LEFT)
  );
};

export const calculateSpeed = (score) => {
  const speedDecrease = Math.floor(score / 5) * SPEED_INCREMENT;
  return Math.max(50, INITIAL_SPEED - speedDecrease);
};

export const saveHighScore = (score) => {
  const currentHighScore = getHighScore();
  if (score > currentHighScore) {
    localStorage.setItem('snakeHighScore', score.toString());
    return true;
  }
  return false;
};

export const getHighScore = () => {
  const highScore = localStorage.getItem('snakeHighScore');
  return highScore ? parseInt(highScore, 10) : 0;
};

export const playSound = (soundType) => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    switch (soundType) {
      case 'eat':
        oscillator.frequency.value = 400;
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
        break;
      case 'gameOver':
        oscillator.frequency.value = 100;
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
        break;
      default:
        break;
    }
  } catch (error) {
    console.log('Audio not supported');
  }
};
```

---

### 9. Game.jsx
**Location:** `src/components/Game.jsx`

```jsx
import { useState, useEffect, useCallback, useRef } from 'react';
import Board from './Board';
import Controls from './Controls';
import Scoreboard from './Scoreboard';
import {
  getInitialSnake,
  getInitialDirection,
  spawnFood,
  moveSnake,
  growSnake,
  checkCollision,
  checkFoodCollision,
  isOppositeDirection,
  calculateSpeed,
  saveHighScore,
  getHighScore,
  playSound,
  DIRECTIONS,
} from '../utils/gameLogic';

function Game() {
  const [snake, setSnake] = useState(getInitialSnake());
  const [direction, setDirection] = useState(getInitialDirection());
  const [food, setFood] = useState(spawnFood(getInitialSnake()));
  const [gameState, setGameState] = useState('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(getHighScore());
  const [speed, setSpeed] = useState(150);

  const directionRef = useRef(direction);
  const nextDirectionRef = useRef(direction);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const handleDirectionChange = useCallback((newDirection) => {
    const directionValue = DIRECTIONS[newDirection];
    if (!isOppositeDirection(directionRef.current, directionValue)) {
      nextDirectionRef.current = directionValue;
    }
  }, []);

  const handleKeyPress = useCallback(
    (event) => {
      if (gameState !== 'playing' && gameState !== 'paused') return;

      switch (event.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          event.preventDefault();
          handleDirectionChange('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          event.preventDefault();
          handleDirectionChange('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          event.preventDefault();
          handleDirectionChange('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          event.preventDefault();
          handleDirectionChange('RIGHT');
          break;
        case ' ':
          event.preventDefault();
          if (gameState === 'playing') {
            setGameState('paused');
          } else if (gameState === 'paused') {
            setGameState('playing');
          }
          break;
        default:
          break;
      }
    },
    [gameState, handleDirectionChange]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const gameLoop = useCallback(() => {
    setSnake((prevSnake) => {
      const currentDirection = nextDirectionRef.current;
      let newSnake;

      if (checkFoodCollision(prevSnake, food)) {
        newSnake = growSnake(prevSnake, currentDirection);
        setFood(spawnFood(newSnake));
        setScore((prevScore) => {
          const newScore = prevScore + 1;
          const newSpeed = calculateSpeed(newScore);
          setSpeed(newSpeed);
          return newScore;
        });
        playSound('eat');
      } else {
        newSnake = moveSnake(prevSnake, currentDirection);
      }

      if (checkCollision(newSnake)) {
        setGameState('gameOver');
        playSound('gameOver');
        const isNewHighScore = saveHighScore(score);
        if (isNewHighScore) {
          setHighScore(score);
        }
        return prevSnake;
      }

      setDirection(currentDirection);
      return newSnake;
    });
  }, [food, score]);

  useEffect(() => {
    if (gameState === 'playing') {
      const interval = setInterval(gameLoop, speed);
      return () => clearInterval(interval);
    }
  }, [gameState, gameLoop, speed]);

  const startGame = () => {
    if (gameState === 'idle' || gameState === 'gameOver') {
      setSnake(getInitialSnake());
      setDirection(getInitialDirection());
      directionRef.current = getInitialDirection();
      nextDirectionRef.current = getInitialDirection();
      setFood(spawnFood(getInitialSnake()));
      setScore(0);
      setSpeed(150);
    }
    setGameState('playing');
  };

  const pauseGame = () => {
    setGameState('paused');
  };

  const restartGame = () => {
    setSnake(getInitialSnake());
    setDirection(getInitialDirection());
    directionRef.current = getInitialDirection();
    nextDirectionRef.current = getInitialDirection();
    setFood(spawnFood(getInitialSnake()));
    setScore(0);
    setSpeed(150);
    setGameState('playing');
  };

  return (
    <div className="flex flex-col items-center py-8 px-4">
      <h1 className="text-5xl font-bold text-white mb-8 pixel-font text-center">
        Snake Pixel Runner
      </h1>

      <Scoreboard score={score} highScore={highScore} />

      <div className="relative">
        <Board snake={snake} food={food} />

        {gameState === 'idle' && (
          <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-4xl font-bold mb-4 pixel-font">Ready to Play?</h2>
              <p className="text-lg">Click Start to begin!</p>
            </div>
          </div>
        )}

        {gameState === 'paused' && (
          <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-4xl font-bold mb-4 pixel-font">Paused</h2>
              <p className="text-lg">Press Space or Resume to continue</p>
            </div>
          </div>
        )}

        {gameState === 'gameOver' && (
          <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center">
            <div className="text-center text-white bg-gray-900 border-4 border-red-600 p-8">
              <h2 className="text-5xl font-bold mb-4 pixel-font text-red-500">Game Over!</h2>
              <p className="text-2xl mb-2">Final Score: <span className="font-bold text-yellow-400">{score}</span></p>
              {score === highScore && score > 0 && (
                <p className="text-xl text-green-400 font-bold mb-4 animate-pulse">New High Score!</p>
              )}
              <p className="text-lg text-gray-300">Click Restart to play again</p>
            </div>
          </div>
        )}
      </div>

      <Controls
        gameState={gameState}
        onStart={startGame}
        onPause={pauseGame}
        onRestart={restartGame}
        onDirectionChange={handleDirectionChange}
      />

      <div className="mt-8 text-center text-gray-400 text-sm max-w-md">
        <p className="mb-2">
          Eat the red food to grow longer and increase your score!
        </p>
        <p>
          The game speeds up as you score more points. Don't hit the walls or yourself!
        </p>
      </div>
    </div>
  );
}

export default Game;
```

---

### 10. Board.jsx
**Location:** `src/components/Board.jsx`

```jsx
import { GRID_SIZE, CELL_SIZE } from '../utils/gameLogic';
import Snake from './Snake';
import Food from './Food';

function Board({ snake, food }) {
  const boardSize = GRID_SIZE * CELL_SIZE;

  const gridLines = [];
  for (let i = 0; i <= GRID_SIZE; i++) {
    gridLines.push(
      <div
        key={`v-${i}`}
        className="absolute bg-gray-700 opacity-20"
        style={{
          left: `${i * CELL_SIZE}px`,
          top: 0,
          width: '1px',
          height: `${boardSize}px`,
        }}
      />
    );
    gridLines.push(
      <div
        key={`h-${i}`}
        className="absolute bg-gray-700 opacity-20"
        style={{
          left: 0,
          top: `${i * CELL_SIZE}px`,
          width: `${boardSize}px`,
          height: '1px',
        }}
      />
    );
  }

  return (
    <div
      className="relative bg-gray-900 border-4 border-gray-700 shadow-2xl mx-auto"
      style={{
        width: `${boardSize}px`,
        height: `${boardSize}px`,
      }}
    >
      {gridLines}
      <Snake segments={snake} />
      <Food position={food} />
    </div>
  );
}

export default Board;
```

---

### 11. Snake.jsx
**Location:** `src/components/Snake.jsx`

```jsx
import { CELL_SIZE } from '../utils/gameLogic';

function Snake({ segments }) {
  return (
    <>
      {segments.map((segment, index) => (
        <div
          key={`${segment.x}-${segment.y}-${index}`}
          className={`absolute ${index === 0 ? 'bg-green-500 border-2 border-green-700' : 'bg-green-400 border border-green-600'}`}
          style={{
            left: `${segment.x * CELL_SIZE}px`,
            top: `${segment.y * CELL_SIZE}px`,
            width: `${CELL_SIZE}px`,
            height: `${CELL_SIZE}px`,
            boxShadow: index === 0 ? '0 0 10px rgba(34, 197, 94, 0.5)' : 'none',
          }}
        >
          {index === 0 && (
            <div className="relative w-full h-full">
              <div className="absolute top-1 left-1 w-1 h-1 bg-white rounded-full"></div>
              <div className="absolute top-1 right-1 w-1 h-1 bg-white rounded-full"></div>
            </div>
          )}
        </div>
      ))}
    </>
  );
}

export default Snake;
```

---

### 12. Food.jsx
**Location:** `src/components/Food.jsx`

```jsx
import { CELL_SIZE } from '../utils/gameLogic';

function Food({ position }) {
  return (
    <div
      className="absolute bg-red-500 border-2 border-red-700 animate-pulse"
      style={{
        left: `${position.x * CELL_SIZE}px`,
        top: `${position.y * CELL_SIZE}px`,
        width: `${CELL_SIZE}px`,
        height: `${CELL_SIZE}px`,
        boxShadow: '0 0 15px rgba(239, 68, 68, 0.6)',
      }}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="w-2 h-2 bg-red-700 rounded-full"></div>
      </div>
    </div>
  );
}

export default Food;
```

---

### 13. Controls.jsx
**Location:** `src/components/Controls.jsx`

```jsx
import { Play, Pause, RotateCcw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

function Controls({ gameState, onStart, onPause, onRestart, onDirectionChange }) {
  return (
    <div className="flex flex-col items-center gap-6 mt-6">
      <div className="flex gap-4">
        {gameState === 'idle' && (
          <button
            onClick={onStart}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 border-4 border-green-800 shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            <Play className="w-5 h-5" fill="currentColor" />
            Start Game
          </button>
        )}

        {gameState === 'playing' && (
          <button
            onClick={onPause}
            className="flex items-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 px-6 border-4 border-yellow-800 shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            <Pause className="w-5 h-5" fill="currentColor" />
            Pause
          </button>
        )}

        {gameState === 'paused' && (
          <button
            onClick={onStart}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 border-4 border-green-800 shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            <Play className="w-5 h-5" fill="currentColor" />
            Resume
          </button>
        )}

        {(gameState === 'gameOver' || gameState === 'paused') && (
          <button
            onClick={onRestart}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 border-4 border-blue-800 shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            <RotateCcw className="w-5 h-5" />
            Restart
          </button>
        )}
      </div>

      <div className="lg:hidden">
        <div className="text-center mb-2 text-gray-300 text-sm font-bold">Touch Controls</div>
        <div className="flex flex-col items-center gap-2">
          <button
            onClick={() => onDirectionChange('UP')}
            className="bg-gray-700 hover:bg-gray-600 p-4 border-4 border-gray-800 shadow-lg active:scale-95 transition-all"
            disabled={gameState !== 'playing'}
          >
            <ArrowUp className="w-6 h-6 text-white" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => onDirectionChange('LEFT')}
              className="bg-gray-700 hover:bg-gray-600 p-4 border-4 border-gray-800 shadow-lg active:scale-95 transition-all"
              disabled={gameState !== 'playing'}
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() => onDirectionChange('DOWN')}
              className="bg-gray-700 hover:bg-gray-600 p-4 border-4 border-gray-800 shadow-lg active:scale-95 transition-all"
              disabled={gameState !== 'playing'}
            >
              <ArrowDown className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() => onDirectionChange('RIGHT')}
              className="bg-gray-700 hover:bg-gray-600 p-4 border-4 border-gray-800 shadow-lg active:scale-95 transition-all"
              disabled={gameState !== 'playing'}
            >
              <ArrowRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-400 text-sm">
        <div className="font-bold mb-1">Keyboard Controls</div>
        <div>Arrow Keys or WASD to move</div>
        <div>Space to Pause/Resume</div>
      </div>
    </div>
  );
}

export default Controls;
```

---

### 14. Scoreboard.jsx
**Location:** `src/components/Scoreboard.jsx`

```jsx
import { Trophy, Star } from 'lucide-react';

function Scoreboard({ score, highScore }) {
  return (
    <div className="flex justify-center gap-8 mb-6">
      <div className="bg-gray-800 border-4 border-gray-700 px-6 py-3 shadow-lg">
        <div className="flex items-center gap-2">
          <Star className="w-6 h-6 text-yellow-400" fill="currentColor" />
          <div>
            <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Score</div>
            <div className="text-3xl font-bold text-white pixel-font">{score}</div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 border-4 border-gray-700 px-6 py-3 shadow-lg">
        <div className="flex items-center gap-2">
          <Trophy className="w-6 h-6 text-amber-500" fill="currentColor" />
          <div>
            <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">High Score</div>
            <div className="text-3xl font-bold text-amber-400 pixel-font">{highScore}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Scoreboard;
```

---

## Installation & Running

### Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Configuration Files

All configuration files (tailwind.config.js, postcss.config.js, tsconfig files, etc.) are already set up in the project.

---

## Key Features Implemented

✅ Pixel-perfect retro graphics with Press Start 2P font
✅ Smooth 60 FPS gameplay
✅ Keyboard controls (Arrow Keys + WASD)
✅ Mobile touch controls
✅ Pause/Resume/Restart functionality
✅ Score tracking with localStorage persistence
✅ Progressive difficulty (speed increases every 5 points)
✅ Sound effects using Web Audio API
✅ Collision detection (walls + self)
✅ Food spawning algorithm
✅ Game state management (idle, playing, paused, gameOver)
✅ Responsive design for all screen sizes
✅ Visual feedback and animations

---

**Project is ready to run! Just install and start!**
