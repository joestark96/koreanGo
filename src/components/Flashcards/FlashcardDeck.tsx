import React, { useState } from 'react';
import { Volume2, RotateCw } from 'lucide-react';
import { Flashcard } from '../../types';
import { sound } from '../../services/sound';

interface FlashcardDeckProps {
  cards: Flashcard[];
  showRomanization: boolean;
  onRate: (cardId: string, quality: 1 | 2 | 4 | 7) => void;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({
  cards,
  showRomanization,
  onRate
}) => {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (cards.length === 0) {
    return (
      <div className="text-center py-12 px-6 bg-white dark:bg-gray-800/60 rounded-3xl border-2 border-gray-200 dark:border-gray-700">
        <p className="text-4xl mb-3">🎉</p>
        <h3 className="text-xl font-black text-gray-800 dark:text-white">
          ¡No hay tarjetas pendientes!
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 font-bold mt-1">
          Has repasado todas las tarjetas de esta categoría por hoy.
        </p>
      </div>
    );
  }

  const card = cards[index % cards.length];

  const handleRate = (days: 1 | 2 | 4 | 7) => {
    sound.playClick();
    onRate(card.id, days);
    setFlipped(false);
    setIndex((i) => (i + 1 >= cards.length ? 0 : i + 1));
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center text-xs font-extrabold text-gray-500 dark:text-gray-400">
        <span>
          Tarjeta {(index % cards.length) + 1} de {cards.length}
        </span>
        <span className="uppercase px-2.5 py-1 rounded-full bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300">
          Nivel SRS: {card.srsLevel}
        </span>
      </div>

      {/* Card */}
      <div
        onClick={() => {
          setFlipped((f) => !f);
          sound.playClick();
        }}
        className="cursor-pointer bg-white dark:bg-gray-800 rounded-3xl border-2 border-b-[6px] border-gray-200 dark:border-gray-700 p-8 min-h-[260px] flex flex-col items-center justify-center text-center shadow-sm transition-all hover:border-sky-300"
      >
        {!flipped ? (
          <>
            <p className="text-5xl sm:text-6xl font-black text-gray-800 dark:text-white mb-4">
              {card.korean}
            </p>
            {showRomanization && (
              <p className="text-base font-bold text-gray-400 mb-4">{card.romanization}</p>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                sound.speakKorean(card.korean);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 font-extrabold text-sm"
            >
              <Volume2 className="w-4 h-4" />
              Escuchar
            </button>
            <p className="mt-6 text-xs font-bold text-gray-400 flex items-center gap-1">
              <RotateCw className="w-3.5 h-3.5" /> Toca para voltear
            </p>
          </>
        ) : (
          <>
            <p className="text-2xl font-black text-duo-green mb-2">{card.spanish}</p>
            <p className="text-lg font-extrabold text-gray-700 dark:text-gray-200 mb-1">
              {card.korean} ({card.romanization})
            </p>
            {card.pronunciationNote && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 max-w-sm">
                💡 {card.pronunciationNote}
              </p>
            )}
            {card.exampleSentence && (
              <div className="mt-4 p-3 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 w-full max-w-sm">
                <p className="font-extrabold text-sm text-gray-800 dark:text-gray-100">
                  {card.exampleSentence}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {card.exampleTranslation}
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* SRS Rating Buttons */}
      {flipped && (
        <div className="grid grid-cols-4 gap-2 animate-fade-in">
          <button
            onClick={() => handleRate(1)}
            className="py-3 rounded-2xl bg-rose-500 border-b-4 border-rose-700 text-white font-black text-xs active:border-b-0 active:translate-y-1"
          >
            Repetir
            <span className="block font-bold opacity-80">1d</span>
          </button>
          <button
            onClick={() => handleRate(2)}
            className="py-3 rounded-2xl bg-orange-500 border-b-4 border-orange-700 text-white font-black text-xs active:border-b-0 active:translate-y-1"
          >
            Difícil
            <span className="block font-bold opacity-80">2d</span>
          </button>
          <button
            onClick={() => handleRate(4)}
            className="py-3 rounded-2xl bg-sky-500 border-b-4 border-sky-700 text-white font-black text-xs active:border-b-0 active:translate-y-1"
          >
            Bien
            <span className="block font-bold opacity-80">4d</span>
          </button>
          <button
            onClick={() => handleRate(7)}
            className="py-3 rounded-2xl bg-duo-green border-b-4 border-duo-green-dark text-white font-black text-xs active:border-b-0 active:translate-y-1"
          >
            Fácil
            <span className="block font-bold opacity-80">7d</span>
          </button>
        </div>
      )}
    </div>
  );
};
