'use client';

import { create } from 'zustand';
import {
  CharacterProfile,
  InventoryItem,
  QuestItem,
  QuestStatus,
  calculateCharacterStats,
  xpRequiredForLevel,
} from '@studyverse/shared';
import {
  INITIAL_CHARACTER,
  INITIAL_INVENTORY,
  INITIAL_QUESTS,
} from '@/lib/sampleWorld';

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

interface GameStoreState {
  isAuthenticated: boolean;
  userEmail: string;
  character: CharacterProfile;
  inventory: InventoryItem[];
  quests: QuestItem[];
  lessonCompleted: boolean;
  bossDefeated: boolean;
  auraOpen: boolean;
  auraContextLabel: string;
  auraHintPayload: string | null;
  auraMessages: TutorChatMessage[];
  lastToast: string | null;

  loginDemo: (email: string) => void;
  registerDemo: (email: string) => void;
  setupCharacter: (payload: OnboardingPayload) => void;
  logout: () => void;

  grantRewards: (xp: number, gold: number, reason: string) => void;
  buyItem: (code: InventoryItem['code']) => boolean;
  consumeItem: (code: InventoryItem['code']) => boolean;
  completeSampleLesson: () => boolean;
  recordBossVictory: (xp: number, gold: number) => void;
  claimQuest: (questId: string) => void;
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

export const useGameStore = create<GameStoreState>((set, get) => ({
  isAuthenticated: true,
  userEmail: 'scholar@studyverse.vn',
  character: INITIAL_CHARACTER,
  inventory: INITIAL_INVENTORY,
  quests: INITIAL_QUESTS,
  lessonCompleted: false,
  bossDefeated: false,
  auraOpen: false,
  auraContextLabel: 'Nexus Citadel • Trợ lý Socratic',
  auraHintPayload: null,
  auraMessages: [
    {
      id: 'm_welcome',
      role: 'assistant',
      text: 'Chào Học giả! Ta là AURA — tinh linh dẫn đường của Aetheria. Khi gặp bài khó hoặc muốn phân tích lỗi sai sau trận Boss, cứ hỏi ta. Trong trận đấu đang diễn ra, ta sẽ chỉ gợi mở từng bước chứ không tiết lộ đáp án đâu nhé!',
    },
  ],
  lastToast: null,

  loginDemo: (email) =>
    set({
      isAuthenticated: true,
      userEmail: email.trim() || 'scholar@studyverse.vn',
      lastToast: `Đăng nhập thành công (${email.trim() || 'scholar@studyverse.vn'})!`,
    }),

  registerDemo: (email) =>
    set({
      isAuthenticated: true,
      userEmail: email.trim() || 'new-scholar@studyverse.vn',
      lastToast: 'Tạo tài khoản thành công! Hãy khởi tạo nhân vật Arcane Scholar của bạn.',
    }),

  setupCharacter: (payload) =>
    set((state) => ({
      isAuthenticated: true,
      character: {
        ...state.character,
        displayName: payload.displayName.trim() || state.character.displayName,
        avatarId: payload.avatarId,
        gradeLevel: payload.gradeLevel,
        textbookSlug: payload.textbookSlug,
      },
      lastToast: `Chào mừng Học giả ${payload.displayName.trim() || state.character.displayName} đến với Aetheria!`,
    })),

  logout: () =>
    set({
      isAuthenticated: false,
      lastToast: 'Bạn đã đăng xuất khỏi Nexus Citadel.',
    }),

  grantRewards: (xp, gold, reason) =>
    set((state) => {
      const result = applyXpAndLevel(state.character, xp, gold);
      return {
        character: result.character,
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

    set({
      character: {
        ...state.character,
        gold: state.character.gold - target.priceGold,
      },
      inventory: state.inventory.map((item) =>
        item.code === code ? { ...item, quantity: item.quantity + 1 } : item,
      ),
      lastToast: `Đã mua 1x ${target.name} (-${target.priceGold} Gold)`,
    });
    return true;
  },

  consumeItem: (code) => {
    const state = get();
    const target = state.inventory.find((i) => i.code === code);
    if (!target || target.quantity <= 0) return false;

    set({
      inventory: state.inventory.map((item) =>
        item.code === code ? { ...item, quantity: item.quantity - 1 } : item,
      ),
    });
    return true;
  },

  completeSampleLesson: () => {
    const state = get();
    if (state.lessonCompleted) return false;

    const result = applyXpAndLevel(state.character, 50, 25);
    const updatedQuests = state.quests.map((q) =>
      q.code === 'main_complete_lesson_01' && q.status === QuestStatus.ACTIVE
        ? { ...q, currentCount: q.targetCount, status: QuestStatus.COMPLETED }
        : q,
    );

    set({
      lessonCompleted: true,
      character: result.character,
      quests: updatedQuests,
      lastToast: 'Hoàn thành Lesson Codex! +50 XP, +25 Gold • Quest chính đã sẵn sàng nhận thưởng!',
    });
    return true;
  },

  recordBossVictory: (xp, gold) =>
    set((state) => {
      const isFirst = !state.bossDefeated;
      const actualXp = isFirst ? xp : Math.round(xp * 0.3);
      const actualGold = isFirst ? gold : Math.round(gold * 0.3);
      const result = applyXpAndLevel(state.character, actualXp, actualGold);

      const updatedQuests = state.quests.map((q) =>
        q.code === 'main_defeat_sentinel' && q.status === QuestStatus.ACTIVE
          ? { ...q, currentCount: q.targetCount, status: QuestStatus.COMPLETED }
          : q,
      );

      return {
        bossDefeated: true,
        character: result.character,
        quests: updatedQuests,
        lastToast: isFirst
          ? `FIRST CLEAR! +${actualXp} XP, +${actualGold} Gold • Thanh tẩy Vệ Binh Giao Hợp!`
          : `Chiến thắng tái đấu (30% thưởng): +${actualXp} XP, +${actualGold} Gold`,
      };
    }),

  claimQuest: (questId) =>
    set((state) => {
      const quest = state.quests.find((q) => q.id === questId);
      if (!quest || quest.status !== QuestStatus.COMPLETED) return state;

      const result = applyXpAndLevel(state.character, quest.rewardXp, quest.rewardGold);
      return {
        character: result.character,
        quests: state.quests.map((q) =>
          q.id === questId ? { ...q, status: QuestStatus.CLAIMED } : q,
        ),
        lastToast: `Đã nhận thưởng Quest "${quest.title}": +${quest.rewardXp} XP, +${quest.rewardGold} Gold!`,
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
}));
