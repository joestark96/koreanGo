import React, { useState } from 'react';
import { Mic, Volume2, CheckCircle2, AlertCircle } from 'lucide-react';
import { sound } from '../services/sound';
import { listenKoreanSpeech } from '../services/speechRecognitionService';
import { isKoreanSpeechMatch } from '../utils/koreanSpeechMatcher';

const phrases = [
  { korean: '안녕하세요', romanization: 'Annyeonghaseyo', spanish: 'Hola' },
  { korean: '감사합니다', romanization: 'Gamsahamnida', spanish: 'Muchas gracias' },
  { korean: '저는 학생이에요', romanization: 'Jeoneun haksaengieyo', spanish: 'Soy estudiante' },
  { korean: '커피를 마셔요', romanization: 'Keopireul masyeoyo', spanish: 'Tomo café' },
  { korean: '한국어를 공부해요', romanization: 'Hangugeoreul gongbuhaeyo', spanish: 'Estudio coreano' }
];

export const SpeakingPage: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState<{ transcript: string; matched: boolean; error?: string } | null>(null);

  const current = phrases[idx];

  const handleSpeakTest = async () => {
    setListening(true);
    setResult(null);
    const res = await listenKoreanSpeech();
    setListening(false);
    if (res.error) {
      setResult({ transcript: '', matched: false, error: res.error });
    } else {
      const matched = isKoreanSpeechMatch(res.transcript, current.korean);
      if (matched) sound.playCorrect();
      else sound.playWrong();
      setResult({ transcript: res.transcript, matched });
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pt-5 pb-28 space-y-5">
      <div>
        <h1 className="text-2xl font-black text-gray-800 dark:text-white">
          Práctica de Habla (말하기)
        </h1>
        <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
          Escucha la frase y pronúnciala en voz alta en coreano.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl border-2 border-gray-200 dark:border-gray-700 p-6 text-center space-y-4">
        <span className="text-xs font-black uppercase text-gray-400">
          Frase {idx + 1} de {phrases.length}
        </span>
        <p className="text-3xl font-black text-gray-800 dark:text-white">{current.korean}</p>
        <p className="text-sm font-bold text-sky-600 dark:text-sky-400">{current.romanization}</p>
        <p className="text-sm font-bold text-gray-500 dark:text-gray-300">"{current.spanish}"</p>

        <div className="flex justify-center gap-3 pt-2">
          <button
            onClick={() => sound.speakKorean(current.korean)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 dark:text-sky-300 font-black text-sm"
          >
            <Volume2 className="w-5 h-5" /> Escuchar
          </button>

          <button
            disabled={listening}
            onClick={handleSpeakTest}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm text-white border-b-4 transition-all ${
              listening
                ? 'bg-orange-500 border-orange-700 animate-pulse'
                : 'bg-duo-green border-duo-green-dark active:border-b-0 active:translate-y-1'
            }`}
          >
            <Mic className="w-5 h-5" />
            {listening ? 'Escuchando...' : 'Hablar ahora'}
          </button>
        </div>

        {result && (
          <div
            className={`p-4 rounded-2xl text-sm font-bold ${
              result.matched
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                : 'bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300'
            }`}
          >
            {result.error ? (
              <div className="flex items-center justify-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>{result.error}</span>
              </div>
            ) : result.matched ? (
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>¡Excelente pronunciación! Dijiste: "{result.transcript}"</span>
              </div>
            ) : (
              <span>Escuché: "{result.transcript}". ¡Intenta de nuevo!</span>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => {
            setIdx((i) => (i - 1 + phrases.length) % phrases.length);
            setResult(null);
          }}
          className="px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-800 font-bold text-sm"
        >
          Anterior
        </button>
        <button
          onClick={() => {
            setIdx((i) => (i + 1) % phrases.length);
            setResult(null);
          }}
          className="px-4 py-2 rounded-xl bg-duo-blue text-white font-bold text-sm"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};
