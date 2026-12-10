// Sound effects (Web Audio API) & Korean Neural Voice Engine (ottsy kr_003 + Google TTS + Web Speech API)

class SoundService {
  private audioCtx: AudioContext | null = null;
  public enabled: boolean = true;
  private activeAudio: HTMLAudioElement | null = null;
  private activeBufferSource: AudioBufferSourceNode | null = null;
  private audioCache: Map<string, HTMLAudioElement> = new Map();
  private neuralBufferCache: Map<string, AudioBuffer> = new Map();
  private currentSpeechId: number = 0;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) this.audioCtx = new Ctx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  private stopActivePlayback() {
    if (this.activeBufferSource) {
      try {
        this.activeBufferSource.stop();
        this.activeBufferSource.disconnect();
      } catch {}
      this.activeBufferSource = null;
    }
    if (this.activeAudio) {
      try {
        this.activeAudio.pause();
        this.activeAudio.currentTime = 0;
      } catch {}
      this.activeAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
  }

  public playCorrect() {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.14, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.19);
    });
  }

  public playWrong() {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(160, now + 0.22);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playClick() {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, now);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playLevelUp() {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.14, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.3);
    });
  }

  private async playNeuralKorean(text: string, rate: number, speechId: number): Promise<boolean> {
    try {
      const ctx = this.getContext();
      if (!ctx) return false;

      let decodedBuffer = this.neuralBufferCache.get(text);
      if (!decodedBuffer) {
        const isLocalDev =
          typeof window !== 'undefined' &&
          (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
        const endpoints = isLocalDev
          ? ['/api/tts', 'https://ottsy.weilbyte.dev/api/generation']
          : ['https://ottsy.weilbyte.dev/api/generation'];

        let fetchedBase64: string | null = null;
        for (const endpoint of endpoints) {
          if (this.currentSpeechId !== speechId) return false;
          try {
            const controller = new AbortController();
            const timeoutId = window.setTimeout(() => controller.abort(), 5000);
            const res = await fetch(endpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ text, voice: 'kr_002' }),
              signal: controller.signal
            });
            window.clearTimeout(timeoutId);
            if (res.ok) {
              const json = await res.json();
              if (json?.success && json?.data) {
                fetchedBase64 = json.data;
                break;
              }
            }
          } catch {}
        }

        if (!fetchedBase64 || this.currentSpeechId !== speechId) return false;

        const binaryString = window.atob(fetchedBase64);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        decodedBuffer = await ctx.decodeAudioData(bytes.buffer.slice(0));
        this.neuralBufferCache.set(text, decodedBuffer);
      }

      if (this.currentSpeechId !== speechId) return false;
      if (ctx.state === 'suspended') await ctx.resume();

      this.stopActivePlayback();
      this.currentSpeechId = speechId;

      return new Promise<boolean>((resolve) => {
        try {
          const source = ctx.createBufferSource();
          const gainNode = ctx.createGain();
          source.buffer = decodedBuffer!;
          source.playbackRate.value = rate < 0.85 ? 0.75 : 1.0;
          gainNode.gain.value = 1.0;

          source.connect(gainNode);
          gainNode.connect(ctx.destination);
          this.activeBufferSource = source;

          source.onended = () => {
            if (this.activeBufferSource === source) this.activeBufferSource = null;
            resolve(true);
          };
          source.start(0);
        } catch {
          resolve(false);
        }
      });
    } catch {
      return false;
    }
  }

  private playAudioUrl(url: string, cacheKey: string, rate: number, speechId: number): Promise<boolean> {
    return new Promise((resolve) => {
      try {
        if (this.currentSpeechId !== speechId) return resolve(false);

        let audio = this.audioCache.get(cacheKey);
        if (!audio) {
          audio = new Audio(url);
          audio.preload = 'auto';
          this.audioCache.set(cacheKey, audio);
        } else {
          audio.pause();
          audio.currentTime = 0;
        }

        this.activeAudio = audio;
        if ('preservesPitch' in audio) audio.preservesPitch = true;
        if ('webkitPreservesPitch' in audio) (audio as any).webkitPreservesPitch = true;
        if ('mozPreservesPitch' in audio) (audio as any).mozPreservesPitch = true;
        const effectiveRate = rate < 0.85 ? 0.75 : 1.0;
        audio.defaultPlaybackRate = effectiveRate;
        audio.playbackRate = effectiveRate;
        audio.volume = 1.0;

        audio.onended = () => {
          if (this.activeAudio === audio) this.activeAudio = null;
          resolve(true);
        };

        audio.onerror = () => {
          if (this.activeAudio === audio) this.activeAudio = null;
          this.audioCache.delete(cacheKey);
          resolve(false);
        };

        const p = audio.play();
        if (p !== undefined) {
          p.catch(() => {
            if (this.activeAudio === audio) this.activeAudio = null;
            resolve(false);
          });
        }
      } catch {
        resolve(false);
      }
    });
  }

  private speakWebSpeech(text: string, rate: number): Promise<boolean> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return resolve(false);
      }
      try {
        const voices = window.speechSynthesis.getVoices();
        const koVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ko'));
        if (!koVoice && voices.length > 0) return resolve(false);

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ko-KR';
        utterance.rate = rate;
        if (koVoice) utterance.voice = koVoice;

        utterance.onend = () => resolve(true);
        utterance.onerror = () => resolve(false);
        window.speechSynthesis.speak(utterance);
      } catch {
        resolve(false);
      }
    });
  }

  public async speakKorean(text: string, rate: number = 1.0): Promise<void> {
    if (!this.enabled || typeof window === 'undefined') return;
    const clean = text.replace(/\[.*?\]/g, '').trim();
    if (!clean) return;

    const speechId = ++this.currentSpeechId;
    this.stopActivePlayback();

    const isSingleSyllable = clean.length === 1;

    if (isSingleSyllable) {
      // Single Hangul syllables can cause neural TTS to hallucinate extra sounds;
      // Google TTS with a trailing period produces a clear, natural single-syllable pronunciation.
      const googleSingleUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ko&client=tw-ob&q=${encodeURIComponent(clean + '.')}`;
      const ok = await this.playAudioUrl(googleSingleUrl, `g1:${clean}`, Math.min(rate, 0.88), speechId);
      if (ok || this.currentSpeechId !== speechId) return;
    } else {
      // 1. Primary for words/sentences: Korean Neural TTS (ottsy kr_002)
      const neuralOk = await this.playNeuralKorean(clean, rate, speechId);
      if (neuralOk || this.currentSpeechId !== speechId) return;
    }

    // 2. Secondary: Google Translate Korean TTS
    const googleUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ko&client=tw-ob&q=${encodeURIComponent(clean)}`;
    const googleOk = await this.playAudioUrl(googleUrl, `g:${clean}`, rate, speechId);
    if (googleOk || this.currentSpeechId !== speechId) return;

    // 3. Tertiary: Native Web Speech API (ko-KR) if available offline
    await this.speakWebSpeech(clean, rate);
  }
}

export const sound = new SoundService();
