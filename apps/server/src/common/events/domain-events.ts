export const DOMAIN_EVENTS = {
  LESSON_COMPLETED: 'lesson.completed',
  PRACTICE_ANSWERED: 'practice.answered',
  BATTLE_WON: 'battle.won',
  BATTLE_LOST: 'battle.lost',
  CHARACTER_LEVELED_UP: 'character.leveled_up',
} as const;

export interface LessonCompletedEvent {
  userId: string;
  lessonId: string;
  chapterId: string;
  subjectId: string;
  rewardXp: number;
  rewardGold: number;
}

export interface PracticeAnsweredEvent {
  userId: string;
  questionId: string;
  lessonId: string;
  chapterId: string;
  topicTag: string;
  isCorrect: boolean;
  difficulty: number;
  source: 'CHECKPOINT' | 'PRACTICE' | 'BATTLE';
}

export interface BattleWonEvent {
  userId: string;
  bossId: string;
  chapterId: string;
  rank: 'S' | 'A' | 'B';
  isFirstClear: boolean;
  rewardXp: number;
  rewardGold: number;
}

export interface BattleLostEvent {
  userId: string;
  bossId: string;
  chapterId: string;
  weakTopicTags: string[];
}

export interface CharacterLeveledUpEvent {
  userId: string;
  oldLevel: number;
  newLevel: number;
}
