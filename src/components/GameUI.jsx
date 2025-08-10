import React from 'react';
import { Play, RotateCcw, SkipForward, Trophy, Target, Zap, Volume2, VolumeX } from 'lucide-react';
import { LEVELS } from '../game/constants';

export const GameHUD = ({ level, score, birds, bestScore, isMuted, toggleMute }) => (
  <div className="fixed top-2 left-2 z-50 flex flex-col gap-1 md:flex-row md:gap-4 md:top-4 md:left-4">
    <div className="bg-black/20 backdrop-blur-md text-white px-2 py-1 md:px-4 md:py-2 rounded-lg md:rounded-xl border border-white/10">
      <div className="flex items-center gap-1 md:gap-2">
        <Target className="w-3 h-3 md:w-4 md:h-4 text-blue-400" />
        <span className="font-semibold text-xs md:text-sm">Level {level}</span>
      </div>
    </div>
    <div className="bg-black/20 backdrop-blur-md text-white px-2 py-1 md:px-4 md:py-2 rounded-lg md:rounded-xl border border-white/10">
      <div className="flex items-center gap-1 md:gap-2">
        <Zap className="w-3 h-3 md:w-4 md:h-4 text-yellow-400" />
        <span className="font-semibold text-xs md:text-sm">{score.toLocaleString()}</span>
      </div>
    </div>
    <div className="bg-black/20 backdrop-blur-md text-white px-2 py-1 md:px-4 md:py-2 rounded-lg md:rounded-xl border border-white/10">
      <div className="flex items-center gap-1 md:gap-2">
        <span className="text-red-400 text-xs md:text-sm">🐦</span>
        <span className="font-semibold text-xs md:text-sm">{birds}</span>
      </div>
    </div>
    <div className="bg-black/20 backdrop-blur-md text-white px-2 py-1 md:px-4 md:py-2 rounded-lg md:rounded-xl border border-white/10">
      <div className="flex items-center gap-1 md:gap-2">
        <Trophy className="w-3 h-3 md:w-4 md:h-4 text-amber-400" />
        <span className="font-semibold text-xs md:text-sm">Best: {bestScore.toLocaleString()}</span>
      </div>
    </div>
    <button
      onClick={toggleMute}
      className="bg-black/20 backdrop-blur-md text-white px-2 py-1 md:px-4 md:py-2 rounded-lg md:rounded-xl border border-white/10 flex items-center justify-center"
      aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
    >
      {isMuted ? (
        <VolumeX className="w-4 h-4 md:w-5 md:h-5 text-white" />
      ) : (
        <Volume2 className="w-4 h-4 md:w-5 md:h-5 text-white" />
      )}
    </button>
  </div>
);

export const GameControls = ({ isMuted, toggleMute }) => (
  <div className="fixed bottom-0 left-0 right-0 bg-gray-900/70 backdrop-blur-md text-white p-2 md:p-3 text-center text-xs md:text-sm z-50">
    <div className="flex flex-col gap-1 md:flex-row md:gap-4 md:justify-center items-center">
      <span>🎯 Touch and drag to aim • Release to shoot</span>
      <span className="hidden md:inline">🔄 Double tap to restart • Long press for next level</span>
      <span className="mt-1 md:mt-0 md:ml-4 text-slate-400">Designed this game by @devjamal</span>
    </div>
  </div>
);

export const LevelCompleteModal = ({ isOpen, level, score, bestScore, isGameComplete, onNext, onRestart }) => {
  if (!isOpen) return null;

  const levelName = level <= LEVELS.length ? LEVELS[level - 1]?.name : 'Final Level';

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-600 rounded-2xl p-8 max-w-md w-full shadow-2xl">
        <div className="text-center">
          <div className="mb-6">
            {isGameComplete ? (
              <div className="text-6xl mb-4">🏆</div>
            ) : (
              <div className="text-6xl mb-4">⭐</div>
            )}
            <h2 className="text-2xl font-bold text-white mb-2">
              {isGameComplete ? 'Game Complete!' : `${levelName} Complete!`}
            </h2>
            {isGameComplete && (
              <p className="text-slate-300 mb-4">
                Congratulations! You've mastered all levels!
              </p>
            )}
          </div>

          <div className="space-y-3 mb-6">
            <div className="bg-slate-800/50 rounded-lg p-3">
              <div className="text-slate-400 text-sm">Score</div>
              <div className="text-white text-xl font-bold">{score.toLocaleString()}</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-3">
              <div className="text-slate-400 text-sm">Best Score</div>
              <div className="text-amber-400 text-xl font-bold">{bestScore.toLocaleString()}</div>
            </div>
          </div>

          <div className="flex gap-3">
            {!isGameComplete && (
              <button
                onClick={onNext}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <SkipForward className="w-4 h-4 inline mr-2" />
                Next Level
              </button>
            )}
            <button
              onClick={onRestart}
              className="flex-1 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <RotateCcw className="w-4 h-4 inline mr-2" />
              {isGameComplete ? 'Play Again' : 'Restart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
