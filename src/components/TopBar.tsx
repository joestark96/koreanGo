import React from 'react';
import { Flame, Heart, Gem, Zap, Volume2, VolumeX, Moon, Sun } from 'lucide-react';
import { UserProfile } from '../types';

interface TopBarProps {
  profile: UserProfile;
  onToggleSound: () => void;
  onToggleDarkMode: () => void;
  onOpenProfile: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  profile,
  onToggleSound,
  onToggleDarkMode,
  onOpenProfile
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#131f24]/95 backdrop-blur border-b-2 border-gray-200 dark:border-gray-800 px-3 py-2.5">
      <div className="max-w-2xl mx-auto flex items-center justify-between gap-2">
        <button
          onClick={onOpenProfile}
          className="flex items-center gap-2 font-black text-lg tracking-tight text-gray-800 dark:text-white"
        >
          <img src="./tiger.svg" alt="koreanGo" className="w-8 h-8" />
          <span className="hidden sm:inline">koreanGo!</span>
        </button>

        <div className="flex items-center gap-3 sm:gap-4 text-sm font-extrabold">
          <div className="flex items-center gap-1 text-orange-500" title="Racha diaria">
            <Flame className="w-5 h-5 fill-orange-500" />
            <span>{profile.streakDays}</span>
          </div>

          <div className="flex items-center gap-1 text-sky-500" title="Gemas">
            <Gem className="w-5 h-5 fill-sky-400" />
            <span>{profile.gems}</span>
          </div>

          <div className="flex items-center gap-1 text-yellow-500" title="Experiencia XP">
            <Zap className="w-5 h-5 fill-yellow-400" />
            <span>{profile.xp}</span>
          </div>

          <div className="flex items-center gap-1 text-rose-500" title="Vidas">
            <Heart className="w-5 h-5 fill-rose-500" />
            <span>{profile.hearts}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onToggleSound}
            className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
            aria-label="Alternar sonido"
          >
            {profile.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
            aria-label="Alternar tema"
          >
            {profile.darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
