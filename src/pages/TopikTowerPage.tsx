import React, { useState } from 'react';
import { Trophy, Volume2, CheckCircle2, XCircle } from 'lucide-react';
import { topikTowerFloors, TopikFloor } from '../data/topikTowerData';
import { sound } from '../services/sound';

interface TopikTowerPageProps {
  onEarnXp: (xp: number) => void;
}

export const TopikTowerPage: React.FC<TopikTowerPageProps> = ({ onEarnXp }) => {
  const [activeFloor, setActiveFloor] = useState<TopikFloor | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const startFloor = (floor: TopikFloor) => {
    setActiveFloor(floor);
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  if (activeFloor) {
    const q = activeFloor.questions[qIndex];

    const handleAnswer = (idx: number) => {
      if (selected !== null) return;
      setSelected(idx);
      if (idx === q.correctIndex) {
        sound.playCorrect();
        setScore((s) => s + 1);
      } else {
        sound.playWrong();
      }
    };

    const handleNext = () => {
      if (qIndex + 1 >= activeFloor.questions.length) {
        onEarnXp(score * 15 + 10);
        setDone(true);
      } else {
        setQIndex((i) => i + 1);
        setSelected(null);
      }
    };

    if (done) {
      return (
        <div className="max-w-2xl mx-auto px-4 pt-10 pb-28 text-center">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-gray-800 dark:text-white mb-2">
            Desafío {activeFloor.level} completado
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-bold mb-6">
            Aciertos: {score} / {activeFloor.questions.length} (+{score * 15 + 10} XP)
          </p>
          <button
            onClick={() => setActiveFloor(null)}
            className="px-6 py-3 rounded-2xl bg-duo-blue border-b-4 border-duo-blue-dark text-white font-black"
          >
            Volver a la Torre TOPIK
          </button>
        </div>
      );
    }

    return (
      <div className="max-w-2xl mx-auto px-4 pt-5 pb-28 space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300">
            {activeFloor.level} · Pregunta {qIndex + 1}/{activeFloor.questions.length}
          </span>
          <button
            onClick={() => setActiveFloor(null)}
            className="text-sm font-extrabold text-gray-500 hover:text-gray-800 dark:hover:text-white"
          >
            Salir
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl border-2 border-gray-200 dark:border-gray-700 p-5 space-y-4">
          <h3 className="text-lg font-black text-gray-800 dark:text-white">{q.prompt}</h3>
          {q.koreanText && (
            <button
              onClick={() => sound.speakKorean(q.koreanText!)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 text-xs font-extrabold"
            >
              <Volume2 className="w-4 h-4" /> Escuchar
            </button>
          )}

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const isChosen = selected === idx;
              const isRight = idx === q.correctIndex;
              let style =
                'bg-white dark:bg-gray-900/50 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white';
              if (selected !== null) {
                if (isRight) style = 'bg-green-100 dark:bg-green-900/40 border-green-500 text-green-700 dark:text-green-300';
                else if (isChosen) style = 'bg-rose-100 dark:bg-rose-900/40 border-rose-500 text-rose-700 dark:text-rose-300';
              }
              return (
                <button
                  key={idx}
                  disabled={selected !== null}
                  onClick={() => handleAnswer(idx)}
                  className={`w-full p-4 rounded-2xl border-2 border-b-4 text-left font-extrabold transition-all ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/70 space-y-3">
              <div className="flex items-center gap-2 font-black text-sm">
                {selected === q.correctIndex ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="text-green-600 dark:text-green-400">¡Correcto!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-500" />
                    <span className="text-rose-600 dark:text-rose-400">Incorrecto</span>
                  </>
                )}
              </div>
              <p className="text-xs font-bold text-gray-600 dark:text-gray-300">{q.explanation}</p>
              <button
                onClick={handleNext}
                className="w-full py-3 rounded-xl bg-duo-green border-b-4 border-duo-green-dark text-white font-black"
              >
                SIGUIENTE
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pt-5 pb-28 space-y-4">
      <div>
        <h1 className="text-2xl font-black text-gray-800 dark:text-white">
          Torre TOPIK (한국어 능력시험)
        </h1>
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
          Pon a prueba tu nivel con simulacros rápidos estilo TOPIK I y II.
        </p>
      </div>

      {topikTowerFloors.map((floor) => (
        <div
          key={floor.level}
          className={`rounded-3xl bg-gradient-to-r ${floor.color} p-5 text-white shadow-md flex items-center justify-between gap-4`}
        >
          <div>
            <span className="text-xs font-black uppercase bg-black/20 px-2.5 py-1 rounded-full">
              {floor.subtitle}
            </span>
            <h2 className="text-lg font-black mt-2">{floor.title}</h2>
            <p className="text-xs font-bold opacity-90 mt-0.5">{floor.description}</p>
          </div>
          <button
            onClick={() => startFloor(floor)}
            className="shrink-0 px-4 py-2.5 rounded-2xl bg-white text-gray-900 font-black text-sm shadow active:scale-95 transition-transform"
          >
            Retar
          </button>
        </div>
      ))}
    </div>
  );
};
