'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Award,
  Bot,
  Flame,
  Heart,
  Infinity as InfinityIcon,
  LogOut,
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
  BadgeItem,
  BattleAction,
  BattleStatus,
  BossType,
  MAX_FOCUS,
  calculateCombatDamage,
} from '@studyverse/shared';
import { MathText } from '@/components/MathText';
import { StatBar } from '@/components/StatBar';
import { DemoBattleQuestion } from '@/lib/sampleWorld';
import {
  MATH_ENCOUNTERS_BY_GRADE,
  MATH_QUESTIONS_BY_GRADE,
  findEncounterById,
} from '@/lib/worldDimensions';
import { generateEndlessQuestion } from '@/lib/markdownQuizGenerator';
import { useGameStore } from '@/stores/gameStore';

interface CombatSnapshot {
  status: BattleStatus;
  playerHp: number;
  bossHp: number;
  bossMaxHp: number;
  bossAtk: number;
  focus: number;
  combo: number;
  aegisActive: boolean;
  potionsUsed: number;
  shieldRemaining: number;
  shieldTriggered: boolean;
  bossStunned: boolean;
  questionIndex: number;
  waveNumber: number;
  wavesCleared: number;
  weakTopics: string[];
  logs: string[];
  lastExplanation: string | null;
  unlockedBadge: BadgeItem | null;
  victoryRewards: { xp: number; gold: number; isFirstClear: boolean } | null;
}

function buildEndlessEnemyStats(wave: number) {
  return {
    name: `Chặng Ôn tập Liên tục #${wave}`,
    maxHp: 85 + (wave - 1) * 20,
    baseAtk: 18 + Math.min(18, (wave - 1) * 2),
  };
}

export function BossBattleArena() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    character,
    inventory,
    consumeItem,
    recordEncounterVictory,
    recordEndlessWave,
    openAura,
  } = useGameStore();

  const rawGrade = Number(searchParams.get('grade'));
  const grade: 10 | 11 | 12 =
    rawGrade === 10 || rawGrade === 11 || rawGrade === 12
      ? rawGrade
      : character.gradeLevel;
  const isEndless = searchParams.get('mode') === 'endless';
  const encounterParam = searchParams.get('encounter');

  const encounter = useMemo(() => {
    if (encounterParam) return findEncounterById(encounterParam);
    return MATH_ENCOUNTERS_BY_GRADE[grade][1]; // Mặc định SS1 Giữa Kì 1 của lớp đó
  }, [encounterParam, grade]);

  const questionBank = MATH_QUESTIONS_BY_GRADE[isEndless ? grade : encounter.gradeLevel];

  const createFreshSnapshot = (): CombatSnapshot => {
    if (isEndless) {
      const w1 = buildEndlessEnemyStats(1);
      return {
        status: BattleStatus.IN_PROGRESS,
        playerHp: character.maxHp,
        bossHp: w1.maxHp,
        bossMaxHp: w1.maxHp,
        bossAtk: w1.baseAtk,
        focus: 1,
        combo: 0,
        aegisActive: false,
        potionsUsed: 0,
        shieldRemaining: 0,
        shieldTriggered: false,
        bossStunned: false,
        questionIndex: 0,
        waveNumber: 1,
        wavesCleared: 0,
        weakTopics: [],
        logs: [
          `Bắt đầu Chế độ Ôn tập Liên tục Toán ${grade}. Hoàn thành từng chặng để củng cố kiến thức và tích điểm.`,
          'Đạt từ Chặng 3 trở lên để mở khóa Huy hiệu Bền bỉ Ôn luyện.',
        ],
        lastExplanation: null,
        unlockedBadge: null,
        victoryRewards: null,
      };
    }

    return {
      status: BattleStatus.IN_PROGRESS,
      playerHp: character.maxHp,
      bossHp: encounter.maxHp,
      bossMaxHp: encounter.maxHp,
      bossAtk: encounter.baseAtk,
      focus: 1,
      combo: 0,
      aegisActive: false,
      potionsUsed: 0,
      shieldRemaining: 0,
      shieldTriggered: false,
      bossStunned: false,
      questionIndex: 0,
      waveNumber: 1,
      wavesCleared: 0,
      weakTopics: [],
      logs: [
        `[${encounter.seasonLabel}] ${encounter.name} — Chuyên đề: ${encounter.curriculumFocus}.`,
        `Hoàn thành bài đánh giá để nhận Huy hiệu: ${encounter.rewardBadge.name}.`,
      ],
      lastExplanation: null,
      unlockedBadge: null,
      victoryRewards: null,
    };
  };

  const [battle, setBattle] = useState<CombatSnapshot>(createFreshSnapshot);
  const [selectedAction, setSelectedAction] = useState<BattleAction>(BattleAction.STRIKE);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [endlessBranch, setEndlessBranch] = useState<'ALL' | 'GEOMETRY' | 'ALGEBRA' | 'PROB_STATS'>('ALL');
  const endlessSeenRef = useRef<Set<string>>(new Set());
  const [endlessQuestion, setEndlessQuestion] = useState<DemoBattleQuestion>(() =>
    generateEndlessQuestion({
      grade,
      waveNumber: 1,
      seenSignatures: endlessSeenRef.current,
      branchFilter: 'ALL',
    }),
  );

  useEffect(() => {
    endlessSeenRef.current = new Set();
    setBattle(createFreshSnapshot());
    setSelectedAction(BattleAction.STRIKE);
    setSelectedOption(null);
    if (isEndless) {
      setEndlessQuestion(
        generateEndlessQuestion({
          grade,
          waveNumber: 1,
          seenSignatures: endlessSeenRef.current,
          branchFilter: endlessBranch,
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEndless, encounter.id, grade, endlessBranch]);

  const currentQuestion = isEndless
    ? endlessQuestion
    : questionBank[battle.questionIndex % questionBank.length];
  const potionQty = inventory.find((i) => i.code === 'hp_potion')?.quantity ?? 0;
  const aegisQty = inventory.find((i) => i.code === 'aegis_scroll')?.quantity ?? 0;
  const oracleQty = inventory.find((i) => i.code === 'oracle_crystal')?.quantity ?? 0;

  const bossDisplayName = isEndless
    ? `Chặng Ôn tập Liên tục #${battle.waveNumber}`
    : encounter.name;
  const bossSubtitle = isEndless
    ? `ÔN TẬP LIÊN TỤC • Toán Lớp ${grade}`
    : `${encounter.seasonLabel} • Toán Lớp ${encounter.gradeLevel}`;

  const handleUsePotion = () => {
    if (battle.status !== BattleStatus.IN_PROGRESS) return;
    if (!isEndless && battle.potionsUsed >= 2) return;
    if (!consumeItem('hp_potion')) return;
    const heal = Math.round(character.maxHp * 0.35);
    setBattle((prev) => ({
      ...prev,
      playerHp: Math.min(character.maxHp, prev.playerHp + heal),
      potionsUsed: prev.potionsUsed + 1,
      logs: [`Sử dụng Thẻ Hồi phục: khôi phục +${heal} Độ bền.`, ...prev.logs].slice(0, 6),
    }));
  };

  const handleUseAegis = () => {
    if (battle.status !== BattleStatus.IN_PROGRESS || battle.aegisActive) return;
    if (!consumeItem('aegis_scroll')) return;
    setBattle((prev) => ({
      ...prev,
      aegisActive: true,
      logs: ['Kích hoạt Thẻ Bảo toàn: bảo vệ Độ bền và mạch trả lời đúng cho 1 lần sai.', ...prev.logs].slice(0, 6),
    }));
  };

  const handleUseOracle = () => {
    if (battle.status !== BattleStatus.IN_PROGRESS) return;
    if (!consumeItem('oracle_crystal')) return;
    openAura(`Bài đánh giá đang diễn ra • ${bossDisplayName}`, currentQuestion.hint);
  };

  const handleExecuteTurn = () => {
    if (battle.status !== BattleStatus.IN_PROGRESS || !selectedOption) return;
    const cfg = ACTION_CONFIG[selectedAction];
    if (battle.focus < cfg.focusCost) return;

    const isCorrect = selectedOption === currentQuestion.correctOptionId;
    let nextFocus = Math.max(0, battle.focus - cfg.focusCost);
    let nextBossHp = battle.bossHp;
    let nextBossMaxHp = battle.bossMaxHp;
    let nextBossAtk = battle.bossAtk;
    let nextPlayerHp = battle.playerHp;
    let nextCombo = battle.combo;
    let nextAegis = battle.aegisActive;
    let nextShield = battle.shieldRemaining;
    let nextShieldTriggered = battle.shieldTriggered;
    let nextStunned = false;
    let nextStatus: BattleStatus = BattleStatus.IN_PROGRESS;
    let nextWaveNumber = battle.waveNumber;
    let nextWavesCleared = battle.wavesCleared;
    let unlockedBadge = battle.unlockedBadge;
    let victoryRewards = battle.victoryRewards;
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
          logLine = `Vượt Chướng ngại Chuyên sâu! ${cfg.label} đạt ${dmg} điểm tiến độ — câu kế tiếp được cộng hưởng x1,5 hiệu quả.`;
        }
      }

      if (
        !isEndless &&
        !nextShieldTriggered &&
        nextBossHp > 0 &&
        nextBossHp / nextBossMaxHp <= encounter.shieldThreshold
      ) {
        nextShieldTriggered = true;
        nextShield = encounter.shieldHitsReq;
        logLine = `${cfg.label} đạt ${dmg} điểm tiến độ. Xuất hiện Chướng ngại Chuyên sâu (${nextShield} lớp) — nên chọn Giải nâng cao.`;
      }

      if (nextBossHp <= 0) {
        if (isEndless) {
          nextWavesCleared = battle.wavesCleared + 1;
          nextWaveNumber = battle.waveNumber + 1;
          const nextEnemy = buildEndlessEnemyStats(nextWaveNumber);
          const waveHeal = Math.round(character.maxHp * 0.25);
          nextPlayerHp = Math.min(character.maxHp, battle.playerHp + waveHeal);
          nextBossHp = nextEnemy.maxHp;
          nextBossMaxHp = nextEnemy.maxHp;
          nextBossAtk = nextEnemy.baseAtk;
          nextShield = nextWaveNumber % 3 === 0 ? 1 : 0;
          nextShieldTriggered = false;

          const waveRes = recordEndlessWave({ grade, waveCleared: nextWavesCleared });
          if (waveRes.badgeUnlocked) {
            unlockedBadge = waveRes.badgeUnlocked;
          }
          logLine = `Hoàn thành Chặng ${nextWavesCleared}! Khôi phục +${waveHeal} Độ bền, thưởng +35 KN & +20 điểm → Chuyển sang Chặng ${nextWaveNumber}.`;
        } else {
          nextStatus = BattleStatus.VICTORY;
          const res = recordEncounterVictory({
            encounterId: encounter.id,
            bossType: encounter.type,
            xp: encounter.rewardXp,
            gold: encounter.rewardGold,
            badge: encounter.rewardBadge,
          });
          victoryRewards = {
            xp: res.xpGranted,
            gold: res.goldGranted,
            isFirstClear: res.isFirstClear,
          };
          unlockedBadge = encounter.rewardBadge;
          logLine = `Hoàn thành xuất sắc ${encounter.name} và đạt Huy hiệu "${encounter.rewardBadge.name}"!`;
        }
      } else if (!logLine) {
        logLine = `Chính xác! ${cfg.label} ghi +${dmg} điểm tiến độ (Mạch đúng x${nextCombo}).`;
      }
    } else {
      if (!nextWeak.includes(currentQuestion.topicTag)) {
        nextWeak.push(currentQuestion.topicTag);
      }

      if (nextAegis) {
        nextAegis = false;
        logLine = 'Thẻ Bảo toàn đã giữ nguyên Độ bền và mạch trả lời đúng cho câu vừa rồi.';
      } else {
        nextCombo = 0;
        const incoming = wasStunned
          ? 0
          : Math.round(nextBossAtk * cfg.incomingDamageMultiplierOnMiss);
        nextPlayerHp = Math.max(0, battle.playerHp - incoming);
        if (nextPlayerHp <= 0) {
          nextStatus = BattleStatus.DEFEAT;
          logLine = isEndless
            ? `Dừng lại ở Chặng ${battle.waveNumber} (Đã vượt ${battle.wavesCleared} chặng). Xem Báo cáo Lỗ hổng Kiến thức.`
            : `Hết Độ bền (-${incoming}). Hãy xem Báo cáo Lỗ hổng Kiến thức để ôn lại (không bị trừ điểm tích lũy).`;
        } else if (wasStunned) {
          logLine = 'Chưa chính xác, nhưng đang ở lượt bảo toàn sau khi vượt chướng ngại nên không bị trừ Độ bền.';
        } else {
          logLine = `Chưa chính xác — Độ bền giảm ${incoming}. Hãy xem lời giải bên dưới để rút kinh nghiệm.`;
        }
      }
    }

    setBattle({
      status: nextStatus,
      playerHp: nextPlayerHp,
      bossHp: nextBossHp,
      bossMaxHp: nextBossMaxHp,
      bossAtk: nextBossAtk,
      focus: nextFocus,
      combo: nextCombo,
      aegisActive: nextAegis,
      potionsUsed: battle.potionsUsed,
      shieldRemaining: nextShield,
      shieldTriggered: nextShieldTriggered,
      bossStunned: nextStunned,
      questionIndex: battle.questionIndex + 1,
      waveNumber: nextWaveNumber,
      wavesCleared: nextWavesCleared,
      weakTopics: nextWeak,
      logs: [logLine, ...battle.logs].slice(0, 6),
      lastExplanation: `${isCorrect ? 'Đúng' : 'Sai'} — ${currentQuestion.explanation}`,
      unlockedBadge,
      victoryRewards,
    });

    setSelectedOption(null);
    if (isEndless && nextStatus === BattleStatus.IN_PROGRESS) {
      setEndlessQuestion(
        generateEndlessQuestion({
          grade,
          waveNumber: nextWaveNumber,
          seenSignatures: endlessSeenRef.current,
          branchFilter: endlessBranch,
        }),
      );
    }
    if (nextFocus < ACTION_CONFIG[selectedAction].focusCost) {
      setSelectedAction(BattleAction.STRIKE);
    }
  };

  const handleRestart = () => {
    endlessSeenRef.current = new Set();
    setBattle(createFreshSnapshot());
    setSelectedAction(BattleAction.STRIKE);
    setSelectedOption(null);
    if (isEndless) {
      setEndlessQuestion(
        generateEndlessQuestion({
          grade,
          waveNumber: 1,
          seenSignatures: endlessSeenRef.current,
          branchFilter: endlessBranch,
        }),
      );
    }
  };

  return (
    <div className="space-y-5">
      {/* Quick Encounter / Season / Endless Switcher */}
      <div className="arcane-panel flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {([10, 11, 12] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() =>
                router.push(
                  isEndless
                    ? `/battle?grade=${g}&mode=endless`
                    : `/battle?grade=${g}&encounter=math${g}_ss1`,
                )
              }
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                grade === g
                  ? 'bg-violet-600 text-white'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              Toán {g}
            </button>
          ))}
          <span className="mx-1 text-slate-600">|</span>
          {MATH_ENCOUNTERS_BY_GRADE[grade].map((e) => {
            const active = !isEndless && encounter.id === e.id;
            return (
              <button
                key={e.id}
                type="button"
                onClick={() => router.push(`/battle?grade=${grade}&encounter=${e.id}`)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  active
                    ? 'bg-rose-600 text-white'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {e.type === BossType.ELITE
                  ? 'Nâng cao'
                  : e.seasonCode === 'SS1'
                    ? 'GK I'
                    : e.seasonCode === 'SS2'
                      ? 'CK I'
                      : e.seasonCode === 'SS3'
                        ? 'GK II'
                        : 'CK II'}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => router.push(`/battle?grade=${grade}&mode=endless`)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              isEndless
                ? 'bg-cyan-500 text-slate-950'
                : 'border border-cyan-400/35 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/20'
            }`}
          >
            <InfinityIcon className="h-3.5 w-3.5" />
            Ôn liên tục
          </button>
        </div>

        <Link
          href="/world"
          className="text-xs font-semibold text-cyan-300 hover:underline"
        >
          ← Về Bản đồ Kiến thức
        </Link>
      </div>

      {/* Endless Mode Branch Filter (Tất cả / Hình học / Đại số / Xác suất – TK) */}
      {isEndless && (
        <div className="arcane-panel flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-cyan-400/25 px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-extrabold uppercase tracking-wider text-cyan-300">
              Ôn liên tục vô hạn (không lặp):
            </span>
            {(
              [
                { id: 'ALL', label: 'Tất cả chuyên đề' },
                { id: 'GEOMETRY', label: 'Chỉ Hình học' },
                { id: 'ALGEBRA', label: 'Chỉ Đại số / Giải tích' },
                { id: 'PROB_STATS', label: 'Chỉ Xác suất – TK' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setEndlessBranch(opt.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  endlessBranch === opt.id
                    ? 'bg-cyan-400 text-slate-950'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span className="text-[11px] text-slate-400">
            Độ khó tự tăng theo Chặng • Chuẩn đề THPT
          </span>
        </div>
      )}

      {/* Arena Status Header: Player vs Boss */}
      <section className="arcane-panel rounded-3xl p-5 md:p-6">
        <div className="grid gap-5 md:grid-cols-2">
          {/* Player Side */}
          <div className="rounded-2xl border border-emerald-400/25 bg-slate-950/65 p-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  Học sinh • Cấp {character.level}
                </span>
                <h2 className="font-display text-lg font-bold text-white">
                  {character.displayName}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {battle.combo > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-1 text-xs font-bold text-amber-300">
                    <Flame className="h-3.5 w-3.5" />
                    Mạch đúng x{battle.combo}
                  </span>
                )}
                {battle.aegisActive && (
                  <span className="rounded-full bg-sky-400/20 px-2.5 py-1 text-xs font-bold text-sky-300">
                    Đang Bảo toàn
                  </span>
                )}
              </div>
            </div>

            <div className="mt-3 space-y-2.5">
              <StatBar
                label="Độ bền Bài làm"
                value={battle.playerHp}
                max={character.maxHp}
                colorClass="bg-gradient-to-r from-emerald-500 to-teal-300"
              />
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-cyan-300">Điểm tập trung (Dùng cho Giải nâng cao)</span>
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

          {/* Boss / Endless Enemy Side */}
          <div className="rounded-2xl border border-rose-400/30 bg-slate-950/65 p-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
                  {bossSubtitle}
                </span>
                <h2 className="font-display text-lg font-bold text-white">{bossDisplayName}</h2>
              </div>
              <div className="flex items-center gap-2">
                {battle.shieldRemaining > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2.5 py-1 text-xs font-bold text-sky-300 ring-1 ring-sky-400/50">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Chướng ngại ({battle.shieldRemaining})
                  </span>
                )}
                {battle.bossStunned && (
                  <span className="rounded-full bg-amber-400/20 px-2.5 py-1 text-xs font-bold text-amber-200">
                    CỘNG HƯỞNG (x1,5)
                  </span>
                )}
              </div>
            </div>

            <div className="mt-3 space-y-2.5">
              <StatBar
                label={isEndless ? `Khối lượng Chặng ${battle.waveNumber}` : 'Khối lượng Bài đánh giá còn lại'}
                value={battle.bossHp}
                max={battle.bossMaxHp}
                colorClass={
                  isEndless
                    ? 'bg-gradient-to-r from-violet-500 to-cyan-400'
                    : 'bg-gradient-to-r from-rose-600 to-pink-400'
                }
              />
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Mức trừ độ bền khi sai: -{battle.bossAtk}</span>
                {isEndless ? (
                  <span className="font-bold text-cyan-300">
                    Đã vượt: {battle.wavesCleared} chặng • +35 KN / chặng
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <Award className="h-3.5 w-3.5" />
                    {encounter.rewardBadge.name}
                  </span>
                )}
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
                Câu hỏi #{battle.questionIndex + 1} • Toán {isEndless ? grade : encounter.gradeLevel} • Độ khó {currentQuestion.difficulty}/4
              </span>
              <button
                type="button"
                onClick={() =>
                  openAura(`Bài đánh giá đang diễn ra • ${bossDisplayName}`, currentQuestion.hint)
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
              >
                <Bot className="h-4 w-4" />
                Gợi ý • Trợ lý AI (Sắp ra mắt)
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
                1. Chọn Phương án Giải bài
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
                          {cfg.focusCost} TT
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
                Xác nhận đáp án ({ACTION_CONFIG[selectedAction].label})
              </button>

              {isEndless && (
                <Link
                  href="/world"
                  className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Kết thúc & Lưu kỷ lục ({battle.wavesCleared} chặng)
                </Link>
              )}

              {/* Consumables */}
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Học cụ Hỗ trợ (Không mất lượt)
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={handleUsePotion}
                    disabled={potionQty <= 0 || (!isEndless && battle.potionsUsed >= 2)}
                    className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-2 text-center text-[11px] font-bold text-emerald-200 hover:bg-emerald-500/20 disabled:opacity-35"
                  >
                    <Heart className="mx-auto mb-1 h-4 w-4" />
                    Hồi phục ({potionQty})
                  </button>
                  <button
                    type="button"
                    onClick={handleUseAegis}
                    disabled={aegisQty <= 0 || battle.aegisActive}
                    className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-2 text-center text-[11px] font-bold text-sky-200 hover:bg-sky-500/20 disabled:opacity-35"
                  >
                    <Shield className="mx-auto mb-1 h-4 w-4" />
                    Bảo toàn ({aegisQty})
                  </button>
                  <button
                    type="button"
                    onClick={handleUseOracle}
                    disabled={oracleQty <= 0}
                    className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-2 text-center text-[11px] font-bold text-cyan-200 hover:bg-cyan-500/20 disabled:opacity-35"
                  >
                    <Zap className="mx-auto mb-1 h-4 w-4" />
                    Thẻ Gợi ý ({oracleQty})
                  </button>
                </div>
              </div>
            </div>

            {/* Combat Log */}
            <div className="arcane-panel rounded-3xl p-4">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                Nhật ký Quá trình Làm bài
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
                HOÀN THÀNH • {encounter.seasonLabel}!
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Bạn đã hoàn thành <strong className="text-white">{encounter.name}</strong>
                {battle.victoryRewards && (
                  <>
                    {' '}
                    và được ghi nhận{' '}
                    <strong className="text-violet-300">+{battle.victoryRewards.xp} điểm KN</strong> •{' '}
                    <strong className="text-amber-300">+{battle.victoryRewards.gold} điểm tích lũy</strong>.
                  </>
                )}
              </p>

              {battle.unlockedBadge && (
                <div className="mx-auto mt-5 max-w-md rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400/20 ring-1 ring-amber-300/50">
                      <Award
                        className="h-6 w-6"
                        style={{ color: battle.unlockedBadge.accentHex }}
                      />
                    </div>
                    <div>
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                        Huy hiệu Đã Nhận
                      </div>
                      <div className="font-display text-base font-bold text-white">
                        {battle.unlockedBadge.name}
                      </div>
                      <div className="text-xs text-slate-300">
                        {battle.unlockedBadge.description}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/world"
                  className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-slate-950 hover:bg-amber-300"
                >
                  <Sparkles className="h-4 w-4" />
                  Chọn Kỳ Đánh giá tiếp theo
                </Link>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  Luyện lại (30% điểm thưởng)
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="font-display text-2xl font-extrabold text-rose-300">
                {isEndless
                  ? `Kết thúc Ôn tập Liên tục ở Chặng ${battle.waveNumber} (Đã hoàn thành ${battle.wavesCleared} chặng)`
                  : 'Báo cáo Lỗ hổng Kiến thức (Không bị trừ điểm tích lũy)'}
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Các chuyên đề bạn cần ôn tập lại trước khi thử lại bài đánh giá:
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
                      'Báo cáo Lỗ hổng Kiến thức • Phân tích sau bài làm',
                      `Hãy ôn tập lại các chuyên đề vừa trả lời chưa đúng: ${battle.weakTopics.join(', ')}`,
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/35 bg-amber-400/15 px-5 py-3 text-sm font-extrabold text-amber-200 hover:bg-amber-400/25"
                >
                  <Bot className="h-4 w-4" />
                  Trợ lý AI (Sắp ra mắt)
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                  Làm lại ngay
                </button>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
