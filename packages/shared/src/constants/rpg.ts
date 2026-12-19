import { BattleAction } from '../enums';

export const MAX_FOCUS = 4;
export const MAX_COMBO_BONUS_STACK = 5;
export const BOSS_SHIELD_STRIKE_MULTIPLIER = 0.3;

export const ACTION_CONFIG: Record<
  BattleAction,
  {
    label: string;
    subtitle: string;
    focusCost: number;
    focusGainOnHit: number;
    skillMultiplier: number;
    incomingDamageMultiplierOnMiss: number;
    piercesShield: boolean;
  }
> = {
  [BattleAction.STRIKE]: {
    label: 'Giải chuẩn',
    subtitle: 'Phương án cơ bản (+1 Điểm tập trung)',
    focusCost: 0,
    focusGainOnHit: 1,
    skillMultiplier: 1.0,
    incomingDamageMultiplierOnMiss: 1.0,
    piercesShield: false,
  },
  [BattleAction.OVERDRIVE]: {
    label: 'Giải nâng cao',
    subtitle: 'Hiệu quả x1.8 • Vượt chướng ngại (2 Tập trung)',
    focusCost: 2,
    focusGainOnHit: 0,
    skillMultiplier: 1.8,
    incomingDamageMultiplierOnMiss: 1.0,
    piercesShield: true,
  },
  [BattleAction.GUARD_SCAN]: {
    label: 'Phân tích an toàn',
    subtitle: 'Giảm 50% mất độ bền khi sai (1 Tập trung)',
    focusCost: 1,
    focusGainOnHit: 0,
    skillMultiplier: 0.7,
    incomingDamageMultiplierOnMiss: 0.5,
    piercesShield: false,
  },
};

/**
 * XP required to advance from level L to L + 1:
 * XP_req(L) = 100 + 40*(L-1) + 15*(L-1)^2
 */
export function xpRequiredForLevel(level: number): number {
  const safeLevel = Math.max(1, Math.floor(level));
  const delta = safeLevel - 1;
  return 100 + 40 * delta + 15 * delta * delta;
}

export function calculateCharacterStats(level: number): { maxHp: number; baseAtk: number } {
  const safeLevel = Math.max(1, Math.floor(level));
  return {
    maxHp: 100 + (safeLevel - 1) * 8,
    baseAtk: 20 + (safeLevel - 1) * 2,
  };
}

export function calculateCombatDamage(params: {
  baseAtk: number;
  action: BattleAction;
  comboCount: number;
  bossHasShield: boolean;
  bossStunned: boolean;
}): number {
  const cfg = ACTION_CONFIG[params.action];
  const comboMult = 1 + 0.1 * Math.min(Math.max(0, params.comboCount), MAX_COMBO_BONUS_STACK);
  const shieldFactor =
    params.bossHasShield && !cfg.piercesShield ? BOSS_SHIELD_STRIKE_MULTIPLIER : 1.0;
  const stunFactor = params.bossStunned ? 1.5 : 1.0;

  return Math.max(
    1,
    Math.round(params.baseAtk * cfg.skillMultiplier * comboMult * shieldFactor * stunFactor),
  );
}
