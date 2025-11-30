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
