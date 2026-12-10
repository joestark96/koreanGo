import React from 'react';
import { Lock, Star, Check } from 'lucide-react';
import { LessonNode } from '../../types';

interface RoadmapNodeProps {
  node: LessonNode;
  index: number;
  onStart: (node: LessonNode) => void;
}

const colorMap = {
  green: 'bg-duo-green border-duo-green-dark text-white',
  blue: 'bg-duo-blue border-duo-blue-dark text-white',
  orange: 'bg-duo-orange border-duo-orange-dark text-white',
  purple: 'bg-duo-purple border-duo-purple-dark text-white',
  red: 'bg-duo-red border-duo-red-dark text-white'
};

export const RoadmapNode: React.FC<RoadmapNodeProps> = ({ node, index, onStart }) => {
  // Serpentine horizontal offset
  const offsets = [0, 36, 52, 36, 0, -36, -52, -36];
  const offsetX = offsets[index % offsets.length];
  const isCompleted = node.stars > 0;

  return (
    <div
      className="flex flex-col items-center my-4 transition-transform"
      style={{ transform: `translateX(${offsetX}px)` }}
    >
      <div className="relative">
        <button
          disabled={!node.unlocked}
          onClick={() => onStart(node)}
          className={`w-20 h-20 rounded-full flex flex-col items-center justify-center border-b-[6px] transition-all shadow-md ${
            node.unlocked
              ? `${colorMap[node.color]} active:border-b-0 active:translate-y-1.5 cursor-pointer hover:brightness-105`
              : 'bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-800 text-gray-400 cursor-not-allowed'
          }`}
        >
          {!node.unlocked ? (
            <Lock className="w-7 h-7" />
          ) : isCompleted ? (
            <Check className="w-8 h-8 stroke-[3]" />
          ) : (
            <span className="text-3xl">{node.icon}</span>
          )}
        </button>

        {node.unlocked && (
          <div className="flex justify-center gap-0.5 -mt-2">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-4 h-4 ${
                  s <= node.stars
                    ? 'text-yellow-400 fill-yellow-400 drop-shadow'
                    : 'text-gray-300 dark:text-gray-600 fill-gray-300 dark:fill-gray-600'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-1.5 text-center max-w-[160px]">
        <p className="font-extrabold text-sm text-gray-800 dark:text-gray-100 leading-tight">
          {node.title}
        </p>
        <p className="text-xs font-bold text-gray-500 dark:text-gray-400">
          {node.koreanTitle}
        </p>
      </div>
    </div>
  );
};
