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
