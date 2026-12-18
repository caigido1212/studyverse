import {
  BattleStatus,
  BossType,
  ItemType,
  NodeStatus,
  QuestStatus,
  QuestType,
  QuestionType,
} from '../enums';

export interface ApiSuccessEnvelope<T> {
  data: T;
  meta: {
    timestamp: string;
    requestId?: string;
  };
}

export interface ApiErrorEnvelope {
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
  meta: {
    timestamp: string;
    requestId?: string;
  };
}

export interface CharacterProfile {
  id: string;
  displayName: string;
  avatarId: string;
  equippedTitle: string;
  gradeLevel: 10 | 11 | 12;
  textbookSlug: 'kntt' | 'ctst' | 'cd';
  level: number;
  currentXp: number;
  totalXp: number;
  gold: number;
  maxHp: number;
  baseAtk: number;
  streakDays: number;
}

export interface InventoryItem {
  code: 'hp_potion' | 'aegis_scroll' | 'oracle_crystal';
  name: string;
  description: string;
  type: ItemType;
  priceGold: number;
  quantity: number;
}

export interface WorldRealmSummary {
  slug: string;
  subjectName: string;
  realmName: string;
  realmTheme: string;
  tagline: string;
  description: string;
  status: NodeStatus;
  mapPosX: number;
  mapPosY: number;
  masteryPercent: number;
  lessonsCompleted: number;
  totalLessons: number;
  bossName: string;
  accentHex: string;
}

export interface LessonBlock {
  id: string;
  kind: 'theory' | 'key_point' | 'example';
  title: string;
  body: string;
  formula?: string;
}

export interface QuestionOption {
  id: string;
  label: string;
  text: string;
  formula?: string;
}

export interface PublicQuestion {
  id: string;
  topicTag: string;
  type: QuestionType;
  difficulty: 1 | 2 | 3 | 4;
  prompt: string;
  formula?: string;
  options: QuestionOption[];
  hint: string;
}

export interface QuestItem {
  id: string;
  code: string;
  type: QuestType;
  title: string;
  description: string;
  status: QuestStatus;
  currentCount: number;
  targetCount: number;
  rewardXp: number;
  rewardGold: number;
}

export interface BossSummary {
  id: string;
  code: string;
  name: string;
  title: string;
  type: BossType;
  maxHp: number;
  baseAtk: number;
  shieldThreshold: number;
  shieldHitsReq: number;
  rewardXp: number;
  rewardGold: number;
}

export interface BattleStateSnapshot {
  sessionId: string;
  status: BattleStatus;
  playerHp: number;
  playerMaxHp: number;
  playerFocus: number;
  comboCount: number;
  aegisActive: boolean;
  potionsUsed: number;
  bossHp: number;
  bossMaxHp: number;
  bossShieldRemaining: number;
  bossShieldTriggered: boolean;
  bossStunned: boolean;
  turnCount: number;
  weakTopicTags: string[];
}
