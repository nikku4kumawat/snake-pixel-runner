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
