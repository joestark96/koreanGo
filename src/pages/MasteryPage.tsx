import React from 'react';
import { Award, Star, Layers, Zap } from 'lucide-react';
import { Unit, Flashcard, UserProfile } from '../types';

interface MasteryPageProps {
  profile: UserProfile;
  units: Unit[];
  flashcards: Flashcard[];
}

export const MasteryPage: React.FC<MasteryPageProps> = ({ profile, units, flashcards }) => {
  const allNodes = units.flatMap((u) => u.nodes);
  const completedNodes = allNodes.filter((n) => n.stars > 0).length;
  const totalStars = allNodes.reduce((acc, n) => acc + n.stars, 0);
  const maxStars = allNodes.length * 3;
  const masteredCards = flashcards.filter((c) => c.srsLevel >= 2).length;

  return (
    <div className="max-w-2xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <div>
        <h1 className="text-2xl font-black text-gray-800 dark:text-white">
          Maestría en Coreano
        </h1>
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
          Resumen de tu progreso en Sejong Korean y SRS.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 rounded-3xl bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700">
          <Zap className="w-6 h-6 text-yellow-500 mb-2" />
          <p className="text-xs font-extrabold text-gray-400 uppercase">XP Total</p>
          <p className="text-2xl font-black text-gray-800 dark:text-white">{profile.xp}</p>
        </div>

        <div className="p-4 rounded-3xl bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700">
          <Star className="w-6 h-6 text-yellow-400 fill-yellow-400 mb-2" />
          <p className="text-xs font-extrabold text-gray-400 uppercase">Estrellas</p>
          <p className="text-2xl font-black text-gray-800 dark:text-white">
            {totalStars} / {maxStars}
          </p>
        </div>

        <div className="p-4 rounded-3xl bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700">
          <Award className="w-6 h-6 text-duo-green mb-2" />
          <p className="text-xs font-extrabold text-gray-400 uppercase">Lecciones</p>
          <p className="text-2xl font-black text-gray-800 dark:text-white">
            {completedNodes} / {allNodes.length}
          </p>
        </div>

        <div className="p-4 rounded-3xl bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700">
          <Layers className="w-6 h-6 text-sky-500 mb-2" />
          <p className="text-xs font-extrabold text-gray-400 uppercase">SRS Dominadas</p>
          <p className="text-2xl font-black text-gray-800 dark:text-white">
            {masteredCards} / {flashcards.length}
          </p>
        </div>
      </div>
    </div>
  );
};
