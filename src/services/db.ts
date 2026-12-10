import { UserProfile, Unit, Flashcard } from '../types';
import { sejongCurriculum } from '../data/sejongCurriculum';
import { initialFlashcards } from '../data/flashcardsData';

const PROFILE_KEY = 'koreango_profile_v1';
const PROGRESS_KEY = 'koreango_lesson_progress_v1';
const FLASHCARDS_KEY = 'koreango_flashcards_v1';
const QUIZ_HISTORY_KEY = 'koreango_quiz_history_v1';

export interface LessonProgressRecord {
  nodeId: string;
  unlocked: boolean;
  completedSteps: number;
  stars: number;
}

export interface QuizHistoryRecord {
  id: string;
  nodeId: string;
  score: number;
  total: number;
  xpEarned: number;
  timestamp: string;
}

const defaultProfile: UserProfile = {
  id: 'local_user',
  username: 'Estudiante Sejong',
  xp: 0,
  streakDays: 0,
  lastActiveDate: '',
  hearts: 5,
  maxHearts: 5,
  gems: 50,
  soundEnabled: true,
  showRomanization: true,
  darkMode: false,
  preferredVoiceId: 'default-ko'
};

class DatabaseService {
  private initialized = false;

  async init(): Promise<void> {
    if (this.initialized) return;
    this.initialized = true;
  }

  async getProfile(): Promise<UserProfile> {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) {
        return { ...defaultProfile, ...JSON.parse(raw) };
      }
    } catch {}
    return { ...defaultProfile };
  }

  async saveProfile(profile: UserProfile): Promise<void> {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {}
  }

  async getUnitsWithProgress(): Promise<Unit[]> {
    let progressMap: Record<string, LessonProgressRecord> = {};
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) progressMap = JSON.parse(raw);
    } catch {}

    return sejongCurriculum.map((unit) => ({
      ...unit,
      nodes: unit.nodes.map((node) => {
        const saved = progressMap[node.id];
        if (!saved) return { ...node };
        return {
          ...node,
          unlocked: saved.unlocked,
          completedSteps: saved.completedSteps,
          stars: saved.stars
        };
      })
    }));
  }

  async saveLessonProgress(record: LessonProgressRecord): Promise<void> {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      const map: Record<string, LessonProgressRecord> = raw ? JSON.parse(raw) : {};
      map[record.nodeId] = record;
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
    } catch {}
  }

  async getFlashcards(): Promise<Flashcard[]> {
    try {
      const raw = localStorage.getItem(FLASHCARDS_KEY);
      if (raw) {
        const saved: Flashcard[] = JSON.parse(raw);
        const savedMap = new Map(saved.map((c) => [c.id, c]));
        return initialFlashcards.map((fc) => savedMap.get(fc.id) || fc);
      }
    } catch {}
    return initialFlashcards.map((c) => ({ ...c }));
  }

  async saveFlashcards(cards: Flashcard[]): Promise<void> {
    try {
      localStorage.setItem(FLASHCARDS_KEY, JSON.stringify(cards));
    } catch {}
  }

  async addQuizHistory(entry: QuizHistoryRecord): Promise<void> {
    try {
      const raw = localStorage.getItem(QUIZ_HISTORY_KEY);
      const list: QuizHistoryRecord[] = raw ? JSON.parse(raw) : [];
      list.unshift(entry);
      localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(list.slice(0, 100)));
    } catch {}
  }

  async getQuizHistory(): Promise<QuizHistoryRecord[]> {
    try {
      const raw = localStorage.getItem(QUIZ_HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  async resetAllProgress(): Promise<void> {
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.removeItem(FLASHCARDS_KEY);
    localStorage.removeItem(QUIZ_HISTORY_KEY);
  }
}

export const dbService = new DatabaseService();
