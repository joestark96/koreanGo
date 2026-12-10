import React, { useState, useEffect, useMemo } from 'react';
import { X, Volume2, Heart, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { LessonNode, Exercise } from '../../types';
import { sound } from '../../services/sound';

interface QuizModalProps {
  node: LessonNode;
  hearts: number;
  showRomanization: boolean;
  onLoseHeart: () => void;
  onComplete: (nodeId: string, stars: number, xpEarned: number, score: number, total: number) => void;
  onClose: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  node,
  hearts,
  showRomanization,
  onLoseHeart,
  onComplete,
  onClose
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [wrongPairFlash, setWrongPairFlash] = useState<string | null>(null);

  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);

  const exercise: Exercise | undefined = node.exercises[currentIndex];
  const progressPct = Math.round(((currentIndex + (status !== 'idle' ? 1 : 0)) / node.exercises.length) * 100);

  const shuffledRightPairs = useMemo(() => {
    if (!exercise?.pairs) return [];
    return [...exercise.pairs].sort(() => Math.random() - 0.5);
  }, [exercise]);

  useEffect(() => {
    if (exercise?.koreanVoiceText) {
      sound.speakKorean(exercise.koreanVoiceText);
    }
  }, [currentIndex, exercise]);

  if (finished) {
    const total = node.exercises.length;
    const score = Math.max(0, total - mistakes);
    const stars = mistakes === 0 ? 3 : mistakes === 1 ? 2 : 1;
    const xpEarned = 20 + stars * 10;

    return (
      <div className="fixed inset-0 z-50 bg-white dark:bg-[#131f24] flex flex-col items-center justify-center p-6 text-center animate-fade-in">
        <div className="w-24 h-24 rounded-full bg-yellow-100 dark:bg-yellow-900/40 flex items-center justify-center mb-5">
          <Sparkles className="w-12 h-12 text-yellow-500" />
        </div>
        <h2 className="text-3xl font-black text-gray-800 dark:text-white mb-2">
          ¡Lección completada!
        </h2>
        <p className="text-gray-500 dark:text-gray-400 font-bold mb-6">
          {node.title} ({node.koreanTitle})
        </p>

        <div className="grid grid-cols-2 gap-4 w-full max-w-xs mb-8">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-300 dark:border-yellow-700 rounded-2xl p-4">
            <p className="text-xs font-extrabold text-yellow-600 uppercase">XP Ganada</p>
            <p className="text-2xl font-black text-yellow-500">+{xpEarned}</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-300 dark:border-green-700 rounded-2xl p-4">
            <p className="text-xs font-extrabold text-green-600 uppercase">Precisión</p>
            <p className="text-2xl font-black text-green-500">
              {Math.round((score / total) * 100)}%
            </p>
          </div>
        </div>

        <button
          onClick={() => onComplete(node.id, stars, xpEarned, score, total)}
          className="w-full max-w-xs py-4 rounded-2xl bg-duo-green border-b-4 border-duo-green-dark text-white font-black text-lg active:border-b-0 active:translate-y-1 transition-all"
        >
          CONTINUAR
        </button>
      </div>
    );
  }

  if (!exercise) return null;

  const resetExerciseState = () => {
    setSelectedOptionId(null);
    setSelectedWords([]);
    setMatchedPairIds([]);
    setSelectedLeftId(null);
    setWrongPairFlash(null);
    setStatus('idle');
  };

  const handleCheck = () => {
    if (exercise.type === 'dialogue-reading') {
      sound.playCorrect();
      setStatus('correct');
      return;
    }

    let isCorrect = false;
    if (exercise.type === 'multiple-choice' || exercise.type === 'listening') {
      isCorrect = selectedOptionId === exercise.correctAnswerId;
    } else if (exercise.type === 'word-order' && exercise.correctSentence) {
      isCorrect =
        selectedWords.length === exercise.correctSentence.length &&
        selectedWords.every((w, i) => w === exercise.correctSentence![i]);
    } else if (exercise.type === 'match-pairs' && exercise.pairs) {
      isCorrect = matchedPairIds.length === exercise.pairs.length;
    }

    if (isCorrect) {
      sound.playCorrect();
      setStatus('correct');
    } else {
      sound.playWrong();
      setMistakes((m) => m + 1);
      onLoseHeart();
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= node.exercises.length) {
      sound.playLevelUp();
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      resetExerciseState();
    }
  };

  const handlePairClick = (side: 'left' | 'right', id: string, textToSpeak?: string) => {
    if (matchedPairIds.includes(id) || status !== 'idle') return;
    if (textToSpeak) sound.speakKorean(textToSpeak);

    if (side === 'left') {
      setSelectedLeftId(id);
    } else if (selectedLeftId) {
      if (selectedLeftId === id) {
        const next = [...matchedPairIds, id];
        setMatchedPairIds(next);
        setSelectedLeftId(null);
        sound.playCorrect();
        if (exercise.pairs && next.length === exercise.pairs.length) {
          setStatus('correct');
        }
      } else {
        sound.playWrong();
        setWrongPairFlash(id);
        setSelectedLeftId(null);
        setTimeout(() => setWrongPairFlash(null), 500);
      }
    }
  };

  const canCheck =
    exercise.type === 'dialogue-reading' ||
    ((exercise.type === 'multiple-choice' || exercise.type === 'listening') && !!selectedOptionId) ||
    (exercise.type === 'word-order' && selectedWords.length > 0);

  return (
    <div className="fixed inset-0 z-50 bg-white dark:bg-[#131f24] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-800 max-w-2xl w-full mx-auto">
        <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-800 dark:hover:text-white">
          <X className="w-6 h-6" />
        </button>
        <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-duo-green transition-all duration-300 rounded-full"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="flex items-center gap-1 text-rose-500 font-black">
          <Heart className="w-5 h-5 fill-rose-500" />
          <span>{hearts}</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-4 py-6 max-w-2xl w-full mx-auto">
        <h2 className="text-xl sm:text-2xl font-black text-gray-800 dark:text-white mb-4">
          {exercise.prompt}
        </h2>

        {exercise.koreanVoiceText && (
          <button
            onClick={() => sound.speakKorean(exercise.koreanVoiceText!)}
            className="mb-6 inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 font-extrabold border-b-4 border-sky-200 dark:border-sky-800 active:border-b-0 active:translate-y-1 transition-all"
          >
            <Volume2 className="w-5 h-5" />
            <span>Escuchar pronunciación</span>
          </button>
        )}

        {/* Multiple choice / Listening */}
        {(exercise.type === 'multiple-choice' || exercise.type === 'listening') && exercise.options && (
          <div className="grid grid-cols-1 gap-3">
            {exercise.options.map((opt) => {
              const isSelected = selectedOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  disabled={status !== 'idle'}
                  onClick={() => {
                    setSelectedOptionId(opt.id);
                    sound.playClick();
                  }}
                  className={`p-4 rounded-2xl border-2 border-b-4 text-left font-extrabold transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/30 text-sky-700 dark:text-sky-200'
                      : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/60 text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <span className="text-lg">{opt.text}</span>
                  {showRomanization && opt.romanization && (
                    <span className="text-xs font-bold text-gray-400">{opt.romanization}</span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Word Order */}
        {exercise.type === 'word-order' && exercise.wordBank && (
          <div className="space-y-6">
            <div className="min-h-[72px] p-4 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-wrap gap-2 items-center bg-gray-50 dark:bg-gray-800/40">
              {selectedWords.length === 0 ? (
                <span className="text-gray-400 font-bold text-sm">
                  Toca las palabras abajo para construir la oración...
                </span>
              ) : (
                selectedWords.map((word, idx) => (
                  <button
                    key={`${word}-${idx}`}
                    disabled={status !== 'idle'}
                    onClick={() => setSelectedWords((prev) => prev.filter((_, i) => i !== idx))}
                    className="px-4 py-2 rounded-xl bg-white dark:bg-gray-700 border-2 border-b-4 border-gray-200 dark:border-gray-600 font-extrabold text-gray-800 dark:text-white"
                  >
                    {word}
                  </button>
                ))
              )}
            </div>

            <div className="flex flex-wrap gap-2.5 justify-center">
              {exercise.wordBank.map((word, idx) => {
                const used = selectedWords.includes(word);
                return (
                  <button
                    key={`${word}-${idx}`}
                    disabled={used || status !== 'idle'}
                    onClick={() => {
                      sound.speakKorean(word);
                      setSelectedWords((prev) => [...prev, word]);
                    }}
                    className={`px-4 py-2.5 rounded-xl border-2 border-b-4 font-extrabold transition-all ${
                      used
                        ? 'bg-gray-200 dark:bg-gray-800 border-gray-200 dark:border-gray-800 text-transparent cursor-default'
                        : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white active:border-b-2 active:translate-y-0.5'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Match Pairs */}
        {exercise.type === 'match-pairs' && exercise.pairs && (
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2.5">
              {exercise.pairs.map((p) => {
                const matched = matchedPairIds.includes(p.id);
                const selected = selectedLeftId === p.id;
                return (
                  <button
                    key={`l-${p.id}`}
                    disabled={matched}
                    onClick={() => handlePairClick('left', p.id, p.left)}
                    className={`w-full p-3.5 rounded-2xl border-2 border-b-4 font-extrabold text-center transition-all ${
                      matched
                        ? 'bg-green-100 dark:bg-green-900/30 border-green-400 text-green-600 opacity-60'
                        : selected
                        ? 'bg-sky-100 dark:bg-sky-900/40 border-sky-500 text-sky-700 dark:text-sky-200'
                        : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white'
                    }`}
                  >
                    <div className="text-lg">{p.left}</div>
                    {showRomanization && p.leftSub && (
                      <div className="text-xs text-gray-400">{p.leftSub}</div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              {shuffledRightPairs.map((p) => {
                const matched = matchedPairIds.includes(p.id);
                const isWrong = wrongPairFlash === p.id;
                return (
                  <button
                    key={`r-${p.id}`}
                    disabled={matched}
                    onClick={() => handlePairClick('right', p.id)}
                    className={`w-full p-3.5 rounded-2xl border-2 border-b-4 font-extrabold text-center transition-all flex items-center justify-center min-h-[60px] ${
                      matched
                        ? 'bg-green-100 dark:bg-green-900/30 border-green-400 text-green-600 opacity-60'
                        : isWrong
                        ? 'bg-rose-100 border-rose-500 text-rose-600'
                        : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white'
                    }`}
                  >
                    {p.right}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Dialogue Reading */}
        {exercise.type === 'dialogue-reading' && exercise.dialogueLines && (
          <div className="space-y-3">
            {exercise.dialogueContext && (
              <p className="text-sm text-gray-500 dark:text-gray-400 font-bold mb-2">
                {exercise.dialogueContext}
              </p>
            )}
            {exercise.dialogueLines.map((line, i) => (
              <div
                key={i}
                onClick={() => sound.speakKorean(line.audioText)}
                className="p-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 cursor-pointer hover:border-sky-400 transition-all"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-black uppercase text-sky-600 dark:text-sky-400">
                    {line.speaker}
                  </span>
                  <Volume2 className="w-4 h-4 text-sky-500" />
                </div>
                <p className="text-lg font-extrabold text-gray-800 dark:text-white">{line.korean}</p>
                {showRomanization && line.romanization && (
                  <p className="text-xs text-gray-400 font-bold">{line.romanization}</p>
                )}
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{line.spanish}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer / Feedback */}
      <div
        className={`border-t-2 p-4 ${
          status === 'correct'
            ? 'bg-green-100 dark:bg-green-950/80 border-green-300 dark:border-green-800'
            : status === 'wrong'
            ? 'bg-rose-100 dark:bg-rose-950/80 border-rose-300 dark:border-rose-800'
            : 'bg-white dark:bg-[#131f24] border-gray-200 dark:border-gray-800'
        }`}
      >
        <div className="max-w-2xl mx-auto">
          {status !== 'idle' && (
            <div className="mb-3 flex items-start gap-2.5">
              {status === 'correct' ? (
                <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div>
                <p
                  className={`font-black text-lg ${
                    status === 'correct' ? 'text-green-700 dark:text-green-300' : 'text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {status === 'correct' ? '¡Excelente!' : '¡Casi! Revisa la nota:'}
                </p>
                <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                  {exercise.explanation}
                </p>
              </div>
            </div>
          )}

          {status === 'idle' ? (
            exercise.type !== 'match-pairs' && (
              <button
                disabled={!canCheck}
                onClick={handleCheck}
                className={`w-full py-3.5 rounded-2xl font-black text-lg border-b-4 transition-all ${
                  canCheck
                    ? 'bg-duo-green border-duo-green-dark text-white active:border-b-0 active:translate-y-1'
                    : 'bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-800 text-gray-400 cursor-not-allowed'
                }`}
              >
                {exercise.type === 'dialogue-reading' ? 'ENTENDIDO' : 'COMPROBAR'}
              </button>
            )
          ) : (
            <button
              onClick={handleNext}
              className={`w-full py-3.5 rounded-2xl font-black text-lg border-b-4 text-white active:border-b-0 active:translate-y-1 transition-all ${
                status === 'correct'
                  ? 'bg-duo-green border-duo-green-dark'
                  : 'bg-duo-red border-duo-red-dark'
              }`}
            >
              CONTINUAR
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
