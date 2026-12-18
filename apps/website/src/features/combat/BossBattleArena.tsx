'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Bot,
  Flame,
  Heart,
  RotateCcw,
  Shield,
  ShieldAlert,
  Sparkles,
  Swords,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  ACTION_CONFIG,
  BattleAction,
  BattleStatus,
  MAX_FOCUS,
  calculateCombatDamage,
} from '@studyverse/shared';
import { MathText } from '@/components/MathText';
import { StatBar } from '@/components/StatBar';
import { SAMPLE_BATTLE_QUESTIONS, SAMPLE_BOSS } from '@/lib/sampleWorld';
import { useGameStore } from '@/stores/gameStore';

interface CombatSnapshot {
  status: BattleStatus;
  playerHp: number;
  bossHp: number;
  focus: number;
  combo: number;
  aegisActive: boolean;
  potionsUsed: number;
  shieldRemaining: number;
  shieldTriggered: boolean;
  bossStunned: boolean;
  questionIndex: number;
  weakTopics: string[];
  logs: string[];
  lastExplanation: string | null;
}

function createInitialCombat(playerMaxHp: number): CombatSnapshot {
  return {
    status: BattleStatus.IN_PROGRESS,
    playerHp: playerMaxHp,
    bossHp: SAMPLE_BOSS.maxHp,
    focus: 1,
    combo: 0,
    aegisActive: false,
    potionsUsed: 0,
    shieldRemaining: 0,
    shieldTriggered: false,
    bossStunned: false,
    questionIndex: 0,
    weakTopics: [],
    logs: [
      `Trận đấu bắt đầu! ${SAMPLE_BOSS.name} xuất hiện với ${SAMPLE_BOSS.maxHp} HP.`,
      'Mẹo chiến thuật: Tích 2 Focus bằng Strike để tung Overdrive phá Khiên Hỗn Loạn!',
    ],
    lastExplanation: null,
  };
}

export function BossBattleArena() {
  const { character, inventory, consumeItem, recordBossVictory, openAura } = useGameStore();
  const [battle, setBattle] = useState<CombatSnapshot>(() =>
    createInitialCombat(character.maxHp),
  );
  const [selectedAction, setSelectedAction] = useState<BattleAction>(BattleAction.STRIKE);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const currentQuestion =
    SAMPLE_BATTLE_QUESTIONS[battle.questionIndex % SAMPLE_BATTLE_QUESTIONS.length];

  const potionQty = inventory.find((i) => i.code === 'hp_potion')?.quantity ?? 0;
  const aegisQty = inventory.find((i) => i.code === 'aegis_scroll')?.quantity ?? 0;
  const oracleQty = inventory.find((i) => i.code === 'oracle_crystal')?.quantity ?? 0;

  const handleUsePotion = () => {
    if (battle.status !== BattleStatus.IN_PROGRESS || battle.potionsUsed >= 2) return;
    if (!consumeItem('hp_potion')) return;
    const heal = Math.round(character.maxHp * 0.35);
    setBattle((prev) => ({
      ...prev,
      playerHp: Math.min(character.maxHp, prev.playerHp + heal),
      potionsUsed: prev.potionsUsed + 1,
      logs: [`Dùng Elixir of Clarity hồi +${heal} HP!`, ...prev.logs].slice(0, 6),
    }));
  };

  const handleUseAegis = () => {
    if (battle.status !== BattleStatus.IN_PROGRESS || battle.aegisActive) return;
    if (!consumeItem('aegis_scroll')) return;
    setBattle((prev) => ({
      ...prev,
      aegisActive: true,
      logs: ['Kích hoạt Aegis Scroll: chặn 1 đòn phản công nếu trả lời sai!', ...prev.logs].slice(
        0,
        6,
      ),
    }));
  };

  const handleUseOracle = () => {
    if (battle.status !== BattleStatus.IN_PROGRESS) return;
    if (!consumeItem('oracle_crystal')) return;
    openAura(
      `Boss Battle (Active) • ${SAMPLE_BOSS.name}`,
      currentQuestion.hint,
    );
  };

  const handleExecuteTurn = () => {
    if (battle.status !== BattleStatus.IN_PROGRESS || !selectedOption) return;
    const cfg = ACTION_CONFIG[selectedAction];
    if (battle.focus < cfg.focusCost) return;

    const isCorrect = selectedOption === currentQuestion.correctOptionId;
    let nextFocus = Math.max(0, battle.focus - cfg.focusCost);
    let nextBossHp = battle.bossHp;
    let nextPlayerHp = battle.playerHp;
    let nextCombo = battle.combo;
    let nextAegis = battle.aegisActive;
    let nextShield = battle.shieldRemaining;
    let nextShieldTriggered = battle.shieldTriggered;
    let nextStunned = false;
    let nextStatus: BattleStatus = BattleStatus.IN_PROGRESS;
    const nextWeak = [...battle.weakTopics];
    let logLine = '';

    const hadShield = battle.shieldRemaining > 0;
    const wasStunned = battle.bossStunned;

    if (isCorrect) {
      const dmg = calculateCombatDamage({
        baseAtk: character.baseAtk,
        action: selectedAction,
        comboCount: battle.combo,
        bossHasShield: hadShield,
        bossStunned: wasStunned,
      });
      nextBossHp = Math.max(0, battle.bossHp - dmg);
      nextCombo += 1;
      nextFocus = Math.min(MAX_FOCUS, nextFocus + cfg.focusGainOnHit);

      if (hadShield) {
        const breakPower = cfg.piercesShield ? 2 : 1;
        nextShield = Math.max(0, nextShield - breakPower);
        if (nextShield === 0 && nextBossHp > 0) {
          nextStunned = true;
          logLine = `VỠ KHIÊN! ${cfg.label} gây ${dmg} DMG — Boss bị choáng 1 lượt (lượt tới x1.5 DMG)!`;
        }
      }

      if (
        !nextShieldTriggered &&
        nextBossHp > 0 &&
        nextBossHp / SAMPLE_BOSS.maxHp <= SAMPLE_BOSS.shieldThreshold
      ) {
        nextShieldTriggered = true;
        nextShield = SAMPLE_BOSS.shieldHitsReq;
        logLine = `${cfg.label} gây ${dmg} DMG! Boss dựng KHIÊN HỖN LOẠN (${nextShield} lớp) — Hãy dùng OVERDRIVE!`;
      }

      if (nextBossHp <= 0) {
        nextStatus = BattleStatus.VICTORY;
        logLine = `CHIẾN THẮNG! Đòn ${cfg.label} gây ${dmg} DMG và thanh tẩy ${SAMPLE_BOSS.name}!`;
        recordBossVictory(SAMPLE_BOSS.rewardXp, SAMPLE_BOSS.rewardGold);
      } else if (!logLine) {
        logLine = `Chính xác! ${cfg.label} gây ${dmg} DMG (Combo x${nextCombo}).`;
      }
    } else {
      if (!nextWeak.includes(currentQuestion.topicTag)) {
        nextWeak.push(currentQuestion.topicTag);
      }
      if (nextAegis) {
        nextAegis = false;
        logLine = 'Aegis Scroll chặn toàn bộ sát thương và bảo toàn chuỗi Combo!';
      } else {
        nextCombo = 0;
        const incoming = wasStunned
          ? 0
          : Math.round(SAMPLE_BOSS.baseAtk * cfg.incomingDamageMultiplierOnMiss);
        nextPlayerHp = Math.max(0, battle.playerHp - incoming);
        if (nextPlayerHp <= 0) {
          nextStatus = BattleStatus.DEFEAT;
          logLine = `Bạn chịu ${incoming} DMG và gục ngã. Xem Weakness Report (Không mất XP/Gold)!`;
        } else if (wasStunned) {
          logLine = 'Sai đáp án nhưng Boss đang choáng nên không thể phản công!';
        } else {
          logLine = `Chưa chính xác! Boss phản công gây ${incoming} sát thương.`;
        }
      }
    }

    setBattle({
      status: nextStatus,
      playerHp: nextPlayerHp,
      bossHp: nextBossHp,
      focus: nextFocus,
      combo: nextCombo,
      aegisActive: nextAegis,
      potionsUsed: battle.potionsUsed,
      shieldRemaining: nextShield,
      shieldTriggered: nextShieldTriggered,
      bossStunned: nextStunned,
      questionIndex: battle.questionIndex + 1,
      weakTopics: nextWeak,
      logs: [logLine, ...battle.logs].slice(0, 6),
      lastExplanation: `${isCorrect ? 'Đúng' : 'Sai'} — ${currentQuestion.explanation}`,
    });

    setSelectedOption(null);
    if (nextFocus < ACTION_CONFIG[selectedAction].focusCost) {
      setSelectedAction(BattleAction.STRIKE);
    }
  };

  const handleRestart = () => {
    setBattle(createInitialCombat(character.maxHp));
    setSelectedAction(BattleAction.STRIKE);
    setSelectedOption(null);
  };

  return (
    <div className="space-y-5">
      {/* Arena Status Header: Player vs Boss */}
      <section className="arcane-panel rounded-3xl p-5 md:p-6">
        <div className="grid gap-5 md:grid-cols-2">
          {/* Player Side */}
          <div className="rounded-2xl border border-emerald-400/25 bg-slate-950/65 p-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  Arcane Scholar • Lv.{character.level}
                </span>
                <h2 className="font-display text-lg font-bold text-white">
                  {character.displayName}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {battle.combo > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-1 text-xs font-bold text-amber-300">
                    <Flame className="h-3.5 w-3.5" />
                    Combo x{battle.combo}
                  </span>
                )}
                {battle.aegisActive && (
                  <span className="rounded-full bg-sky-400/20 px-2.5 py-1 text-xs font-bold text-sky-300">
                    Aegis ON
                  </span>
                )}
              </div>
            </div>

            <div className="mt-3 space-y-2.5">
              <StatBar
                label="HP Nhân vật"
                value={battle.playerHp}
                max={character.maxHp}
                colorClass="bg-gradient-to-r from-emerald-500 to-teal-300"
              />
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-cyan-300">Focus (Mana chiến thuật)</span>
                <div className="flex gap-1.5">
                  {Array.from({ length: MAX_FOCUS }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-3 w-7 rounded-full border ${
                        idx < battle.focus
                          ? 'border-cyan-300 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.6)]'
                          : 'border-white/15 bg-slate-900'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Boss Side */}
          <div className="rounded-2xl border border-rose-400/30 bg-slate-950/65 p-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
                  {SAMPLE_BOSS.title}
                </span>
                <h2 className="font-display text-lg font-bold text-white">{SAMPLE_BOSS.name}</h2>
              </div>
              <div className="flex items-center gap-2">
                {battle.shieldRemaining > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2.5 py-1 text-xs font-bold text-sky-300 ring-1 ring-sky-400/50">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Khiên ({battle.shieldRemaining})
                  </span>
                )}
                {battle.bossStunned && (
                  <span className="rounded-full bg-amber-400/20 px-2.5 py-1 text-xs font-bold text-amber-200">
                    CHOÁNG (x1.5 DMG)
                  </span>
                )}
              </div>
            </div>

            <div className="mt-3 space-y-2.5">
              <StatBar
                label="HP Boss"
                value={battle.bossHp}
                max={SAMPLE_BOSS.maxHp}
                colorClass="bg-gradient-to-r from-rose-600 to-pink-400"
              />
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Boss ATK: {SAMPLE_BOSS.baseAtk}</span>
                <span>
                  Thưởng First Clear:{' '}
                  <strong className="text-violet-300">+{SAMPLE_BOSS.rewardXp} XP</strong> •{' '}
                  <strong className="text-amber-300">+{SAMPLE_BOSS.rewardGold}G</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Battle Stage or End Screen */}
      {battle.status === BattleStatus.IN_PROGRESS ? (
        <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
          {/* Question & Answer Panel */}
          <div className="arcane-panel arcane-glow rounded-3xl p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-bold text-violet-200">
                Thử thách #{battle.questionIndex + 1} • Mức độ {currentQuestion.difficulty}/4
              </span>
              <button
                type="button"
                onClick={() =>
                  openAura(`Boss Battle (Active) • ${SAMPLE_BOSS.name}`, currentQuestion.hint)
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                <Bot className="h-4 w-4" />
                Hỏi AURA (Không lộ đáp án)
              </button>
            </div>

            <p className="mt-4 text-sm font-medium leading-relaxed text-white md:text-base">
              {currentQuestion.prompt}
            </p>
            {currentQuestion.formula && (
              <div className="mt-3 rounded-xl border border-white/10 bg-[#080c19] px-4 py-3 text-center text-cyan-200">
                <MathText formula={currentQuestion.formula} displayMode />
              </div>
            )}

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {currentQuestion.options.map((opt) => {
                const picked = selectedOption === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedOption(opt.id)}
                    className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left text-sm transition ${
                      picked
                        ? 'border-cyan-400 bg-cyan-500/20 text-white shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                        : 'border-white/10 bg-slate-950/65 text-slate-200 hover:border-white/25'
                    }`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xs font-bold">
                      {opt.label}
                    </span>
                    {opt.formula ? <MathText formula={opt.formula} /> : <span>{opt.text}</span>}
                  </button>
                );
              })}
            </div>

            {battle.lastExplanation && (
              <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/75 px-4 py-2.5 text-xs text-slate-300">
                <strong className="text-cyan-300">Lượt trước: </strong>
                {battle.lastExplanation}
              </div>
            )}
          </div>

          {/* Tactical Controls, Items & Combat Log */}
          <div className="space-y-4">
            <div className="arcane-panel rounded-3xl p-5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-300">
                1. Chọn Kỹ năng (Tactical Triad)
              </h3>
              <div className="mt-3 space-y-2">
                {([BattleAction.STRIKE, BattleAction.OVERDRIVE, BattleAction.GUARD_SCAN] as const).map(
                  (act) => {
                    const cfg = ACTION_CONFIG[act];
                    const canAfford = battle.focus >= cfg.focusCost;
                    const active = selectedAction === act;
                    return (
                      <button
                        key={act}
                        type="button"
                        disabled={!canAfford}
                        onClick={() => setSelectedAction(act)}
                        className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition ${
                          active
                            ? 'border-violet-400 bg-violet-600/25 text-white'
                            : 'border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25'
                        } disabled:cursor-not-allowed disabled:opacity-40`}
                      >
                        <div>
                          <div className="text-sm font-bold">{cfg.label}</div>
                          <div className="text-[11px] text-slate-400">{cfg.subtitle}</div>
                        </div>
                        <span className="font-mono-num rounded-lg bg-white/10 px-2 py-0.5 text-xs font-bold text-cyan-300">
                          {cfg.focusCost}F
                        </span>
                      </button>
                    );
                  },
                )}
              </div>

              <button
                type="button"
                disabled={!selectedOption}
                onClick={handleExecuteTurn}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Swords className="h-4 w-4" />
                Tung đòn {ACTION_CONFIG[selectedAction].label}
              </button>

              {/* Consumables */}
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Vật phẩm nhanh (Không mất lượt)
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={handleUsePotion}
                    disabled={potionQty <= 0 || battle.potionsUsed >= 2}
                    className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-2 text-center text-[11px] font-bold text-emerald-200 hover:bg-emerald-500/20 disabled:opacity-35"
                  >
                    <Heart className="mx-auto mb-1 h-4 w-4" />
                    Potion ({potionQty})
                  </button>
                  <button
                    type="button"
                    onClick={handleUseAegis}
                    disabled={aegisQty <= 0 || battle.aegisActive}
                    className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-2 text-center text-[11px] font-bold text-sky-200 hover:bg-sky-500/20 disabled:opacity-35"
                  >
                    <Shield className="mx-auto mb-1 h-4 w-4" />
                    Aegis ({aegisQty})
                  </button>
                  <button
                    type="button"
                    onClick={handleUseOracle}
                    disabled={oracleQty <= 0}
                    className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-2 text-center text-[11px] font-bold text-cyan-200 hover:bg-cyan-500/20 disabled:opacity-35"
                  >
                    <Zap className="mx-auto mb-1 h-4 w-4" />
                    Oracle ({oracleQty})
                  </button>
                </div>
              </div>
            </div>

            {/* Combat Log */}
            <div className="arcane-panel rounded-3xl p-4">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                Nhật ký chiến đấu
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {battle.logs.map((line, i) => (
                  <li key={i} className={i === 0 ? 'font-semibold text-white' : 'opacity-75'}>
                    • {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        /* Victory or Defeat (Weakness Report) */
        <section className="arcane-panel arcane-glow mx-auto max-w-2xl rounded-3xl p-8 text-center">
          {battle.status === BattleStatus.VICTORY ? (
            <>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/50">
                <Trophy className="h-8 w-8" />
              </div>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-white">
                CHIẾN THẮNG • ĐÃ THANH TẨY BOSS!
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Bạn đã hạ gục <strong className="text-white">{SAMPLE_BOSS.name}</strong> và nhận phần
                thưởng XP + Gold trực tiếp vào tài khoản Học giả.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/quests"
                  className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-slate-950 hover:bg-amber-300"
                >
                  <Sparkles className="h-4 w-4" />
                  Nhận thưởng Quest Board
                </Link>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  Đánh lại (Replay 30%)
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="font-display text-2xl font-extrabold text-rose-300">
                Weakness Report — Chưa hạ được Boss (Không mất XP/Gold)
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Các mảng kiến thức cần củng cố trước khi tái đấu:
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {battle.weakTopics.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-rose-400/35 bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openAura(
                      'Weakness Report • Phân tích sau trận',
                      `Hãy ôn lại các chủ đề vừa sai: ${battle.weakTopics.join(', ')}`,
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-extrabold text-slate-950 hover:bg-cyan-300"
                >
                  <Bot className="h-4 w-4" />
                  Hỏi AURA phân tích lỗi sai
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  Tái đấu ngay
                </button>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
