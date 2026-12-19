'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  BadgeItem,
  BossType,
  CharacterProfile,
  InventoryItem,
  ItemType,
  QuestItem,
  QuestStatus,
  QuestType,
  calculateCharacterStats,
  xpRequiredForLevel,
} from '@studyverse/shared';
import { hashPassword } from '@/lib/hash';
import {
  clearSessionCookie,
  getSessionCookie,
  setSessionCookie,
} from '@/lib/sessionCookie';
import { createEndlessBadge } from '@/lib/worldDimensions';
import { StudyLessonDoc } from '@/lib/markdownLessons';

export type UserRole = 'STUDENT' | 'ADMIN';

export interface TutorChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

export interface OnboardingPayload {
  displayName: string;
  avatarId: string;
  gradeLevel: 10 | 11 | 12;
  textbookSlug: 'kntt' | 'ctst' | 'cd';
}

export interface StoredAccount {
  email: string;
  passwordHash: string;
  role: UserRole;
  hasCharacter: boolean;
  character: CharacterProfile;
  inventory: InventoryItem[];
  quests: QuestItem[];
  lessonCompleted: boolean;
  bossDefeated: boolean;
  completedLessonIds?: string[];
  customLessons?: StudyLessonDoc[];
  earnedBadges?: BadgeItem[];
  clearedEncounterIds?: string[];
  bestEndlessWave?: number;
  hasSeenGuide?: boolean;
  isSuspended?: boolean;
  createdAt?: string;
}

export interface AdminCreateStudentPayload {
  email: string;
  password: string;
  displayName: string;
  gradeLevel: 10 | 11 | 12;
  textbookSlug: 'kntt' | 'ctst' | 'cd';
}

export interface AdminGrantPayload {
  xp?: number;
  gold?: number;
  itemCode?: InventoryItem['code'];
  itemQuantity?: number;
  badgeTitle?: string;
  badgeDescription?: string;
  gradeLevel?: 10 | 11 | 12;
  newPassword?: string;
}

const ADMIN_EMAIL = (process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? 'admin@studyverse.vn').toLowerCase();
const ADMIN_PASSWORD_HASH =
  process.env.NEXT_PUBLIC_ADMIN_PASS_HASH ??
  '8f19a1910cbd0758f13388c29307ebdc687d0ef8073d3fe44ddb8be3a7a20f23';

function createFreshInventory(startingQty = 1): InventoryItem[] {
  return [
    {
      code: 'hp_potion',
      name: 'Thẻ Hồi phục',
      description: 'Khôi phục 35% Độ bền ngay trong bài đánh giá (tối đa 2 lần/lượt thi).',
      type: ItemType.CONSUMABLE,
      priceGold: 40,
      quantity: startingQty,
    },
    {
      code: 'aegis_scroll',
      name: 'Thẻ Bảo toàn',
      description: 'Chặn trừ Độ bền cho 1 câu trả lời chưa đúng và giữ nguyên mạch trả lời đúng.',
      type: ItemType.CONSUMABLE,
      priceGold: 50,
      quantity: startingQty,
    },
    {
      code: 'oracle_crystal',
      name: 'Thẻ Gợi ý Chuyên sâu',
      description: 'Mở hướng dẫn từng bước từ Trợ lý Học tập AI mà không mất lượt.',
      type: ItemType.CONSUMABLE,
      priceGold: 30,
      quantity: startingQty,
    },
  ];
}

function createFreshQuests(): QuestItem[] {
  return [
    {
      id: 'uq_main_01',
      code: 'main_complete_lesson_01',
      type: QuestType.MAIN_STORY,
      title: 'Hoàn thành Bài giảng Tập hợp',
      description: 'Đọc lý thuyết chuẩn hóa và vượt qua câu hỏi củng cố trong Tài liệu Bài giảng.',
      status: QuestStatus.ACTIVE,
      currentCount: 0,
      targetCount: 1,
      rewardXp: 60,
      rewardGold: 45,
    },
    {
      id: 'uq_main_02',
      code: 'main_defeat_season_boss',
      type: QuestType.MAIN_STORY,
      title: 'Hoàn thành Kỳ Đánh giá Định kỳ',
      description: 'Vượt qua một kỳ đánh giá (Giữa kỳ I → Cuối kỳ II) môn Toán 10–12 để nhận Huy hiệu.',
      status: QuestStatus.ACTIVE,
      currentCount: 0,
      targetCount: 1,
      rewardXp: 140,
      rewardGold: 80,
    },
    {
      id: 'uq_combo_01',
      code: 'combo_fast_lv_01',
      type: QuestType.CROSS_REALM_COMBO,
      title: 'Lộ trình Kết hợp: Lý thuyết & Thực hành (Tăng cấp nhanh)',
      description: 'Hoàn thành Tài liệu Bài giảng kết hợp vượt 1 Bài kiểm tra Nâng cao hoặc Kỳ Đánh giá. (Có thể bỏ qua nếu muốn đi thẳng lộ trình chính.)',
      status: QuestStatus.ACTIVE,
      currentCount: 0,
      targetCount: 2,
      rewardXp: 240,
      rewardGold: 110,
      skippable: true,
      linkedRealms: ['Bài giảng Toán', 'Đánh giá Định kỳ'],
    },
    {
      id: 'uq_combo_02',
      code: 'combo_endless_rush',
      type: QuestType.CROSS_REALM_COMBO,
      title: 'Lộ trình Kết hợp: Ôn tập Liên tục (Tăng cấp nhanh)',
      description: 'Vượt tối thiểu 3 chặng trong Chế độ Ôn tập Liên tục môn Toán (Lớp 10, 11 hoặc 12). (Có thể bỏ qua.)',
      status: QuestStatus.ACTIVE,
      currentCount: 0,
      targetCount: 3,
      rewardXp: 280,
      rewardGold: 130,
      skippable: true,
      linkedRealms: ['Khối 10–12', 'Ôn tập Liên tục'],
    },
    {
      id: 'uq_daily_01',
      code: 'daily_ready_for_battle',
      type: QuestType.DAILY,
      title: 'Khởi động Học tập Hàng ngày',
      description: 'Đăng nhập Trung tâm Học tập và rà soát mục tiêu học tập trong ngày.',
      status: QuestStatus.COMPLETED,
      currentCount: 1,
      targetCount: 1,
      rewardXp: 40,
      rewardGold: 35,
    },
  ];
}

function ensureComboQuestsPresent(existing: QuestItem[]): QuestItem[] {
  const defaults = createFreshQuests();
  const defaultByCode = new Map(defaults.map((q) => [q.code, q]));
  const merged = existing.map((q) => {
    const match =
      defaultByCode.get(q.code) ??
      (q.code === 'main_defeat_sentinel' ? defaultByCode.get('main_defeat_season_boss') : undefined);
    if (!match) return q;
    return {
      ...q,
      title: match.title,
      description: match.description,
      linkedRealms: match.linkedRealms,
      skippable: match.skippable,
    };
  });
  const codes = new Set(merged.map((q) => q.code));
  for (const dq of defaults) {
    if (dq.type === QuestType.CROSS_REALM_COMBO && !codes.has(dq.code)) {
      merged.push(dq);
    }
  }
  return merged;
}

function normalizeInventoryLabels(existing: InventoryItem[]): InventoryItem[] {
  const defaults = createFreshInventory();
  const defaultByCode = new Map(defaults.map((i) => [i.code, i]));
  return existing.map((item) => {
    const match = defaultByCode.get(item.code);
    return match ? { ...item, name: match.name, description: match.description } : item;
  });
}

function createEmptyCharacter(email: string): CharacterProfile {
  return {
    id: `char_${email.replace(/[^a-z0-9]/gi, '_')}`,
    displayName: '',
    avatarId: 'scholar_arcane',
    equippedTitle: 'Học sinh Khởi đầu',
    gradeLevel: 10,
    textbookSlug: 'kntt',
    level: 1,
    currentXp: 0,
    totalXp: 0,
    gold: 100,
    maxHp: 100,
    baseAtk: 20,
    streakDays: 1,
  };
}

function createAdminAccount(): StoredAccount {
  const adminLevel = 10;
  const stats = calculateCharacterStats(adminLevel);
  return {
    email: ADMIN_EMAIL,
    passwordHash: ADMIN_PASSWORD_HASH,
    role: 'ADMIN',
    hasCharacter: true,
    character: {
      id: 'char_admin_root',
      displayName: 'Quản trị viên STUDYVERSE',
      avatarId: 'scholar_sage',
      equippedTitle: 'Quản trị Hệ thống',
      gradeLevel: 12,
      textbookSlug: 'kntt',
      level: adminLevel,
      currentXp: 0,
      totalXp: 5000,
      gold: 9999,
      maxHp: stats.maxHp,
      baseAtk: stats.baseAtk,
      streakDays: 30,
    },
    inventory: createFreshInventory(5),
    quests: createFreshQuests(),
    lessonCompleted: false,
    bossDefeated: false,
    earnedBadges: [],
    clearedEncounterIds: [],
    bestEndlessWave: 0,
  };
}

const DEFAULT_WELCOME_MESSAGES: TutorChatMessage[] = [
  {
    id: 'm_welcome',
    role: 'assistant',
    text: 'Chào bạn! Tôi là Trợ lý Học tập AI của STUDYVERSE. Khi gặp khó khăn về lý thuyết, công thức Toán hoặc cần phân tích lỗi sai sau bài đánh giá, hãy đặt câu hỏi tại đây. Trong lúc bạn đang làm bài đánh giá, tôi sẽ hướng dẫn theo phương pháp gợi mở và không tiết lộ trực tiếp đáp án.',
  },
];

interface AuthActionResult {
  ok: boolean;
  error?: string;
  needsOnboarding?: boolean;
}

interface EncounterVictoryPayload {
  encounterId: string;
  bossType: BossType;
  xp: number;
  gold: number;
  badge: BadgeItem;
}

interface GameStoreState {
  hasHydrated: boolean;
  isAuthenticated: boolean;
  hasCharacter: boolean;
  userEmail: string;
  userRole: UserRole;
  accounts: Record<string, StoredAccount>;
  character: CharacterProfile;
  inventory: InventoryItem[];
  quests: QuestItem[];
  lessonCompleted: boolean;
  bossDefeated: boolean;
  completedLessonIds: string[];
  customLessons: StudyLessonDoc[];
  earnedBadges: BadgeItem[];
  clearedEncounterIds: string[];
  bestEndlessWave: number;
  hasSeenGuide: boolean;
  guideOpen: boolean;
  auraOpen: boolean;
  auraContextLabel: string;
  auraHintPayload: string | null;
  auraMessages: TutorChatMessage[];
  lastToast: string | null;

  setHasHydrated: (v: boolean) => void;
  restoreSessionFromCookie: () => boolean;
  registerAccount: (email: string, password: string, remember?: boolean) => AuthActionResult;
  loginAccount: (email: string, password: string, remember?: boolean) => AuthActionResult;
  setupCharacter: (payload: OnboardingPayload) => void;
  logout: () => void;
  deleteStudentAccount: (email: string) => void;
  adminCreateStudentAccount: (payload: AdminCreateStudentPayload) => AuthActionResult;
  adminGrantToAccount: (email: string, grant: AdminGrantPayload) => boolean;
  adminToggleSuspendAccount: (email: string) => void;

  grantRewards: (xp: number, gold: number, reason: string) => void;
  buyItem: (code: InventoryItem['code']) => boolean;
  consumeItem: (code: InventoryItem['code']) => boolean;
  completeSampleLesson: () => boolean;
  completeLesson: (lessonId: string, xp?: number, gold?: number) => boolean;
  saveCustomLesson: (doc: StudyLessonDoc) => void;
  deleteCustomLesson: (lessonId: string) => void;
  recordEncounterVictory: (payload: EncounterVictoryPayload) => {
    isFirstClear: boolean;
    badgeUnlocked: boolean;
    xpGranted: number;
    goldGranted: number;
  };
  recordEndlessWave: (params: { grade: 10 | 11 | 12; waveCleared: number }) => {
    badgeUnlocked: BadgeItem | null;
  };
  claimQuest: (questId: string) => void;
  skipQuest: (questId: string) => void;
  restoreQuest: (questId: string) => void;
  openAura: (contextLabel?: string, hintPayload?: string | null) => void;
  closeAura: () => void;
  sendAuraMessage: (text: string) => void;
  openGuide: () => void;
  closeGuide: () => void;
  completeGuide: () => void;
  clearToast: () => void;
}

function applyXpAndLevel(char: CharacterProfile, addedXp: number, addedGold: number) {
  let level = char.level;
  let currentXp = char.currentXp + addedXp;
  const totalXp = char.totalXp + addedXp;
  let leveledUp = false;

  while (currentXp >= xpRequiredForLevel(level)) {
    currentXp -= xpRequiredForLevel(level);
    level += 1;
    leveledUp = true;
  }

  const stats = calculateCharacterStats(level);
  return {
    leveledUp,
    character: {
      ...char,
      level,
      currentXp,
      totalXp,
      gold: char.gold + addedGold,
      maxHp: stats.maxHp,
      baseAtk: stats.baseAtk,
    },
  };
}

function syncActiveAccount(
  state: GameStoreState,
  overrides: Partial<
    Pick<
      StoredAccount,
      | 'hasCharacter'
      | 'character'
      | 'inventory'
      | 'quests'
      | 'lessonCompleted'
      | 'bossDefeated'
      | 'completedLessonIds'
      | 'customLessons'
      | 'earnedBadges'
      | 'clearedEncounterIds'
      | 'bestEndlessWave'
      | 'hasSeenGuide'
    >
  >,
): Record<string, StoredAccount> {
  const key = state.userEmail.toLowerCase();
  const existing = state.accounts[key];
  if (!existing) return state.accounts;

  return {
    ...state.accounts,
    [key]: {
      ...existing,
      hasCharacter: overrides.hasCharacter ?? state.hasCharacter,
      character: overrides.character ?? state.character,
      inventory: overrides.inventory ?? state.inventory,
      quests: overrides.quests ?? state.quests,
      lessonCompleted: overrides.lessonCompleted ?? state.lessonCompleted,
      bossDefeated: overrides.bossDefeated ?? state.bossDefeated,
      completedLessonIds: overrides.completedLessonIds ?? state.completedLessonIds,
      customLessons: overrides.customLessons ?? state.customLessons,
      earnedBadges: overrides.earnedBadges ?? state.earnedBadges,
      clearedEncounterIds: overrides.clearedEncounterIds ?? state.clearedEncounterIds,
      bestEndlessWave: overrides.bestEndlessWave ?? state.bestEndlessWave,
      hasSeenGuide: overrides.hasSeenGuide ?? state.hasSeenGuide,
    },
  };
}

export const useGameStore = create<GameStoreState>()(
  persist(
    (set, get) => ({
      hasHydrated: false,
      isAuthenticated: false,
      hasCharacter: false,
      userEmail: '',
      userRole: 'STUDENT',
      accounts: {
        [ADMIN_EMAIL]: createAdminAccount(),
      },
      character: createEmptyCharacter('guest'),
      inventory: createFreshInventory(),
      quests: createFreshQuests(),
      lessonCompleted: false,
      bossDefeated: false,
      completedLessonIds: [],
      customLessons: [],
      earnedBadges: [],
      clearedEncounterIds: [],
      bestEndlessWave: 0,
      hasSeenGuide: false,
      guideOpen: false,
      auraOpen: false,
      auraContextLabel: 'Trung tâm Học tập • Hỗ trợ Gợi mở',
      auraHintPayload: null,
      auraMessages: DEFAULT_WELCOME_MESSAGES,
      lastToast: null,

      setHasHydrated: (v) => set({ hasHydrated: v }),

      restoreSessionFromCookie: () => {
        const cookie = getSessionCookie();
        const state = get();

        if (state.isAuthenticated && cookie && state.userEmail.toLowerCase() === cookie.email) {
          set({
            quests: ensureComboQuestsPresent(state.quests),
            inventory: normalizeInventoryLabels(state.inventory),
          });
          return true;
        }

        if (!cookie) {
          if (state.isAuthenticated) {
            set({
              isAuthenticated: false,
              hasCharacter: false,
              userEmail: '',
              userRole: 'STUDENT',
            });
          }
          return false;
        }

        const accountsMap = state.accounts[ADMIN_EMAIL]
          ? state.accounts
          : { ...state.accounts, [ADMIN_EMAIL]: createAdminAccount() };
        const account = accountsMap[cookie.email];

        if (!account) {
          clearSessionCookie();
          return false;
        }

        set({
          isAuthenticated: true,
          hasCharacter: account.hasCharacter,
          userEmail: account.email,
          userRole: account.role,
          accounts: accountsMap,
          character: { ...account.character },
          inventory: normalizeInventoryLabels(account.inventory.map((i) => ({ ...i }))),
          quests: ensureComboQuestsPresent(account.quests.map((q) => ({ ...q }))),
          lessonCompleted: account.lessonCompleted,
          bossDefeated: account.bossDefeated,
          completedLessonIds: account.completedLessonIds ?? (account.lessonCompleted ? ['math10_l2'] : []),
          customLessons: account.customLessons ?? [],
          earnedBadges: account.earnedBadges ?? [],
          clearedEncounterIds: account.clearedEncounterIds ?? [],
          bestEndlessWave: account.bestEndlessWave ?? 0,
          hasSeenGuide: account.hasSeenGuide ?? account.role === 'ADMIN',
          guideOpen: false,
        });
        return true;
      },

      registerAccount: (rawEmail, rawPassword, remember = true) => {
        const email = rawEmail.trim().toLowerCase();
        const password = rawPassword.trim();
        const state = get();

        if (!email || !email.includes('@')) {
          return { ok: false, error: 'Vui lòng nhập địa chỉ email hợp lệ.' };
        }
        if (password.length < 6) {
          return { ok: false, error: 'Mật khẩu cần tối thiểu 6 ký tự.' };
        }
        if (email === ADMIN_EMAIL || state.accounts[email]) {
          return {
            ok: false,
            error: 'Email này đã được đăng ký. Vui lòng chuyển sang Đăng nhập.',
          };
        }

        const freshChar = createEmptyCharacter(email);
        const freshInv = createFreshInventory();
        const freshQuests = createFreshQuests();
        const newAccount: StoredAccount = {
          email,
          passwordHash: hashPassword(password),
          role: 'STUDENT',
          hasCharacter: false,
          character: freshChar,
          inventory: freshInv,
          quests: freshQuests,
          lessonCompleted: false,
          bossDefeated: false,
          completedLessonIds: [],
          customLessons: [],
          earnedBadges: [],
          clearedEncounterIds: [],
          bestEndlessWave: 0,
          hasSeenGuide: false,
          isSuspended: false,
          createdAt: new Date().toISOString(),
        };

        set({
          isAuthenticated: true,
          hasCharacter: false,
          userEmail: email,
          userRole: 'STUDENT',
          accounts: {
            ...state.accounts,
            [email]: newAccount,
          },
          character: freshChar,
          inventory: freshInv,
          quests: freshQuests,
          lessonCompleted: false,
          bossDefeated: false,
          completedLessonIds: [],
          customLessons: [],
          earnedBadges: [],
          clearedEncounterIds: [],
          bestEndlessWave: 0,
          hasSeenGuide: false,
          guideOpen: false,
          auraMessages: DEFAULT_WELCOME_MESSAGES,
          lastToast: 'Đăng ký thành công! Hãy đặt tên và khởi tạo nhân vật mới của bạn.',
        });

        setSessionCookie({ email, role: 'STUDENT' }, remember);

        return { ok: true, needsOnboarding: true };
      },

      loginAccount: (rawEmail, rawPassword, remember = true) => {
        const email = rawEmail.trim().toLowerCase();
        const password = rawPassword.trim();
        const state = get();

        if (!email || !password) {
          return { ok: false, error: 'Vui lòng nhập đầy đủ email và mật khẩu.' };
        }

        const submittedHash = hashPassword(password);
        const accountsMap = state.accounts[ADMIN_EMAIL]
          ? state.accounts
          : { ...state.accounts, [ADMIN_EMAIL]: createAdminAccount() };

        const account = accountsMap[email];
        const expectedHash = email === ADMIN_EMAIL ? ADMIN_PASSWORD_HASH : account?.passwordHash;

        if (!account || submittedHash !== expectedHash) {
          return {
            ok: false,
            error: 'Email hoặc mật khẩu không đúng. Nếu chưa có tài khoản, hãy bấm "Đăng ký ngay".',
          };
        }

        if (account.role !== 'ADMIN' && account.isSuspended) {
          return {
            ok: false,
            error: 'Tài khoản này đang bị Quản trị viên tạm khóa. Vui lòng liên hệ Quản trị viên để mở lại.',
          };
        }

        set({
          isAuthenticated: true,
          hasCharacter: account.hasCharacter,
          userEmail: account.email,
          userRole: account.role,
          accounts: accountsMap,
          character: { ...account.character },
          inventory: normalizeInventoryLabels(account.inventory.map((i) => ({ ...i }))),
          quests: ensureComboQuestsPresent(account.quests.map((q) => ({ ...q }))),
          lessonCompleted: account.lessonCompleted,
          bossDefeated: account.bossDefeated,
          completedLessonIds: account.completedLessonIds ?? (account.lessonCompleted ? ['math10_l2'] : []),
          customLessons: account.customLessons ?? [],
          earnedBadges: account.earnedBadges ?? [],
          clearedEncounterIds: account.clearedEncounterIds ?? [],
          bestEndlessWave: account.bestEndlessWave ?? 0,
          hasSeenGuide: account.hasSeenGuide ?? account.role === 'ADMIN',
          guideOpen: account.hasCharacter && account.role !== 'ADMIN' && account.hasSeenGuide === false,
          auraMessages: DEFAULT_WELCOME_MESSAGES,
          lastToast:
            account.role === 'ADMIN'
              ? 'Đăng nhập quyền Quản trị viên (ADMIN) thành công!'
              : account.hasCharacter
                ? `Chào mừng trở lại, ${account.character.displayName}!`
                : 'Vui lòng hoàn tất khởi tạo nhân vật của bạn.',
        });

        setSessionCookie({ email: account.email, role: account.role }, remember);

        return { ok: true, needsOnboarding: !account.hasCharacter };
      },

      setupCharacter: (payload) =>
        set((state) => {
          const cleanName = payload.displayName.trim();
          const updatedChar: CharacterProfile = {
            ...state.character,
            displayName: cleanName,
            avatarId: payload.avatarId,
            gradeLevel: payload.gradeLevel,
            textbookSlug: payload.textbookSlug,
          };

          const shouldShowGuide = !state.hasSeenGuide && state.userRole !== 'ADMIN';

          return {
            isAuthenticated: true,
            hasCharacter: true,
            character: updatedChar,
            guideOpen: shouldShowGuide,
            accounts: syncActiveAccount(state, {
              hasCharacter: true,
              character: updatedChar,
            }),
            lastToast: `Thiết lập thành công! Chào mừng ${cleanName} đến với STUDYVERSE.`,
          };
        }),

      logout: () => {
        clearSessionCookie();
        set((state) => ({
          accounts: syncActiveAccount(state, {}),
          isAuthenticated: false,
          hasCharacter: false,
          userEmail: '',
          userRole: 'STUDENT',
          character: createEmptyCharacter('guest'),
          completedLessonIds: [],
          customLessons: [],
          earnedBadges: [],
          clearedEncounterIds: [],
          bestEndlessWave: 0,
          hasSeenGuide: false,
          guideOpen: false,
          auraOpen: false,
          lastToast: 'Bạn đã đăng xuất và xóa phiên đăng nhập.',
        }));
      },

      deleteStudentAccount: (emailToDelete) =>
        set((state) => {
          if (state.userRole !== 'ADMIN') return state;
          const key = emailToDelete.toLowerCase();
          if (key === ADMIN_EMAIL || !state.accounts[key]) return state;

          const nextAccounts = { ...state.accounts };
          delete nextAccounts[key];
          return {
            accounts: nextAccounts,
            lastToast: `Đã xóa tài khoản ${key} khỏi hệ thống.`,
          };
        }),

      adminCreateStudentAccount: (payload) => {
        const state = get();
        if (state.userRole !== 'ADMIN') {
          return { ok: false, error: 'Chỉ Quản trị viên mới có quyền tạo tài khoản trực tiếp.' };
        }
        const email = payload.email.trim().toLowerCase();
        const password = payload.password.trim();
        const displayName = payload.displayName.trim();

        if (!email || !email.includes('@')) {
          return { ok: false, error: 'Địa chỉ email không hợp lệ.' };
        }
        if (password.length < 6) {
          return { ok: false, error: 'Mật khẩu cần tối thiểu 6 ký tự.' };
        }
        if (displayName.length < 2) {
          return { ok: false, error: 'Họ tên học sinh cần tối thiểu 2 ký tự.' };
        }
        if (email === ADMIN_EMAIL || state.accounts[email]) {
          return { ok: false, error: 'Email này đã tồn tại trong hệ thống.' };
        }

        const freshChar: CharacterProfile = {
          ...createEmptyCharacter(email),
          displayName,
          gradeLevel: payload.gradeLevel,
          textbookSlug: payload.textbookSlug,
        };
        const newAccount: StoredAccount = {
          email,
          passwordHash: hashPassword(password),
          role: 'STUDENT',
          hasCharacter: true,
          character: freshChar,
          inventory: createFreshInventory(2),
          quests: createFreshQuests(),
          lessonCompleted: false,
          bossDefeated: false,
          completedLessonIds: [],
          customLessons: [],
          earnedBadges: [],
          clearedEncounterIds: [],
          bestEndlessWave: 0,
          hasSeenGuide: false,
          isSuspended: false,
          createdAt: new Date().toISOString(),
        };

        set({
          accounts: {
            ...state.accounts,
            [email]: newAccount,
          },
          lastToast: `Đã tạo tài khoản học sinh ${displayName} (${email}) thành công!`,
        });
        return { ok: true };
      },

      adminGrantToAccount: (rawEmail, grant) => {
        const state = get();
        if (state.userRole !== 'ADMIN') return false;
        const key = rawEmail.toLowerCase();
        const target = state.accounts[key];
        if (!target || target.role === 'ADMIN') return false;

        let nextChar = { ...target.character };
        const summaryParts: string[] = [];

        const addedXp = Math.max(0, Math.floor(grant.xp ?? 0));
        const addedGold = Math.floor(grant.gold ?? 0);
        if (addedXp > 0 || addedGold !== 0) {
          const applied = applyXpAndLevel(nextChar, addedXp, 0);
          nextChar = {
            ...applied.character,
            gold: Math.max(0, applied.character.gold + addedGold),
          };
          if (addedXp > 0) summaryParts.push(`+${addedXp} KN`);
          if (addedGold > 0) summaryParts.push(`+${addedGold} điểm`);
          if (addedGold < 0) summaryParts.push(`${addedGold} điểm`);
        }

        if (grant.gradeLevel && grant.gradeLevel !== nextChar.gradeLevel) {
          nextChar = { ...nextChar, gradeLevel: grant.gradeLevel };
          summaryParts.push(`chuyển sang Lớp ${grant.gradeLevel}`);
        }

        let nextInventory = normalizeInventoryLabels(target.inventory.map((i) => ({ ...i })));
        if (grant.itemCode && (grant.itemQuantity ?? 0) > 0) {
          const qty = Math.floor(grant.itemQuantity ?? 1);
          nextInventory = nextInventory.map((item) =>
            item.code === grant.itemCode ? { ...item, quantity: item.quantity + qty } : item,
          );
          const itemName = nextInventory.find((i) => i.code === grant.itemCode)?.name ?? 'Học cụ';
          summaryParts.push(`+${qty} ${itemName}`);
        }

        let nextBadges = [...(target.earnedBadges ?? [])];
        if (grant.badgeTitle && grant.badgeTitle.trim().length > 0) {
          const title = grant.badgeTitle.trim();
          const badgeId = `admin_badge_${Date.now()}`;
          const newBadge: BadgeItem = {
            id: badgeId,
            code: badgeId,
            name: title,
            description:
              grant.badgeDescription?.trim() ||
              'Huy hiệu vinh danh do Quản trị viên STUDYVERSE trao tặng.',
            tier: 'SEASON_BOSS',
            gradeLevel: nextChar.gradeLevel,
            accentHex: '#F5B742',
            earnedAt: new Date().toISOString(),
          };
          nextBadges = [newBadge, ...nextBadges];
          summaryParts.push(`Huy hiệu "${title}"`);
        }

        let nextPasswordHash = target.passwordHash;
        if (grant.newPassword && grant.newPassword.trim().length >= 6) {
          nextPasswordHash = hashPassword(grant.newPassword.trim());
          summaryParts.push('đặt lại mật khẩu mới');
        }

        if (summaryParts.length === 0) return false;

        const updatedAccount: StoredAccount = {
          ...target,
          passwordHash: nextPasswordHash,
          character: nextChar,
          inventory: nextInventory,
          earnedBadges: nextBadges,
        };

        set({
          accounts: {
            ...state.accounts,
            [key]: updatedAccount,
          },
          lastToast: `Đã cập nhật cho ${nextChar.displayName || key}: ${summaryParts.join(', ')}.`,
        });
        return true;
      },

      adminToggleSuspendAccount: (rawEmail) =>
        set((state) => {
          if (state.userRole !== 'ADMIN') return state;
          const key = rawEmail.toLowerCase();
          const target = state.accounts[key];
          if (!target || target.role === 'ADMIN') return state;
          const nextSuspended = !target.isSuspended;
          return {
            accounts: {
              ...state.accounts,
              [key]: { ...target, isSuspended: nextSuspended },
            },
            lastToast: nextSuspended
              ? `Đã tạm khóa tài khoản ${key}.`
              : `Đã mở khóa tài khoản ${key}.`,
          };
        }),

      grantRewards: (xp, gold, reason) =>
        set((state) => {
          const result = applyXpAndLevel(state.character, xp, gold);
          return {
            character: result.character,
            accounts: syncActiveAccount(state, { character: result.character }),
            lastToast: result.leveledUp
              ? `Tăng lên Cấp ${result.character.level}! (+${xp} điểm KN, +${gold} điểm tích lũy — ${reason})`
              : `+${xp} điểm KN, +${gold} điểm tích lũy (${reason})`,
          };
        }),

      buyItem: (code) => {
        const state = get();
        const target = state.inventory.find((i) => i.code === code);
        if (!target || state.character.gold < target.priceGold) {
          set({ lastToast: 'Chưa đủ điểm tích lũy để đổi học cụ hỗ trợ này.' });
          return false;
        }

        const nextChar: CharacterProfile = {
          ...state.character,
          gold: state.character.gold - target.priceGold,
        };
        const nextInv = state.inventory.map((item) =>
          item.code === code ? { ...item, quantity: item.quantity + 1 } : item,
        );

        set({
          character: nextChar,
          inventory: nextInv,
          accounts: syncActiveAccount(state, { character: nextChar, inventory: nextInv }),
          lastToast: `Đã đổi 1x ${target.name} (-${target.priceGold} điểm tích lũy)`,
        });
        return true;
      },

      consumeItem: (code) => {
        const state = get();
        const target = state.inventory.find((i) => i.code === code);
        if (!target || target.quantity <= 0) return false;

        const nextInv = state.inventory.map((item) =>
          item.code === code ? { ...item, quantity: item.quantity - 1 } : item,
        );
        set({
          inventory: nextInv,
          accounts: syncActiveAccount(state, { inventory: nextInv }),
        });
        return true;
      },

      completeSampleLesson: () => get().completeLesson('math10_l2', 50, 25),

      completeLesson: (lessonId, xp = 50, gold = 25) => {
        const state = get();
        if (state.completedLessonIds.includes(lessonId)) return false;

        const result = applyXpAndLevel(state.character, xp, gold);
        const nextCompletedIds = [...state.completedLessonIds, lessonId];
        const updatedQuests = state.quests.map((q) => {
          if (q.status !== QuestStatus.ACTIVE) return q;
          if (q.code === 'main_complete_lesson_01') {
            return { ...q, currentCount: q.targetCount, status: QuestStatus.COMPLETED };
          }
          if (q.code === 'combo_fast_lv_01') {
            const nextCount = Math.min(q.targetCount, q.currentCount + 1);
            return {
              ...q,
              currentCount: nextCount,
              status: nextCount >= q.targetCount ? QuestStatus.COMPLETED : QuestStatus.ACTIVE,
            };
          }
          return q;
        });

        set({
          lessonCompleted: true,
          completedLessonIds: nextCompletedIds,
          character: result.character,
          quests: updatedQuests,
          accounts: syncActiveAccount(state, {
            lessonCompleted: true,
            completedLessonIds: nextCompletedIds,
            character: result.character,
            quests: updatedQuests,
          }),
          lastToast: `Hoàn thành bài giảng! +${xp} điểm KN, +${gold} điểm tích lũy • Tiến độ tự học đã cập nhật.`,
        });
        return true;
      },

      saveCustomLesson: (doc) =>
        set((state) => {
          const nextCustom = [doc, ...state.customLessons];
          return {
            customLessons: nextCustom,
            accounts: syncActiveAccount(state, { customLessons: nextCustom }),
            lastToast: `Đã lưu bài giảng Markdown "${doc.title}" vào kho tự học của bạn!`,
          };
        }),

      deleteCustomLesson: (lessonId) =>
        set((state) => {
          const nextCustom = state.customLessons.filter((l) => l.id !== lessonId);
          return {
            customLessons: nextCustom,
            accounts: syncActiveAccount(state, { customLessons: nextCustom }),
            lastToast: 'Đã xóa bài giảng Markdown khỏi kho cá nhân.',
          };
        }),

      recordEncounterVictory: ({ encounterId, bossType, xp, gold, badge }) => {
        const state = get();
        const isFirstClear = !state.clearedEncounterIds.includes(encounterId);
        const xpGranted = isFirstClear ? xp : Math.round(xp * 0.3);
        const goldGranted = isFirstClear ? gold : Math.round(gold * 0.3);
        const result = applyXpAndLevel(state.character, xpGranted, goldGranted);

        const nextCleared = isFirstClear
          ? [...state.clearedEncounterIds, encounterId]
          : state.clearedEncounterIds;

        const alreadyHasBadge = state.earnedBadges.some((b) => b.code === badge.code);
        const nextBadges = alreadyHasBadge
          ? state.earnedBadges
          : [...state.earnedBadges, { ...badge, earnedAt: new Date().toISOString() }];

        const updatedQuests = state.quests.map((q) => {
          if (q.status !== QuestStatus.ACTIVE) return q;
          if (
            (q.code === 'main_defeat_season_boss' || q.code === 'main_defeat_sentinel') &&
            bossType === BossType.SEASON_BOSS
          ) {
            return { ...q, currentCount: q.targetCount, status: QuestStatus.COMPLETED };
          }
          if (q.code === 'combo_fast_lv_01') {
            const nextCount = Math.min(q.targetCount, q.currentCount + 1);
            return {
              ...q,
              currentCount: nextCount,
              status: nextCount >= q.targetCount ? QuestStatus.COMPLETED : QuestStatus.ACTIVE,
            };
          }
          return q;
        });

        set({
          bossDefeated: true,
          character: result.character,
          clearedEncounterIds: nextCleared,
          earnedBadges: nextBadges,
          quests: updatedQuests,
          accounts: syncActiveAccount(state, {
            bossDefeated: true,
            character: result.character,
            clearedEncounterIds: nextCleared,
            earnedBadges: nextBadges,
            quests: updatedQuests,
          }),
          lastToast: !alreadyHasBadge
            ? `Đạt Huy hiệu: "${badge.name}"! (+${xpGranted} điểm KN, +${goldGranted} điểm tích lũy)`
            : `Hoàn thành bài đánh giá (+${xpGranted} điểm KN, +${goldGranted} điểm tích lũy)!`,
        });

        return {
          isFirstClear,
          badgeUnlocked: !alreadyHasBadge,
          xpGranted,
          goldGranted,
        };
      },

      recordEndlessWave: ({ grade, waveCleared }) => {
        const state = get();
        const xpReward = 35;
        const goldReward = 20;
        const result = applyXpAndLevel(state.character, xpReward, goldReward);
        const nextBest = Math.max(state.bestEndlessWave, waveCleared);

        let badgeUnlocked: BadgeItem | null = null;
        let nextBadges = state.earnedBadges;
        if (waveCleared >= 3) {
          const endlessBadge = createEndlessBadge(grade);
          if (!state.earnedBadges.some((b) => b.code === endlessBadge.code)) {
            badgeUnlocked = { ...endlessBadge, earnedAt: new Date().toISOString() };
            nextBadges = [...state.earnedBadges, badgeUnlocked];
          }
        }

        const updatedQuests = state.quests.map((q) => {
          if (q.code === 'combo_endless_rush' && q.status === QuestStatus.ACTIVE) {
            const nextCount = Math.min(q.targetCount, Math.max(q.currentCount, waveCleared));
            return {
              ...q,
              currentCount: nextCount,
              status: nextCount >= q.targetCount ? QuestStatus.COMPLETED : QuestStatus.ACTIVE,
            };
          }
          return q;
        });

        set({
          character: result.character,
          bestEndlessWave: nextBest,
          earnedBadges: nextBadges,
          quests: updatedQuests,
          accounts: syncActiveAccount(state, {
            character: result.character,
            bestEndlessWave: nextBest,
            earnedBadges: nextBadges,
            quests: updatedQuests,
          }),
          lastToast: badgeUnlocked
            ? `Hoàn thành Chặng ${waveCleared} • Mở khóa "${badgeUnlocked.name}" (+${xpReward} điểm KN, +${goldReward} điểm)!`
            : `Hoàn thành Chặng ${waveCleared} Ôn tập Liên tục (+${xpReward} điểm KN, +${goldReward} điểm tích lũy)`,
        });

        return { badgeUnlocked };
      },

      claimQuest: (questId) =>
        set((state) => {
          const quest = state.quests.find((q) => q.id === questId);
          if (!quest || quest.status !== QuestStatus.COMPLETED) return state;

          const result = applyXpAndLevel(state.character, quest.rewardXp, quest.rewardGold);
          const nextQuests = state.quests.map((q) =>
            q.id === questId ? { ...q, status: QuestStatus.CLAIMED } : q,
          );
          return {
            character: result.character,
            quests: nextQuests,
            accounts: syncActiveAccount(state, {
              character: result.character,
              quests: nextQuests,
            }),
            lastToast: `Đã nhận thưởng nhiệm vụ "${quest.title}": +${quest.rewardXp} điểm KN, +${quest.rewardGold} điểm tích lũy!`,
          };
        }),

      skipQuest: (questId) =>
        set((state) => {
          const quest = state.quests.find((q) => q.id === questId);
          if (!quest || !quest.skippable || quest.status !== QuestStatus.ACTIVE) return state;

          const nextQuests = state.quests.map((q) =>
            q.id === questId ? { ...q, status: QuestStatus.SKIPPED } : q,
          );
          return {
            quests: nextQuests,
            accounts: syncActiveAccount(state, { quests: nextQuests }),
            lastToast: `Đã bỏ qua nhiệm vụ kết hợp "${quest.title}". Bạn có thể bật lại bất kỳ lúc nào.`,
          };
        }),

      restoreQuest: (questId) =>
        set((state) => {
          const quest = state.quests.find((q) => q.id === questId);
          if (!quest || quest.status !== QuestStatus.SKIPPED) return state;

          const nextQuests = state.quests.map((q) =>
            q.id === questId ? { ...q, status: QuestStatus.ACTIVE } : q,
          );
          return {
            quests: nextQuests,
            accounts: syncActiveAccount(state, { quests: nextQuests }),
            lastToast: `Đã khôi phục nhiệm vụ kết hợp "${quest.title}"!`,
          };
        }),

      openAura: (contextLabel, hintPayload) =>
        set((state) => ({
          auraOpen: true,
          auraContextLabel: contextLabel ?? state.auraContextLabel,
          auraHintPayload: hintPayload !== undefined ? hintPayload : state.auraHintPayload,
        })),

      closeAura: () => set({ auraOpen: false }),

      sendAuraMessage: (text) =>
        set((state) => {
          const trimmed = text.trim();
          if (!trimmed) return state;
          const lower = trimmed.toLowerCase();

          let reply =
            'Hãy thử tách bài toán thành 2 bước nhỏ: (1) Xác định giả thiết & ký hiệu toán/lý cốt lõi, (2) Kiểm tra điều kiện biên hoặc đơn vị. Bạn đang vướng ở bước nào?';

          if (lower.includes('đáp án') || lower.includes('chọn câu nào') || lower.includes('kết quả')) {
            reply =
              'Chế độ Bảo mật Đáp án đang kích hoạt: Tôi không thể cung cấp trực tiếp đáp án khi bài đánh giá chưa kết thúc. Gợi ý phương pháp giải: ' +
              (state.auraHintPayload ?? 'Hãy kiểm tra lại điều kiện xác định, đầu mút hoặc công thức nền tảng của chuyên đề.');
          } else if (state.auraHintPayload) {
            reply = `Gợi ý tư duy cho câu hỏi hiện tại: ${state.auraHintPayload}`;
          }

          return {
            auraMessages: [
              ...state.auraMessages,
              { id: `u_${Date.now()}`, role: 'user', text: trimmed },
              { id: `a_${Date.now() + 1}`, role: 'assistant', text: reply },
            ],
          };
        }),

      openGuide: () => set({ guideOpen: true }),

      closeGuide: () =>
        set((state) => ({
          guideOpen: false,
          hasSeenGuide: true,
          accounts: syncActiveAccount(state, { hasSeenGuide: true }),
        })),

      completeGuide: () =>
        set((state) => ({
          guideOpen: false,
          hasSeenGuide: true,
          accounts: syncActiveAccount(state, { hasSeenGuide: true }),
          lastToast: 'Bạn đã sẵn sàng! Có thể mở lại Hướng dẫn bất kỳ lúc nào trong Menu 3 gạch (☰).',
        })),

      clearToast: () => set({ lastToast: null }),
    }),
    {
      name: 'studyverse_auth_v3',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        hasCharacter: state.hasCharacter,
        userEmail: state.userEmail,
        userRole: state.userRole,
        accounts: state.accounts,
        character: state.character,
        inventory: state.inventory,
        quests: state.quests,
        lessonCompleted: state.lessonCompleted,
        bossDefeated: state.bossDefeated,
        completedLessonIds: state.completedLessonIds,
        customLessons: state.customLessons,
        earnedBadges: state.earnedBadges,
        clearedEncounterIds: state.clearedEncounterIds,
        bestEndlessWave: state.bestEndlessWave,
        hasSeenGuide: state.hasSeenGuide,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
