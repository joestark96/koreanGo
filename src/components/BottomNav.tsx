import React from 'react';
import { Map, Languages, Layers, BookOpen, Trophy, User } from 'lucide-react';

export type NavTab =
  | 'roadmap'
  | 'hangul'
  | 'flashcards'
  | 'theory'
  | 'vocabulary'
  | 'writing'
  | 'speaking'
  | 'readings'
  | 'topik'
  | 'mastery'
  | 'profile';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
  { id: 'roadmap', label: 'Ruta', icon: <Map className="w-5 h-5" /> },
  { id: 'hangul', label: 'Hangul', icon: <Languages className="w-5 h-5" /> },
  { id: 'flashcards', label: 'SRS', icon: <Layers className="w-5 h-5" /> },
  { id: 'theory', label: 'Teoría', icon: <BookOpen className="w-5 h-5" /> },
  { id: 'topik', label: 'TOPIK', icon: <Trophy className="w-5 h-5" /> },
  { id: 'profile', label: 'Perfil', icon: <User className="w-5 h-5" /> }
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-white dark:bg-[#131f24] border-t-2 border-gray-200 dark:border-gray-800 px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
      <div className="max-w-2xl mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition-all ${
                isActive
                  ? 'bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-400 font-extrabold scale-105'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 font-bold'
              }`}
            >
              {item.icon}
              <span className="text-[11px] mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
