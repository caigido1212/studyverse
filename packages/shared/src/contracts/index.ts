import {
  BadgeTier,
  BattleStatus,
  BossType,
  ItemType,
  NodeStatus,
  QuestStatus,
  QuestType,
  QuestionType,
  SeasonCode,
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
  skippable?: boolean;
  linkedRealms?: string[];
}

export interface BadgeItem {
  id: string;
  code: string;
  name: string;
  description: string;
  tier: BadgeTier;
  gradeLevel: number;
  seasonCode?: SeasonCode;
  accentHex: string;
  earnedAt?: string;
}

export interface EncounterNode {
  id: string;
  gradeLevel: 10 | 11 | 12;
  subjectSlug: string;
  type: BossType;
  seasonCode?: SeasonCode;
  seasonLabel?: string;
  name: string;
  title: string;
  curriculumFocus: string;
  maxHp: number;
  baseAtk: number;
  shieldThreshold: number;
  shieldHitsReq: number;
  rewardXp: number;
  rewardGold: number;
  rewardBadge: BadgeItem;
}

export interface DimensionConfig {
  grade: 6 | 7 | 8 | 9 | 10 | 11 | 12;
  code: string;
  name: string;
  subtitle: string;
  status: NodeStatus;
  accentHex: string;
  realms: WorldRealmSummary[];
}

export type LeaderboardPeriod = 'WEEK' | 'MONTH' | 'SEASON' | 'ALL_TIME';

export interface CommunityComment {
  id: string;
  authorEmail: string;
  authorName: string;
  authorRole: 'STUDENT' | 'ADMIN';
  authorLevel: number;
  content: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  authorEmail: string;
  authorName: string;
  authorRole: 'STUDENT' | 'ADMIN';
  authorLevel: number;
  authorBadgeCount: number;
  gradeLevel: 10 | 11 | 12;
  category: 'FORMULA' | 'BOSS_TIP' | 'SUMMARY' | 'QA';
  title: string;
  content: string;
  formula?: string;
  likedByEmails: string[];
  comments: CommunityComment[];
  createdAt: string;
}

export type FeedbackCategory = 'FEATURE' | 'BUG' | 'CONTENT' | 'UI_UX';
export type FeedbackStatus = 'NEW' | 'REVIEWING' | 'DONE';

export interface FeedbackItem {
  id: string;
  authorEmail: string;
  authorName: string;
  category: FeedbackCategory;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  message: string;
  status: FeedbackStatus;
  adminReply?: string;
  createdAt: string;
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
