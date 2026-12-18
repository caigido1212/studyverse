'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Lock, Sparkles, Swords } from 'lucide-react';
import { NodeStatus, WorldRealmSummary } from '@studyverse/shared';
import { WORLD_REALMS } from '@/lib/sampleWorld';
import { StatBar } from '@/components/StatBar';
import { useGameStore } from '@/stores/gameStore';

export function AetheriaWorldMap() {
  const { lessonCompleted, bossDefeated } = useGameStore();
  const [selectedSlug, setSelectedSlug] = useState<string>(WORLD_REALMS[0].slug);

  const realms: WorldRealmSummary[] = WORLD_REALMS.map((r) => {
    if (r.slug !== 'axiom-spire') return r;
    const extraLesson = lessonCompleted ? 1 : 0;
    const masteryBoost = (lessonCompleted ? 20 : 0) + (bossDefeated ? 30 : 0);
    return {
      ...r,
      lessonsCompleted: Math.min(r.totalLessons, r.lessonsCompleted + extraLesson),
      masteryPercent: Math.min(100, r.masteryPercent + masteryBoost),
      status: bossDefeated ? NodeStatus.COMPLETED : r.status,
    };
  });

  const activeRealm = realms.find((r) => r.slug === selectedSlug) ?? realms[0];
  const isPlayable =
    activeRealm.status === NodeStatus.UNLOCKED || activeRealm.status === NodeStatus.COMPLETED;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
      {/* Interactive 2D SVG Map */}
      <div className="arcane-panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-extrabold text-white">
              Bản đồ Thế giới Aetheria
            </h1>
            <p className="text-xs text-slate-400">
              Chọn một Vùng đất Tri thức để xem tiến độ Mastery và vào thử thách
            </p>
          </div>
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold text-cyan-200">
            2D SVG • 60fps
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070a14]">
          {/* Decorative Starfield + Ley Lines */}
          <svg
            viewBox="0 0 100 62.5"
            className="h-full w-full"
            role="img"
            aria-label="Bản đồ thế giới Aetheria"
          >
            <defs>
              <radialGradient id="nebulaGlow" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#7C5CFF" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#070a14" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="100" height="62.5" fill="url(#nebulaGlow)" />

            {/* Subtle Grid */}
            {[20, 40, 60, 80].map((x) => (
              <line key={`gx_${x}`} x1={x} y1={0} x2={x} y2={62.5} stroke="rgba(148,163,184,0.06)" strokeWidth="0.2" />
            ))}
            {[15, 31, 47].map((y) => (
              <line key={`gy_${y}`} x1={0} y1={y} x2={100} y2={y} stroke="rgba(148,163,184,0.06)" strokeWidth="0.2" />
            ))}

            {/* Ley-lines connecting Citadel & Realms */}
            <path
              d="M 24 22.5 L 52 16.25 L 78 23.75 M 52 16.25 L 36 45 L 68 43.75"
              fill="none"
              stroke="rgba(34, 211, 238, 0.3)"
              strokeWidth="0.45"
              strokeDasharray="1.4 1.2"
            />
          </svg>

          {/* Interactive HTML Node Overlay positioned by % */}
          {realms.map((realm) => {
            const isSelected = realm.slug === activeRealm.slug;
            const unlocked =
              realm.status === NodeStatus.UNLOCKED || realm.status === NodeStatus.COMPLETED;

            return (
              <button
                key={realm.slug}
                type="button"
                onClick={() => setSelectedSlug(realm.slug)}
                style={{ left: `${realm.mapPosX}%`, top: `${realm.mapPosY}%` }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 text-center transition ${
                  isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                }`}
              >
                <div
                  className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border-2 transition sm:h-14 sm:w-14 ${
                    isSelected
                      ? 'border-cyan-300 bg-[#182144] shadow-[0_0_24px_rgba(34,211,238,0.45)]'
                      : unlocked
                        ? 'border-violet-400/60 bg-[#131936]'
                        : 'border-slate-700 bg-slate-900/90 opacity-75'
                  }`}
                >
                  {unlocked ? (
                    <Sparkles className="h-5 w-5" style={{ color: realm.accentHex }} />
                  ) : (
                    <Lock className="h-4 w-4 text-slate-500" />
                  )}
                </div>
                <div className="mt-1.5 rounded-lg bg-[#090b14]/90 px-2 py-0.5 text-[11px] font-bold text-white ring-1 ring-white/10">
                  {realm.realmName}
                  <span className="block text-[9px] font-medium text-cyan-300">
                    {realm.subjectName}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Realm Detail Drawer/Panel */}
      <aside className="arcane-panel flex flex-col justify-between rounded-3xl p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className="rounded-full px-3 py-1 text-xs font-bold"
              style={{
                backgroundColor: `${activeRealm.accentHex}22`,
                color: activeRealm.accentHex,
              }}
            >
              {activeRealm.subjectName}
            </span>
            <span className="text-xs font-semibold text-slate-400">
              {activeRealm.status === NodeStatus.COMPLETED
                ? 'Đã thanh tẩy Boss'
                : activeRealm.status === NodeStatus.UNLOCKED
                  ? 'Đang khám phá'
                  : 'Đang phong ấn (Coming Soon)'}
            </span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-extrabold text-white">
            {activeRealm.realmName}
          </h2>
          <p className="mt-1 text-xs font-semibold text-cyan-300">{activeRealm.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{activeRealm.description}</p>

          <div className="mt-6 space-y-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <StatBar
              label="Learning Mastery (Tách biệt RPG Level)"
              value={activeRealm.masteryPercent}
              max={100}
              colorClass="bg-gradient-to-r from-cyan-400 to-emerald-400"
            />
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Bài học hoàn thành</span>
              <span className="font-mono-num font-bold text-white">
                {activeRealm.lessonsCompleted} / {activeRealm.totalLessons}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Boss canh giữ</span>
              <span className="font-semibold text-rose-300">{activeRealm.bossName}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          {isPlayable ? (
            <>
              <Link
                href="/learn"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-500"
              >
                <BookOpen className="h-4 w-4" />
                Khám phá Lesson Codex
              </Link>
              <Link
                href="/battle"
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-sm font-bold text-rose-200 transition hover:bg-rose-500/25"
              >
                <Swords className="h-4 w-4" />
                Khiêu chiến Boss
              </Link>
            </>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 text-center text-xs text-slate-400">
              Vùng đất này nằm trong khung mở rộng đa môn/đa SGK. Chỉ cần thêm dữ liệu vào{' '}
              <code className="text-cyan-300">packages/database/seeds/realms/</code> là sẽ tự động
              mở khóa trên bản đồ!
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
