import React from 'react';
import { Volume2, CheckCircle } from 'lucide-react';
import { theorySections } from '../data/theoryData';
import { sound } from '../services/sound';

interface TheoryPageProps {
  showRomanization: boolean;
}

export const TheoryPage: React.FC<TheoryPageProps> = ({ showRomanization }) => {
  return (
    <div className="max-w-2xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <div>
        <h1 className="text-2xl font-black text-gray-800 dark:text-white">
          Teoría y Gramática Sejong
        </h1>
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
          Guía clara de reglas del Hangul, partículas y conjugación coreana.
        </p>
      </div>

      {theorySections.map((sec) => (
        <article
          key={sec.id}
          className="bg-white dark:bg-gray-800/80 rounded-3xl border-2 border-gray-200 dark:border-gray-700 p-5 space-y-4"
        >
          <div>
            <span className="text-xs font-black uppercase text-sky-600 dark:text-sky-400">
              {sec.koreanSubtitle}
            </span>
            <h2 className="text-lg font-black text-gray-800 dark:text-white mt-0.5">
              {sec.title}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 font-semibold mt-1.5">
              {sec.summary}
            </p>
          </div>

          <ul className="space-y-2">
            {sec.keyPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2 text-sm font-bold text-gray-700 dark:text-gray-200">
                <CheckCircle className="w-4 h-4 text-duo-green shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-700">
            {sec.examples.map((ex, i) => (
              <div
                key={i}
                onClick={() => sound.speakKorean(ex.korean)}
                className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 dark:bg-gray-900/60 cursor-pointer hover:bg-sky-50 dark:hover:bg-sky-900/20 transition-colors"
              >
                <div>
                  <p className="font-extrabold text-gray-800 dark:text-white">{ex.korean}</p>
                  {showRomanization && (
                    <p className="text-xs font-bold text-gray-400">{ex.romanization}</p>
                  )}
                  <p className="text-xs font-bold text-gray-600 dark:text-gray-300 mt-0.5">
                    {ex.spanish}
                  </p>
                </div>
                <Volume2 className="w-4 h-4 text-sky-500 shrink-0" />
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
};
