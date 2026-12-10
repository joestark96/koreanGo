import { Capacitor } from '@capacitor/core';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';

export interface SpeechResult {
  transcript: string;
  error?: string;
}

export async function listenKoreanSpeech(): Promise<SpeechResult> {
  if (Capacitor.isNativePlatform()) {
    try {
      const { available } = await SpeechRecognition.available();
      if (!available) {
        return { transcript: '', error: 'Reconocimiento de voz no disponible en este dispositivo.' };
      }
      await SpeechRecognition.requestPermissions();
      const result = await SpeechRecognition.start({
        language: 'ko-KR',
        maxResults: 1,
        prompt: 'Habla en coreano...',
        partialResults: false,
        popup: true
      });
      const transcript = result.matches?.[0] || '';
      return { transcript };
    } catch (err) {
      return { transcript: '', error: 'No se pudo iniciar el micrófono nativo.' };
    }
  }

  return new Promise((resolve) => {
    const win = window as unknown as {
      SpeechRecognition?: new () => any;
      webkitSpeechRecognition?: new () => any;
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) {
      resolve({ transcript: '', error: 'Tu navegador no soporta Web Speech Recognition.' });
      return;
    }

    const recognition = new SR();
    recognition.lang = 'ko-KR';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    let resolved = false;
    recognition.onresult = (event: any) => {
      resolved = true;
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      resolve({ transcript });
    };
    recognition.onerror = (event: any) => {
      if (!resolved) {
        resolved = true;
        resolve({ transcript: '', error: `Error de micrófono: ${event.error}` });
      }
    };
    recognition.onend = () => {
      if (!resolved) {
        resolved = true;
        resolve({ transcript: '', error: 'No se detectó voz.' });
      }
    };

    try {
      recognition.start();
    } catch {
      resolve({ transcript: '', error: 'Error al iniciar el reconocimiento de voz.' });
    }
  });
}
