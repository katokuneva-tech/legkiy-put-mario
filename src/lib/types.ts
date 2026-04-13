export type Trigger = 'stress' | 'boredom' | 'both';

export interface CravingLog {
  timestamp: string;
  survived: boolean;
  exerciseUsed?: string;
}

export interface DailyCheckin {
  date: string;
  mood: number; // 1-5
  cravingLevel: number; // 1-5
}

export interface UserState {
  trigger: Trigger | null;
  currentChapter: number;
  completedChapters: number[];
  quitDate: string | null;
  completedAt: string | null;
  cravingLogs: CravingLog[];
  dailyCheckins: DailyCheckin[];
  cigarettesPerDay: number;
  pricePerPack: number;
}

export interface ChapterContent {
  id: number;
  title: string;
  subtitle: string;
  paragraphs: string[];
  triggerVariants?: Partial<Record<Trigger, {
    paragraphs: string[];
    exercise?: string;
  }>>;
  interaction?: string;
}
