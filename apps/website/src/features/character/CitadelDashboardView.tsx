'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Coins,
  Compass,
  Heart,
  HelpCircle,
  Infinity as InfinityIcon,
  ScrollText,
  Settings2,
  Shield,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Swords,
  Trash2,
  Zap,
} from 'lucide-react';
import { QuestStatus, xpRequiredForLevel } from '@studyverse/shared';
import { StatBar } from '@/components/StatBar';
import { useGameStore } from '@/stores/gameStore';

const TEXTBOOK_NAMES: Record<string, string> = {
  kntt: 'Kết nối tri thức',
  ctst: 'Chân trời sáng tạo',
  cd: 'Cánh diều',
};

export function CitadelDashboardView() {
  const {
    character,
    userRole,
    accounts,
    inventory,
    quests,
    earnedBadges,
    completedLessonIds,
    bestEndlessWave,
    lessonCompleted,
    bossDefeated,
    buyItem,
    claimQuest,
    deleteStudentAccount,
    openGuide,
  } = useGameStore();
  const nextXp = xpRequiredForLevel(character.level);
  const completedQuestsCount = quests.filter((q) => q.status === QuestStatus.CLAIMED).length;
  const overallMastery = Math.min(100, 32 + (lessonCompleted ? 25 : 0) + (bossDefeated ? 30 : 0));
  const studentAccounts = Object.values(accounts).filter((acc) => acc.role !== 'ADMIN');

  return (
    <div className="space-y-6">
      {/* Hero Dashboard Banner */}
      <section className="arcane-panel arcane-glow relative overflow-hidden rounded-3xl p-6 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
                <Sparkles className="h-3.5 w-3.5" />
                Trung tâm Học tập • Tổng quan
              </span>
              {userRole === 'ADMIN' && (
                <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/40 bg-rose-500/20 px-3 py-1 text-xs font-extrabold text-rose-200">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  QUẢN TRỊ VIÊN
                </span>
              )}
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <Settings2 className="h-3 w-3" />
                Cập nhật Hồ sơ / Khối lớp
              </Link>
              <button
                type="button"
                onClick={openGuide}
                className="inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-bold text-cyan-200 hover:bg-cyan-400/20"
              >
                <HelpCircle className="h-3 w-3" />
                Hướng dẫn & Lộ trình
              </button>
            </div>

            <h1 className="mt-3 font-display text-2xl font-extrabold text-white md:text-3xl">
              Chào mừng trở lại, {character.displayName}
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Danh hiệu: <span className="font-semibold text-amber-300">{character.equippedTitle}</span> •{' '}
              <span className="font-semibold text-cyan-300">Lớp {character.gradeLevel}</span> • SGK{' '}
              <span className="text-cyan-200">{TEXTBOOK_NAMES[character.textbookSlug] ?? character.textbookSlug}</span>
            </p>

            <div className="mt-5 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Heart className="h-3.5 w-3.5 text-emerald-400" />
                  Độ bền
                </div>
                <div className="font-mono-num mt-1 text-lg font-bold text-white">
                  {character.maxHp}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Zap className="h-3.5 w-3.5 text-cyan-400" />
                  Chỉ số Tư duy
                </div>
                <div className="font-mono-num mt-1 text-lg font-bold text-white">
                  {character.baseAtk}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Coins className="h-3.5 w-3.5 text-amber-400" />
                  Điểm tích lũy
                </div>
                <div className="font-mono-num mt-1 text-lg font-bold text-amber-300">
                  {character.gold}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <ScrollText className="h-3.5 w-3.5 text-violet-400" />
                  Nhiệm vụ
                </div>
                <div className="font-mono-num mt-1 text-lg font-bold text-violet-200">
                  {completedQuestsCount}/{quests.length}
                </div>
              </div>
            </div>

            <div className="mt-5 grid max-w-lg gap-3 sm:grid-cols-2">
              <StatBar
                label={`Cấp độ Học tập: Cấp ${character.level}`}
                value={character.currentXp}
                max={nextXp}
                colorClass="bg-gradient-to-r from-violet-500 to-cyan-400"
              />
              <StatBar
                label="Mức độ Làm chủ Kiến thức"
                value={overallMastery}
                max={100}
                colorClass="bg-gradient-to-r from-cyan-400 to-emerald-400"
              />
            </div>
          </div>

          {/* Quick Adventure Launchpad */}
          <div className="grid gap-3">
            <Link
              href="/world"
              className="group flex items-center justify-between rounded-2xl border border-cyan-400/35 bg-cyan-500/10 p-4 transition hover:bg-cyan-500/20"
            >
              <div className="flex items-center gap-3">
                <Compass className="h-6 w-6 text-cyan-300" />
                <div>
                  <div className="font-display font-bold text-white">Mở Bản đồ Kiến thức</div>
                  <div className="text-xs text-cyan-100/80">Chọn khối lớp 6–12, phân khu môn học & 4 kỳ đánh giá</div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-cyan-300 transition group-hover:translate-x-1" />
            </Link>

            <Link
              href={`/learn?grade=${character.gradeLevel}`}
              className="group flex items-center justify-between rounded-2xl border border-violet-400/35 bg-violet-500/10 p-4 transition hover:bg-violet-500/20"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="h-6 w-6 text-violet-300" />
                <div>
                  <div className="font-display font-bold text-white">
                    Kho Bài giảng Tự học ({completedLessonIds.length}/18 bài đã xong)
                  </div>
                  <div className="text-xs text-violet-100/80">
                    Đề cương HK1–HK2, 18 chuyên đề, 54 ví dụ chi tiết & 72 bài tập
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-violet-300 transition group-hover:translate-x-1" />
            </Link>

            <Link
              href={`/battle?grade=${character.gradeLevel}&mode=endless`}
              className="group flex items-center justify-between rounded-2xl border border-rose-400/35 bg-rose-500/10 p-4 transition hover:bg-rose-500/20"
            >
              <div className="flex items-center gap-3">
                <InfinityIcon className="h-6 w-6 text-rose-300" />
                <div>
                  <div className="font-display font-bold text-white">
                    Ôn tập Liên tục Toán {character.gradeLevel} • Kỷ lục: Chặng {bestEndlessWave}
                  </div>
                  <div className="text-xs text-rose-100/80">
                    Luyện tập không giới hạn & rèn phản xạ 4 kỳ kiểm tra
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-rose-300 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Badge Showcase (Huy hiệu Elite / 4 SS / Endless) */}
      <section className="arcane-panel rounded-3xl p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-300" />
            <h2 className="font-display text-lg font-bold text-white">
              Huy hiệu Thành tích (Chuyên đề • 4 Kỳ Đánh giá • Ôn tập Liên tục)
            </h2>
          </div>
          <span className="font-mono-num text-xs font-bold text-amber-300">
            {earnedBadges.length} Huy hiệu •{' '}
            <Link href="/community?tab=leaderboard" className="text-cyan-300 underline hover:text-cyan-200">
              Xem Bảng xếp hạng →
            </Link>
          </span>
        </div>

        {earnedBadges.length === 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-xs text-slate-400">
            <span>
              Bạn chưa đạt huy hiệu nào. Hãy vào <strong className="text-cyan-300">Bản đồ Kiến thức</strong> và
              hoàn thành bài kiểm tra Chuyên đề, Đánh giá 4 kỳ hoặc vượt Chặng 3 Ôn tập Liên tục!
            </span>
            <Link
              href="/world"
              className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 font-bold text-white hover:bg-violet-500"
            >
              <Swords className="h-3.5 w-3.5" />
              Bắt đầu Đánh giá
            </Link>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {earnedBadges.map((badge) => (
              <div
                key={badge.code}
                className="flex items-center gap-3 rounded-2xl border border-amber-400/30 bg-slate-950/65 p-3.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                  <Award className="h-5 w-5" style={{ color: badge.accentHex }} />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-white">{badge.name}</div>
                  <div className="text-[11px] text-slate-400">
                    Toán {badge.gradeLevel} • {badge.seasonCode ?? badge.tier}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bottom 2 Columns: Active Quests + Citadel Supply Shop */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="arcane-panel rounded-3xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ScrollText className="h-5 w-5 text-violet-300" />
              <h2 className="font-display text-lg font-bold text-white">Nhiệm vụ đang thực hiện</h2>
            </div>
            <Link href="/quests" className="text-xs font-semibold text-cyan-300 hover:underline">
              Xem tất cả →
            </Link>
          </div>

          <div className="space-y-3">
            {quests
              .filter((q) => q.status !== QuestStatus.SKIPPED)
              .map((q) => (
                <div
                  key={q.id}
                  className="rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                        {q.type === 'CROSS_REALM_COMBO'
                          ? 'Kết hợp Liên chuyên đề • Tăng cấp nhanh'
                          : q.type === 'DAILY'
                            ? 'Nhiệm vụ Hàng ngày'
                            : 'Nhiệm vụ Trọng tâm'}
                      </span>
                      <h3 className="mt-0.5 text-sm font-bold text-white">{q.title}</h3>
                      <p className="mt-1 text-xs text-slate-400">{q.description}</p>
                    </div>
                    {q.status === QuestStatus.COMPLETED ? (
                      <button
                        type="button"
                        onClick={() => claimQuest(q.id)}
                        className="shrink-0 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
                      >
                        Nhận thưởng
                      </button>
                    ) : (
                      <span
                        className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          q.status === QuestStatus.CLAIMED
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {q.status === QuestStatus.CLAIMED
                          ? 'Đã nhận'
                          : `${q.currentCount}/${q.targetCount}`}
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5 flex items-center gap-3 text-[11px] font-semibold text-slate-300">
                    <span className="text-violet-300">+{q.rewardXp} điểm KN</span>
                    <span className="text-amber-300">+{q.rewardGold} điểm tích lũy</span>
                  </div>
                </div>
              ))}
          </div>
        </section>

        <section className="arcane-panel rounded-3xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-amber-300" />
              <h2 className="font-display text-lg font-bold text-white">
                Học cụ Hỗ trợ (Dùng trong Đánh giá)
              </h2>
            </div>
            <span className="font-mono-num text-xs font-bold text-amber-300">
              {character.gold} điểm
            </span>
          </div>

          <div className="space-y-3">
            {inventory.map((item) => (
              <div
                key={item.code}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-cyan-300 ring-1 ring-white/10">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-white">{item.name}</h3>
                      <span className="font-mono-num rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-cyan-200">
                        x{item.quantity}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{item.description}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => buyItem(item.code)}
                  disabled={character.gold < item.priceGold}
                  className="shrink-0 rounded-xl border border-amber-400/40 bg-amber-400/15 px-3 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-400/25 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Đổi • {item.priceGold} điểm
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Admin Control Panel (Only visible for ADMIN role) */}
      {userRole === 'ADMIN' && (
        <section className="arcane-panel rounded-3xl border-rose-400/30 p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-300" />
              <h2 className="font-display text-lg font-bold text-white">
                Quản trị Tài khoản Học sinh (Chỉ dành cho Quản trị viên)
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-200">
                {studentAccounts.length} tài khoản học sinh
              </span>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-violet-600 px-3.5 py-1.5 text-xs font-extrabold text-white shadow hover:brightness-110"
              >
                Mở Trung tâm Quản trị Đầy đủ (Cấp điểm · Góp ý · Cộng đồng)
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {studentAccounts.length === 0 ? (
            <p className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-xs text-slate-400">
              Chưa có tài khoản học sinh nào được đăng ký. Khi có người đăng ký tại <code>/register</code>,
              danh sách nhân vật sẽ hiển thị tại đây.
            </p>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {studentAccounts.map((acc) => (
                <div
                  key={acc.email}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                >
                  <div>
                    <div className="text-sm font-bold text-white">
                      {acc.character.displayName || '(Chưa đặt tên nhân vật)'}
                    </div>
                    <div className="text-xs text-slate-400">
                      {acc.email} • Lv.{acc.character.level} • Lớp {acc.character.gradeLevel} •{' '}
                      {acc.character.gold}G
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteStudentAccount(acc.email)}
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-400/35 bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-200 hover:bg-rose-500/25"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Xóa
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
