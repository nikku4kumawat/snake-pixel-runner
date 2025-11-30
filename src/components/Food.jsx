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
