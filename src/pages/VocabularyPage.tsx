import React, { useState, useMemo } from 'react';
import { Search, Volume2 } from 'lucide-react';
import { vocabularyList } from '../data/vocabularyData';
import { sound } from '../services/sound';

interface VocabularyPageProps {
  showRomanization: boolean;
}

export const VocabularyPage: React.FC<VocabularyPageProps> = ({ showRomanization }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');

  const filtered = useMemo(() => {
    return vocabularyList.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        item.korean.includes(q) ||
        item.romanization.toLowerCase().includes(q) ||
        item.spanish.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const cats = [
    'all',
    'saludos',
    'personas',
    'familia',
    'objetos',
    'comida',
    'verbos',
    'adjetivos',
    'lugares',
    'tiempo',
    'transporte',
    'salud',
    'topik'
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 pt-5 pb-28 space-y-4">
      <div>
        <h1 className="text-2xl font-black text-gray-800 dark:text-white">Vocabulario</h1>
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
          Glosario esencial de Sejong Korean y TOPIK.
        </p>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar en coreano, romanización o español..."
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 font-bold text-sm text-gray-800 dark:text-white outline-none focus:border-sky-400"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-extrabold capitalize border-2 ${
              category === c
                ? 'bg-sky-500 border-sky-600 text-white'
                : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300'
            }`}
          >
            {c === 'all' ? 'Todos' : c}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => sound.speakKorean(item.korean)}
            className="p-4 rounded-2xl bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 flex items-center justify-between cursor-pointer hover:border-sky-400 transition-all"
          >
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-gray-800 dark:text-white">
                  {item.korean}
                </span>
                {showRomanization && (
                  <span className="text-xs font-bold text-gray-400">{item.romanization}</span>
                )}
              </div>
              <p className="text-sm font-bold text-duo-green">{item.spanish}</p>
              {item.example && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.example}</p>
              )}
            </div>
            <Volume2 className="w-5 h-5 text-sky-500 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
