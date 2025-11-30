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
