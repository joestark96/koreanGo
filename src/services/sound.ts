// Sound effects (Web Audio API) & Korean TTS (Google TTS / Youdao / Web Speech API ko-KR)

class SoundService {
  private audioCtx: AudioContext | null = null;
  public enabled: boolean = true;
  private activeAudio: HTMLAudioElement | null = null;
  private audioCache: Map<string, HTMLAudioElement> = new Map();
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
        const effectiveRate = Math.max(0.65, Math.min(1.2, rate));
        audio.defaultPlaybackRate = effectiveRate;
        audio.playbackRate = effectiveRate;
        audio.volume = 0.95;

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
        if (!koVoice && voices.length > 0) {
          // No Korean voice installed on this system
          return resolve(false);
        }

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

  public async speakKorean(text: string, rate: number = 0.95): Promise<void> {
    if (!this.enabled || typeof window === 'undefined') return;
    const clean = text.replace(/\[.*?\]/g, '').trim();
    if (!clean) return;

    const speechId = ++this.currentSpeechId;
    this.stopActivePlayback();

    // 1. Primary: Google Translate Korean TTS (works on Linux, Windows, Mac, Android without local voices)
    const googleUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ko&client=tw-ob&q=${encodeURIComponent(clean)}`;
    const googleOk = await this.playAudioUrl(googleUrl, `g:${clean}`, rate, speechId);
    if (googleOk || this.currentSpeechId !== speechId) return;

    // 2. Secondary: Youdao Korean Dict Voice
    const youdaoUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&le=ko`;
    const youdaoOk = await this.playAudioUrl(youdaoUrl, `y:${clean}`, rate, speechId);
    if (youdaoOk || this.currentSpeechId !== speechId) return;

    // 3. Tertiary: Native Web Speech API (ko-KR) if available offline
    await this.speakWebSpeech(clean, rate);
  }
}

export const sound = new SoundService();
