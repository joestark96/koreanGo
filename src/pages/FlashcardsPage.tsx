import React, { useState, useMemo } from 'react';
import { Flashcard, FlashcardCategory } from '../types';
import { FlashcardDeck } from '../components/Flashcards/FlashcardDeck';

interface FlashcardsPageProps {
  flashcards: Flashcard[];
  showRomanization: boolean;
  onRateCard: (cardId: string, days: 1 | 2 | 4 | 7) => void;
}

const categories: { id: 'all' | FlashcardCategory; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'consonants', label: 'Consonantes' },
  { id: 'vowels', label: 'Vocales' },
  { id: 'vocabulary', label: 'Vocabulario' },
  { id: 'phrases', label: 'Frases' },
  { id: 'topik', label: 'TOPIK' }
];

export const FlashcardsPage: React.FC<FlashcardsPageProps> = ({
  flashcards,
  showRomanization,
  onRateCard
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | FlashcardCategory>('all');
  const [onlyDue, setOnlyDue] = useState(false);

  const filteredCards = useMemo(() => {
    const now = new Date();
    return flashcards.filter((c) => {
      if (selectedCategory !== 'all' && c.category !== selectedCategory) return false;
      if (onlyDue && new Date(c.nextReviewDate) > now) return false;
      return true;
    });
  }, [flashcards, selectedCategory, onlyDue]);

  return (
    <div className="max-w-2xl mx-auto px-4 pt-5 pb-28">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-black text-gray-800 dark:text-white">
            Flashcards SRS
          </h1>
          <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
            Repetición espaciada para memorizar Hangul y vocabulario.
          </p>
        </div>
        <button
          onClick={() => setOnlyDue((v) => !v)}
          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 transition-all ${
            onlyDue
              ? 'bg-duo-green text-white border-duo-green-dark'
              : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700'
          }`}
        >
          {onlyDue ? 'Solo pendientes' : 'Mostrar todas'}
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-none pb-3 mb-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-extrabold border-2 transition-all ${
              selectedCategory === cat.id
                ? 'bg-sky-500 border-sky-600 text-white'
                : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <FlashcardDeck
        cards={filteredCards}
        showRomanization={showRomanization}
        onRate={onRateCard}
      />
    </div>
  );
};
