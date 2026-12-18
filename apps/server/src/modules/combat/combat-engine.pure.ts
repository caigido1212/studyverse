import {
  ACTION_CONFIG,
  BattleAction,
  BattleStateSnapshot,
  BattleStatus,
  MAX_FOCUS,
  calculateCombatDamage,
} from '@studyverse/shared';

export interface ResolveTurnInput {
  state: BattleStateSnapshot;
  playerBaseAtk: number;
  bossBaseAtk: number;
  bossShieldThreshold: number;
  bossShieldHitsReq: number;
  action: BattleAction;
  isCorrect: boolean;
  topicTag: string;
}

export interface ResolveTurnOutput {
  nextState: BattleStateSnapshot;
  damageToBoss: number;
  damageToPlayer: number;
  shieldTriggered: boolean;
  shieldBroken: boolean;
  logMessage: string;
}

/**
 * Pure, deterministic turn resolver for STUDYVERSE Boss Battles.
 * Easy to unit-test in isolation without database dependencies.
 */
export function resolveCombatTurn(input: ResolveTurnInput): ResolveTurnOutput {
  const { state, action, isCorrect } = input;
  const cfg = ACTION_CONFIG[action];
  const next: BattleStateSnapshot = {
    ...state,
    weakTopicTags: [...state.weakTopicTags],
    turnCount: state.turnCount + 1,
  };

  let damageToBoss = 0;
  let damageToPlayer = 0;
  let shieldTriggered = false;
  let shieldBroken = false;
  let logMessage = '';

  const hadShield = next.bossShieldRemaining > 0;
  const wasStunned = next.bossStunned;

  // Spend Focus before resolving the turn
  next.playerFocus = Math.max(0, next.playerFocus - cfg.focusCost);
  next.bossStunned = false;

  if (isCorrect) {
    damageToBoss = calculateCombatDamage({
      baseAtk: input.playerBaseAtk,
      action,
      comboCount: next.comboCount,
      bossHasShield: hadShield,
      bossStunned: wasStunned,
    });

    next.bossHp = Math.max(0, next.bossHp - damageToBoss);
    next.comboCount += 1;
    next.playerFocus = Math.min(MAX_FOCUS, next.playerFocus + cfg.focusGainOnHit);

    if (hadShield) {
      const shieldBreakPower = cfg.piercesShield ? 2 : 1;
      next.bossShieldRemaining = Math.max(0, next.bossShieldRemaining - shieldBreakPower);
      if (next.bossShieldRemaining === 0 && next.bossHp > 0) {
        shieldBroken = true;
        next.bossStunned = true;
      }
    }

    // Trigger Entropy Shield once when crossing threshold (e.g. <= 40% HP)
    if (
      !next.bossShieldTriggered &&
      next.bossHp > 0 &&
      next.bossHp / next.bossMaxHp <= input.bossShieldThreshold
    ) {
      next.bossShieldTriggered = true;
      next.bossShieldRemaining = input.bossShieldHitsReq;
      shieldTriggered = true;
    }

    if (next.bossHp <= 0) {
      next.status = BattleStatus.VICTORY;
      logMessage = `Đòn ${cfg.label} gây ${damageToBoss} sát thương — Bạn đã thanh tẩy Boss!`;
    } else if (shieldBroken) {
      logMessage = `VỠ KHIÊN! Đòn ${cfg.label} gây ${damageToBoss} DMG và làm Boss choáng 1 lượt!`;
    } else if (shieldTriggered) {
      logMessage = `Đòn ${cfg.label} gây ${damageToBoss} DMG! Boss kích hoạt Khiên Hỗn Loạn!`;
    } else {
      logMessage = `Chính xác! ${cfg.label} gây ${damageToBoss} sát thương (Combo x${next.comboCount}).`;
    }
  } else {
    if (!next.weakTopicTags.includes(input.topicTag)) {
      next.weakTopicTags.push(input.topicTag);
    }

    if (next.aegisActive) {
      next.aegisActive = false;
      logMessage = 'Aegis Scroll hấp thụ toàn bộ sát thương và bảo toàn chuỗi Combo!';
    } else {
      next.comboCount = 0;
      damageToPlayer = wasStunned
        ? 0
        : Math.round(input.bossBaseAtk * cfg.incomingDamageMultiplierOnMiss);
      next.playerHp = Math.max(0, next.playerHp - damageToPlayer);

      if (next.playerHp <= 0) {
        next.status = BattleStatus.DEFEAT;
        logMessage = `Bạn chịu ${damageToPlayer} sát thương và gục ngã. Xem Weakness Report để ôn tập!`;
      } else if (wasStunned) {
        logMessage = 'Đáp án chưa đúng nhưng Boss đang bị choáng nên không thể phản công!';
      } else {
        logMessage = `Sai rồi! Boss phản công gây ${damageToPlayer} sát thương.`;
      }
    }
  }

  return {
    nextState: next,
    damageToBoss,
    damageToPlayer,
    shieldTriggered,
    shieldBroken,
    logMessage,
  };
}
