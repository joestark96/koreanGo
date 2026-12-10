import React, { useState } from 'react';
import { Volume2, X } from 'lucide-react';
import {
  basicConsonants,
  doubleConsonants,
  basicVowels,
  compoundVowels,
  HangulChar
} from '../data/hangulTableData';
import { sound } from '../services/sound';
import { StrokePracticeCanvas } from '../components/Hangul/StrokePracticeCanvas';

type HangulTab = 'consonants' | 'vowels';

export const HangulPage: React.FC = () => {
  const [tab, setTab] = useState<HangulTab>('consonants');
  const [selectedChar, setSelectedChar] = useState<HangulChar | null>(null);

  const handleSelect = (item: HangulChar) => {
    sound.speakKorean(item.syllableExample);
    setSelectedChar(item);
  };

  const renderGrid = (items: HangulChar[], title: string) => (
    <div className="mb-6">
      <h3 className="text-sm font-black uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
        {title}
      </h3>
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
        {items.map((item) => (
          <button
            key={item.jamo}
            onClick={() => handleSelect(item)}
            className="p-3 rounded-2xl bg-white dark:bg-gray-800 border-2 border-b-4 border-gray-200 dark:border-gray-700 hover:border-sky-400 active:border-b-0 active:translate-y-1 transition-all flex flex-col items-center"
          >
            <span className="text-3xl font-black text-gray-800 dark:text-white">
              {item.jamo}
            </span>
            <span className="text-xs font-extrabold text-sky-600 dark:text-sky-400 mt-1">
              {item.romanization}
            </span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 pt-5 pb-28">
      <div className="mb-5">
        <h1 className="text-2xl font-black text-gray-800 dark:text-white">
          Tabla Interactiva de Hangul (한글)
        </h1>
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
          Toca cualquier letra para escuchar su sonido y practicar su trazo.
        </p>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-2 p-1.5 bg-gray-200 dark:bg-gray-800 rounded-2xl mb-6">
        <button
          onClick={() => setTab('consonants')}
          className={`py-2.5 rounded-xl font-black text-sm transition-all ${
            tab === 'consonants'
              ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          Consonantes (자음)
        </button>
        <button
          onClick={() => setTab('vowels')}
          className={`py-2.5 rounded-xl font-black text-sm transition-all ${
            tab === 'vowels'
              ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          Vocales (모음)
        </button>
      </div>

      {tab === 'consonants' ? (
        <>
          {renderGrid(basicConsonants, '14 Consonantes Básicas')}
          {renderGrid(doubleConsonants, '5 Consonantes Dobles (Tensas)')}
        </>
      ) : (
        <>
          {renderGrid(basicVowels, '10 Vocales Básicas')}
          {renderGrid(compoundVowels, '11 Vocales Compuestas')}
        </>
      )}

      {/* Detail & Stroke Practice Modal */}
      {selectedChar && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1a2830] rounded-3xl max-w-md w-full p-6 border-2 border-gray-200 dark:border-gray-700 shadow-xl animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-black text-gray-800 dark:text-white">
                  {selectedChar.name}
                </h3>
                <p className="text-xs font-bold text-sky-600 dark:text-sky-400">
                  Romanización: {selectedChar.romanization} · Trazos: {selectedChar.strokeCount}
                </p>
              </div>
              <button
                onClick={() => setSelectedChar(null)}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-sky-50 dark:bg-sky-900/30 mb-4">
              <div>
                <p className="text-xs font-extrabold text-gray-500 dark:text-gray-400">
                  Ejemplo en sílaba: <strong className="text-lg text-gray-800 dark:text-white">{selectedChar.syllableExample}</strong>
                </p>
                <p className="text-xs font-bold text-gray-600 dark:text-gray-300 mt-0.5">
                  {selectedChar.pronunciationTip}
                </p>
              </div>
              <button
                onClick={() => sound.speakKorean(selectedChar.syllableExample)}
                className="p-3 rounded-xl bg-duo-blue text-white shrink-0"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <StrokePracticeCanvas character={selectedChar.jamo} />
          </div>
        </div>
      )}
    </div>
  );
};
