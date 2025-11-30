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
