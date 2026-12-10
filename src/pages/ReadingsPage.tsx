import React from 'react';
import { Volume2 } from 'lucide-react';
import { sound } from '../services/sound';

interface ReadingsPageProps {
  showRomanization: boolean;
}

const readings = [
  {
    id: 'r1',
    title: 'En la cafetería de Seúl (서울 카페에서)',
    level: 'TOPIK 1',
    lines: [
      { korean: '안녕하세요! 어서 오세요.', romanization: 'Annyeonghaseyo! Eoseo oseyo.', spanish: '¡Hola! Bienvenido.' },
      { korean: '아이스 아메리카노 한 잔 주세요.', romanization: 'Aiseu amerikano han jan juseyo.', spanish: 'Un americano helado, por favor.' },
      { korean: '네, 사천 원이에요.', romanization: 'Ne, sacheon wonieyo.', spanish: 'Sí, son 4,000 wones.' },
      { korean: '감사합니다!', romanization: 'Gamsahamnida!', spanish: '¡Muchas gracias!' }
    ]
  },
  {
    id: 'r2',
    title: 'Mi fin de semana (주말 계획)',
    level: 'Sejong 2',
    lines: [
      { korean: '어제 친구를 만났어요.', romanization: 'Eoje chingureul mannasseoyo.', spanish: 'Ayer me reuní con un amigo.' },
      { korean: '같이 비빔밥을 먹었어요.', romanization: 'Gachi bibimbabeul meogeosseoyo.', spanish: 'Comimos bibimbap juntos.' },
      { korean: '내일은 도서관에서 공부할 거예요.', romanization: 'Naeireun doseogwaneseo gongbuhal geoyeyo.', spanish: 'Mañana voy a estudiar en la biblioteca.' }
    ]
  }
];

export const ReadingsPage: React.FC<ReadingsPageProps> = ({ showRomanization }) => {
  return (
    <div className="max-w-2xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <div>
        <h1 className="text-2xl font-black text-gray-800 dark:text-white">Lecturas (읽기)</h1>
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
          Diálogos y textos breves con audio línea por línea.
        </p>
      </div>

      {readings.map((story) => (
        <div
          key={story.id}
          className="bg-white dark:bg-gray-800 rounded-3xl border-2 border-gray-200 dark:border-gray-700 p-5 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-gray-800 dark:text-white">{story.title}</h2>
            <span className="text-xs font-black px-2.5 py-1 rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300">
              {story.level}
            </span>
          </div>

          <div className="space-y-2.5">
            {story.lines.map((line, i) => (
              <div
                key={i}
                onClick={() => sound.speakKorean(line.korean)}
                className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-900/60 flex items-center justify-between gap-3 cursor-pointer hover:bg-sky-50 dark:hover:bg-sky-900/20"
              >
                <div>
                  <p className="font-extrabold text-gray-800 dark:text-white">{line.korean}</p>
                  {showRomanization && (
                    <p className="text-xs font-bold text-gray-400">{line.romanization}</p>
                  )}
                  <p className="text-xs font-bold text-gray-600 dark:text-gray-300 mt-0.5">
                    {line.spanish}
                  </p>
                </div>
                <Volume2 className="w-4 h-4 text-sky-500 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
