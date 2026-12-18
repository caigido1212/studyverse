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
  earnedBadges?: BadgeItem[];
  clearedEncounterIds?: string[];
  bestEndlessWave?: number;
}

const ADMIN_EMAIL = (process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? 'admin@studyverse.vn').toLowerCase();
const ADMIN_PASSWORD_HASH =
  process.env.NEXT_PUBLIC_ADMIN_PASS_HASH ??
  '8f19a1910cbd0758f13388c29307ebdc687d0ef8073d3fe44ddb8be3a7a20f23';

function createFreshInventory(startingQty = 1): InventoryItem[] {
  return [
    {
      code: 'hp_potion',
      name: 'Elixir of Clarity',
      description: 'Hồi 35% Max HP ngay lập tức trong trận đấu (tối đa 2 bình/trận).',
      type: ItemType.CONSUMABLE,
      priceGold: 40,
      quantity: startingQty,
    },
    {
      code: 'aegis_scroll',
      name: 'Aegis Scroll',
      description: 'Chặn sát thương 1 lần trả lời sai kế tiếp và giữ nguyên chuỗi Combo.',
      type: ItemType.CONSUMABLE,
      priceGold: 50,
      quantity: startingQty,
    },
    {
      code: 'oracle_crystal',
      name: 'Oracle Crystal',
      description: 'Mở gợi ý Socratic chuyên sâu từ AURA mà không mất lượt.',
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
      title: 'Giải mã Codex Tiên Đề',
      description: 'Hoàn thành bài học mẫu trong Lesson Codex kèm câu hỏi Checkpoint.',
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
      title: 'Chinh phục Boss Mùa Thi (SS1–SS4)',
      description: 'Đánh bại bất kỳ Boss mùa (Giữa Kì 1 → Cuối Kì 2) nào tại Toán 10–12 để nhận Huy hiệu.',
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
      title: 'Liên Kết Đa Vùng: Học + Thực Chiến (Lên LV nhanh)',
      description: 'Kết hợp 2 mục tiêu: hoàn thành Lesson Codex và hạ 1 Elite hoặc Season Boss bất kỳ. (Có thể Skip nếu muốn đi thẳng tuyến chính.)',
      status: QuestStatus.ACTIVE,
      currentCount: 0,
      targetCount: 2,
      rewardXp: 240,
      rewardGold: 110,
      skippable: true,
      linkedRealms: ['Axiom Spire (Toán)', 'Boss Arena (4 SS / Elite)'],
    },
    {
      id: 'uq_combo_02',
      code: 'combo_endless_rush',
      type: QuestType.CROSS_REALM_COMBO,
      title: 'Liên Kết Vô Tận: Tập Huấn Đa Chiều (Lên LV nhanh)',
      description: 'Vượt mốc 3 Wave trong chế độ Endless Toán (Lớp 10, 11 hoặc 12) để nhận gói XP tăng tốc. (Có thể Skip.)',
      status: QuestStatus.ACTIVE,
      currentCount: 0,
      targetCount: 3,
      rewardXp: 280,
      rewardGold: 130,
      skippable: true,
      linkedRealms: ['Chiều 10–12', 'Endless Arena'],
    },
    {
      id: 'uq_daily_01',
      code: 'daily_ready_for_battle',
      type: QuestType.DAILY,
      title: 'Khởi hành tại Nexus Citadel',
      description: 'Tạo nhân vật và bước vào Nexus Citadel để nhận quỹ khởi đầu.',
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
  const codes = new Set(existing.map((q) => q.code));
  const merged = [...existing];
  for (const dq of defaults) {
    if (dq.type === QuestType.CROSS_REALM_COMBO && !codes.has(dq.code)) {
      merged.push(dq);
    }
  }
  return merged;
}

function createEmptyCharacter(email: string): CharacterProfile {
  return {
    id: `char_${email.replace(/[^a-z0-9]/gi, '_')}`,
    displayName: '',
    avatarId: 'scholar_arcane',
    equippedTitle: 'Tân Học Giả',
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
      displayName: 'Admin STUDYVERSE',
      avatarId: 'scholar_sage',
      equippedTitle: 'Kiến Trúc Sư Aetheria',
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
    text: 'Chào Học giả! Ta là AURA — tinh linh dẫn đường của Aetheria. Khi gặp bài khó hoặc muốn phân tích lỗi sai sau trận Boss, cứ hỏi ta. Trong trận đấu đang diễn ra, ta sẽ chỉ gợi mở từng bước chứ không tiết lộ đáp án đâu nhé!',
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
  earnedBadges: BadgeItem[];
  clearedEncounterIds: string[];
  bestEndlessWave: number;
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

  grantRewards: (xp: number, gold: number, reason: string) => void;
  buyItem: (code: InventoryItem['code']) => boolean;
  consumeItem: (code: InventoryItem['code']) => boolean;
  completeSampleLesson: () => boolean;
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
      | 'earnedBadges'
      | 'clearedEncounterIds'
      | 'bestEndlessWave'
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
      earnedBadges: overrides.earnedBadges ?? state.earnedBadges,
      clearedEncounterIds: overrides.clearedEncounterIds ?? state.clearedEncounterIds,
      bestEndlessWave: overrides.bestEndlessWave ?? state.bestEndlessWave,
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
      earnedBadges: [],
      clearedEncounterIds: [],
      bestEndlessWave: 0,
      auraOpen: false,
      auraContextLabel: 'Nexus Citadel • Trợ lý Socratic',
      auraHintPayload: null,
      auraMessages: DEFAULT_WELCOME_MESSAGES,
      lastToast: null,

      setHasHydrated: (v) => set({ hasHydrated: v }),

      restoreSessionFromCookie: () => {
        const cookie = getSessionCookie();
        const state = get();

        if (state.isAuthenticated && cookie && state.userEmail.toLowerCase() === cookie.email) {
          const syncedQuests = ensureComboQuestsPresent(state.quests);
          if (syncedQuests.length !== state.quests.length) {
            set({ quests: syncedQuests });
          }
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
          inventory: account.inventory.map((i) => ({ ...i })),
          quests: ensureComboQuestsPresent(account.quests.map((q) => ({ ...q }))),
          lessonCompleted: account.lessonCompleted,
          bossDefeated: account.bossDefeated,
          earnedBadges: account.earnedBadges ?? [],
          clearedEncounterIds: account.clearedEncounterIds ?? [],
          bestEndlessWave: account.bestEndlessWave ?? 0,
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
          earnedBadges: [],
          clearedEncounterIds: [],
          bestEndlessWave: 0,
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
          earnedBadges: [],
          clearedEncounterIds: [],
          bestEndlessWave: 0,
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

        set({
          isAuthenticated: true,
          hasCharacter: account.hasCharacter,
          userEmail: account.email,
          userRole: account.role,
          accounts: accountsMap,
          character: { ...account.character },
          inventory: account.inventory.map((i) => ({ ...i })),
          quests: ensureComboQuestsPresent(account.quests.map((q) => ({ ...q }))),
          lessonCompleted: account.lessonCompleted,
          bossDefeated: account.bossDefeated,
          earnedBadges: account.earnedBadges ?? [],
          clearedEncounterIds: account.clearedEncounterIds ?? [],
          bestEndlessWave: account.bestEndlessWave ?? 0,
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

          return {
            isAuthenticated: true,
            hasCharacter: true,
            character: updatedChar,
            accounts: syncActiveAccount(state, {
              hasCharacter: true,
              character: updatedChar,
            }),
            lastToast: `Khởi tạo thành công! Chào mừng Học giả ${cleanName} đến với Aetheria!`,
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
          earnedBadges: [],
          clearedEncounterIds: [],
          bestEndlessWave: 0,
          auraOpen: false,
          lastToast: 'Bạn đã đăng xuất và xóa cookie phiên đăng nhập.',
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
            lastToast: `Đã xóa tài khoản ${key}.`,
          };
        }),

      grantRewards: (xp, gold, reason) =>
        set((state) => {
          const result = applyXpAndLevel(state.character, xp, gold);
          return {
            character: result.character,
            accounts: syncActiveAccount(state, { character: result.character }),
            lastToast: result.leveledUp
              ? `LEVEL UP Lv.${result.character.level}! (+${xp} XP, +${gold} Gold — ${reason})`
              : `+${xp} XP, +${gold} Gold (${reason})`,
          };
        }),

      buyItem: (code) => {
        const state = get();
        const target = state.inventory.find((i) => i.code === code);
        if (!target || state.character.gold < target.priceGold) {
          set({ lastToast: 'Không đủ Gold để mua vật phẩm này!' });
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
          lastToast: `Đã mua 1x ${target.name} (-${target.priceGold} Gold)`,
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

      completeSampleLesson: () => {
        const state = get();
        if (state.lessonCompleted) return false;

        const result = applyXpAndLevel(state.character, 50, 25);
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
          character: result.character,
          quests: updatedQuests,
          accounts: syncActiveAccount(state, {
            lessonCompleted: true,
            character: result.character,
            quests: updatedQuests,
          }),
          lastToast: 'Hoàn thành Lesson Codex! +50 XP, +25 Gold • Tiến độ Quest đã cập nhật!',
        });
        return true;
      },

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
            ? `NHẬN HUY HIỆU: "${badge.name}"! (+${xpGranted} XP, +${goldGranted} Gold)`
            : `Chiến thắng (+${xpGranted} XP, +${goldGranted} Gold)!`,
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
            ? `ENDLESS WAVE ${waveCleared} • Mở khóa "${badgeUnlocked.name}" (+${xpReward} XP, +${goldReward}G)!`
            : `Vượt Endless Wave ${waveCleared}! (+${xpReward} XP, +${goldReward} Gold)`,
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
            lastToast: `Đã nhận thưởng Quest "${quest.title}": +${quest.rewardXp} XP, +${quest.rewardGold} Gold!`,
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
            lastToast: `Đã bỏ qua (Skip) nhiệm vụ kết hợp "${quest.title}". Bạn có thể bật lại bất kỳ lúc nào.`,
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
              'Anti-Spoiler Guard đang bật: Ta không thể tiết lộ trực tiếp đáp án khi thử thách chưa kết thúc. Tuy nhiên ta có thể gợi ý hướng tư duy: ' +
              (state.auraHintPayload ?? 'Hãy kiểm tra lại điều kiện đầu mút hoặc công thức gốc của chương nhé!');
          } else if (state.auraHintPayload) {
            reply = `Gợi ý Socratic cho thử thách hiện tại: ${state.auraHintPayload}`;
          }

          return {
            auraMessages: [
              ...state.auraMessages,
              { id: `u_${Date.now()}`, role: 'user', text: trimmed },
              { id: `a_${Date.now() + 1}`, role: 'assistant', text: reply },
            ],
          };
        }),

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
        earnedBadges: state.earnedBadges,
        clearedEncounterIds: state.clearedEncounterIds,
        bestEndlessWave: state.bestEndlessWave,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
