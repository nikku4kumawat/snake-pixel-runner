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
