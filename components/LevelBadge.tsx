
import React from 'react';
import { Trophy } from 'lucide-react';
import { Level } from '../types';
import { LEVEL_THRESHOLDS } from '../constants';

interface LevelBadgeProps {
  points: number;
  currentLevel: Level;
}

export const LevelBadge: React.FC<LevelBadgeProps> = ({ points, currentLevel }) => {
  const currentThreshold = LEVEL_THRESHOLDS.find(t => t.level === currentLevel);
  const nextLevelIndex = LEVEL_THRESHOLDS.findIndex(t => t.level === currentLevel) + 1;
  const nextThreshold = nextLevelIndex < LEVEL_THRESHOLDS.length ? LEVEL_THRESHOLDS[nextLevelIndex] : null;

  const progress = nextThreshold 
    ? ((points - currentThreshold!.min) / (nextThreshold.min - currentThreshold!.min)) * 100 
    : 100;

  return (
    <div className="glass p-4 rounded-2xl border-l-4 border-yellow-500">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Trophy className="text-yellow-500 w-5 h-5" />
          <span className="font-bold text-sm tracking-wide uppercase text-slate-300">Nível Atual</span>
        </div>
        <span className="text-yellow-500 font-extrabold text-lg">{currentLevel}</span>
      </div>
      <div className="w-full bg-slate-800 rounded-full h-2 mt-3">
        <div 
          className="bg-yellow-500 h-2 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.4)] transition-all duration-700"
          style={{ width: `${Math.min(100, progress)}%` }}
        />
      </div>
      {nextThreshold && (
        <p className="text-[10px] text-slate-400 mt-2 text-right">
          {nextThreshold.min - points} pontos para {nextThreshold.level}
        </p>
      )}
    </div>
  );
};
