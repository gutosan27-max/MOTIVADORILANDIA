
import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

interface MissionProgressProps {
  total: number;
  completed: number[];
}

export const MissionProgress: React.FC<MissionProgressProps> = ({ total, completed }) => {
  return (
    <div className="grid grid-cols-10 gap-2 mb-8">
      {Array.from({ length: total }).map((_, i) => {
        const day = i + 1;
        const isCompleted = completed.includes(day);
        return (
          <div 
            key={day}
            className={`h-2 rounded-full transition-all duration-500 ${isCompleted ? 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]' : 'bg-slate-700'}`}
            title={`Dia ${day}`}
          />
        );
      })}
    </div>
  );
};
