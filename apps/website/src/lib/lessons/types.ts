import { DemoBattleQuestion } from '@/lib/sampleWorld';

export interface WorkedExample {
  id: string;
  title: string;
  problemMd: string;
  solutionMd: string;
}

export interface StudyLessonDoc {
  id: string;
  grade: 10 | 11 | 12;
  semester?: 1 | 2;
  chapterTitle: string;
  lessonNumber: number;
  title: string;
  estimatedMins: number;
  rewardXp: number;
  rewardGold: number;
  objectives: string[];
  markdownContent: string;
  examples: WorkedExample[];
  exercises: DemoBattleQuestion[];
  isCustom?: boolean;
}
