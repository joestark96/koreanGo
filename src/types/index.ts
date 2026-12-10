export type ExerciseType =
  | 'multiple-choice'
  | 'word-order'
  | 'match-pairs'
  | 'listening'
  | 'dialogue-reading';

export interface DialogueLine {
  speaker: string;
  korean: string;
  romanization?: string;
  spanish: string;
  audioText: string;
}

export interface ExerciseOption {
  id: string;
  text: string;
  romanization?: string;
  isCorrect?: boolean;
}

export interface MatchPair {
  id: string;
  left: string;      // e.g. "안녕하세요"
  leftSub?: string;  // e.g. "Annyeonghaseyo"
  right: string;     // e.g. "Hola"
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  promptSub?: string;
  koreanVoiceText?: string; // Text to speak via TTS
  options?: ExerciseOption[];
  correctAnswerId?: string;
  wordBank?: string[];
  correctSentence?: string[];
  pairs?: MatchPair[];
  dialogueTitle?: string;
  dialogueContext?: string;
  dialogueLines?: DialogueLine[];
  explanation: string;
}

export interface LessonNode {
  id: string;
  unitId: number;
  lessonNumber: number; // 0 = Hangul, 1.. = Sejong / TOPIK lessons
  title: string;
  koreanTitle: string;
  description: string;
  icon: string;
  color: 'green' | 'blue' | 'orange' | 'purple' | 'red';
  totalSteps: number;
  unlocked: boolean;
  completedSteps: number;
  stars: number;
  exercises: Exercise[];
}

export interface Unit {
  id: number;
  sejongBook: 'Hangul' | 'Sejong 1' | 'Sejong 2' | 'TOPIK I' | 'TOPIK II';
  title: string;
  subtitle: string;
  description: string;
  themeColor: string;
  nodes: LessonNode[];
}

export type FlashcardCategory =
  | 'consonants'
  | 'vowels'
  | 'syllables'
  | 'vocabulary'
  | 'phrases'
  | 'topik';

export type TOPIKLevel = 'TOPIK 1' | 'TOPIK 2' | 'TOPIK 3' | 'TOPIK 4' | 'TOPIK 5' | 'TOPIK 6';

export interface Flashcard {
  id: string;
  category: FlashcardCategory;
  lessonNumber?: number;
  topikLevel?: TOPIKLevel;
  korean: string;
  romanization: string;
  spanish: string;
  english?: string;
  pronunciationNote?: string;
  strokeCount?: number;
  exampleSentence?: string;
  exampleTranslation?: string;
  notes?: string;
  // SRS properties
  srsLevel: number;
  intervalDays: number;
  nextReviewDate: string;
  timesReviewed: number;
  timesCorrect: number;
}

export interface UserProfile {
  id: string;
  username: string;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  hearts: number;
  maxHearts: number;
  gems: number;
  soundEnabled: boolean;
  showRomanization: boolean;
  darkMode: boolean;
  preferredVoiceId?: string;
}
