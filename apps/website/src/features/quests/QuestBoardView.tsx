'use client';

import Link from 'next/link';
import {
  CheckCircle2,
  Coins,
  RotateCcw,
  ScrollText,
  SkipForward,
  Sparkles,
  Zap,
} from 'lucide-react';
import { QuestStatus, QuestType } from '@studyverse/shared';
import { StatBar } from '@/components/StatBar';
import { useGameStore } from '@/stores/gameStore';

export function QuestBoardView() {
  const { quests, claimQuest, skipQuest, restoreQuest } = useGameStore();

  const labelForType = (type: QuestType) => {
    if (type === QuestType.CROSS_REALM_COMBO) return 'Kết hợp Liên chuyên đề • Tăng cấp nhanh';
    if (type === QuestType.DAILY) return 'Nhiệm vụ Hàng ngày';
    return 'Nhiệm vụ Trọng tâm';
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="arcane-panel rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <ScrollText className="h-4 w-4" />
              Hệ thống Nhiệm vụ Học tập
            </div>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-white">
              Lộ trình Nhiệm vụ
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Hoàn thành Nhiệm vụ Liên chuyên đề để tăng cấp nhanh, hoặc bấm{' '}
              <strong className="text-slate-200">Bỏ qua</strong> nếu chỉ muốn tập trung vào lộ trình chính.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"
          >
            ← Về Tổng quan
          </Link>
        </div>

        <div className="mt-6 space-y-4">
          {quests.map((quest) => {
            const isReady = quest.status === QuestStatus.COMPLETED;
            const isClaimed = quest.status === QuestStatus.CLAIMED;
            const isSkipped = quest.status === QuestStatus.SKIPPED;
            const isCombo = quest.type === QuestType.CROSS_REALM_COMBO;

            return (
              <div
                key={quest.id}
                className={`rounded-2xl border p-5 transition ${
                  isSkipped
                    ? 'border-white/10 bg-slate-950/35 opacity-65'
                    : isReady
                      ? 'border-amber-400/45 bg-amber-500/10'
                      : isCombo
                        ? 'border-violet-400/35 bg-violet-950/20'
                        : 'border-white/10 bg-slate-950/60'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                          isCombo
                            ? 'bg-amber-400/20 text-amber-200'
                            : 'bg-violet-500/20 text-violet-200'
                        }`}
                      >
                        {isCombo && <Zap className="h-3 w-3" />}
                        {labelForType(quest.type)}
                      </span>
                      {quest.linkedRealms?.map((r) => (
                        <span
                          key={r}
                          className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] text-cyan-200"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                    <h2 className="mt-2 font-display text-lg font-bold text-white">
                      {quest.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-300">{quest.description}</p>

                    <div className="mt-3 max-w-xs">
                      <StatBar
                        label={isSkipped ? 'Đã bỏ qua' : 'Tiến độ'}
                        value={quest.currentCount}
                        max={quest.targetCount}
                        colorClass={
                          isReady || isClaimed
                            ? 'bg-gradient-to-r from-amber-400 to-emerald-400'
                            : 'bg-gradient-to-r from-violet-500 to-cyan-400'
                        }
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between gap-3">
                    <div className="flex items-center gap-3 text-xs font-bold">
                      <span className="inline-flex items-center gap-1 text-violet-300">
                        <Sparkles className="h-3.5 w-3.5" />+{quest.rewardXp} điểm KN
                      </span>
                      <span className="inline-flex items-center gap-1 text-amber-300">
                        <Coins className="h-3.5 w-3.5" />+{quest.rewardGold} điểm tích lũy
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {isReady ? (
                        <button
                          type="button"
                          onClick={() => claimQuest(quest.id)}
                          className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-lg transition hover:bg-amber-300"
                        >
                          Nhận thưởng ngay
                        </button>
                      ) : isClaimed ? (
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300">
                          <CheckCircle2 className="h-4 w-4" />
                          Đã nhận thưởng
                        </span>
                      ) : isSkipped ? (
                        <button
                          type="button"
                          onClick={() => restoreQuest(quest.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-400/20"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Khôi phục
                        </button>
                      ) : (
                        <>
                          {quest.skippable && (
                            <button
                              type="button"
                              onClick={() => skipQuest(quest.id)}
                              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
                            >
                              <SkipForward className="h-3.5 w-3.5" />
                              Bỏ qua
                            </button>
                          )}
                          <span className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-300">
                            Đang thực hiện
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
