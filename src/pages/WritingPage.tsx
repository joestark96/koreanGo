import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { basicConsonants, basicVowels } from '../data/hangulTableData';
import { StrokePracticeCanvas } from '../components/Hangul/StrokePracticeCanvas';
import { sound } from '../services/sound';

const practiceItems = [...basicConsonants.slice(0, 7), ...basicVowels.slice(0, 6)];

export const WritingPage: React.FC = () => {
  const [selected, setSelected] = useState(practiceItems[0]);

  return (
    <div className="max-w-2xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <div>
        <h1 className="text-2xl font-black text-gray-800 dark:text-white">
          Práctica de Escritura (쓰기)
        </h1>
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
          Dibuja cada carácter Hangul siguiendo la guía de trazos.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-none pb-2">
        {practiceItems.map((item) => (
          <button
            key={item.jamo}
            onClick={() => {
              setSelected(item);
              sound.speakKorean(item.syllableExample);
            }}
            className={`shrink-0 w-12 h-12 rounded-2xl font-black text-xl border-2 border-b-4 transition-all ${
              selected.jamo === item.jamo
                ? 'bg-sky-500 border-sky-700 text-white'
                : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white'
            }`}
          >
            {item.jamo}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800/80 rounded-3xl border-2 border-gray-200 dark:border-gray-700 p-6 flex flex-col items-center space-y-4">
        <div className="flex items-center gap-3">
          <div className="text-center">
            <h2 className="text-xl font-black text-gray-800 dark:text-white">{selected.name}</h2>
            <p className="text-xs font-bold text-gray-400">
              Sonido: {selected.romanization} · Trazos: {selected.strokeCount}
            </p>
          </div>
          <button
            onClick={() => sound.speakKorean(selected.syllableExample)}
            className="p-2.5 rounded-xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        <StrokePracticeCanvas character={selected.jamo} />
      </div>
    </div>
  );
};
