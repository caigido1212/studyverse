'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Compass,
  HelpCircle,
  ScrollText,
  Settings,
  ShieldAlert,
  Sparkles,
  Swords,
} from 'lucide-react';
import { QuestStatus } from '@studyverse/shared';
import { STUDY_LESSONS } from '@/lib/markdownLessons';
import { StatBar } from '@/components/StatBar';
import { useGameStore } from '@/stores/gameStore';
import { useSettingsStore } from '@/stores/settingsStore';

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
    quests,
    earnedBadges,
    completedLessonIds,
    clearedEncounterIds,
    bestEndlessWave,
    claimQuest,
    openGuide,
  } = useGameStore();
  const { dailyGoalMinutes } = useSettingsStore();

  const lessonsInGrade = STUDY_LESSONS.filter((l) => l.grade === character.gradeLevel);
  const doneInGrade = lessonsInGrade.filter((l) => completedLessonIds.includes(l.id)).length;
  const totalLessonsCount = STUDY_LESSONS.length;
  const gradeProgressPct = Math.round((doneInGrade / Math.max(1, lessonsInGrade.length)) * 100);
  const studentAccountsCount = Object.values(accounts).filter((acc) => acc.role !== 'ADMIN').length;
  const highlightedQuests = quests
    .filter((q) => q.status !== QuestStatus.SKIPPED && q.status !== QuestStatus.CLAIMED)
    .slice(0, 2);

  return (
    <div className="space-y-6">
      {/* 1. Hero Tổng quan gọn nhẹ, dễ tiếp cận */}
      <section className="arcane-panel rounded-3xl p-6 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-3 py-1 text-xs font-bold text-violet-200 ring-1 ring-violet-400/30">
                <Sparkles className="h-3.5 w-3.5" />
                Lớp {character.gradeLevel} • SGK {TEXTBOOK_NAMES[character.textbookSlug] ?? character.textbookSlug}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300">
                <Clock className="h-3 w-3 text-cyan-300" />
                Mục tiêu: {dailyGoalMinutes} phút/ngày
              </span>
            </div>

            <h1 className="mt-3 font-display text-2xl font-extrabold text-white md:text-3xl">
              Xin chào, {character.displayName}
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Chọn một bước bên dưới để tiếp tục tự học Toán {character.gradeLevel}. Các thông số chi tiết & công cụ mở rộng nằm gọn trong Menu 3 gạch (☰).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={openGuide}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
            >
              <HelpCircle className="h-3.5 w-3.5 text-cyan-300" />
              Hướng dẫn
            </button>
            <Link
              href="/settings"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
            >
              <Settings className="h-3.5 w-3.5 text-violet-300" />
              Cài đặt
            </Link>
          </div>
        </div>

        {/* 3 chỉ số học tập cốt lõi + 1 thanh tiến độ rõ ràng */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="text-xs text-slate-400">Tiến độ Toán {character.gradeLevel}</div>
            <div className="font-mono-num mt-1 text-xl font-extrabold text-white">
              {doneInGrade}/{lessonsInGrade.length}{' '}
              <span className="text-xs font-normal text-slate-400">bài giảng</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="text-xs text-slate-400">Kỳ đánh giá đã vượt</div>
            <div className="font-mono-num mt-1 text-xl font-extrabold text-cyan-300">
              {clearedEncounterIds.length}{' '}
              <span className="text-xs font-normal text-slate-400">
                • Kỷ lục Chặng {bestEndlessWave}
              </span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="text-xs text-slate-400">Huy hiệu Thành tích</div>
            <div className="font-mono-num mt-1 text-xl font-extrabold text-amber-300">
              {earnedBadges.length}{' '}
              <span className="text-xs font-normal text-slate-400">
                • Tổng {completedLessonIds.length}/{totalLessonsCount} bài toàn cấp
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <StatBar
            label={`Mức độ hoàn thành Kho Bài giảng Toán ${character.gradeLevel}`}
            value={gradeProgressPct}
            max={100}
            colorClass="bg-gradient-to-r from-violet-500 to-cyan-400"
          />
        </div>
      </section>

      {/* 2. Ba lối vào học tập trọng tâm */}
      <section className="grid gap-4 md:grid-cols-3">
        <Link
          href={`/learn?grade=${character.gradeLevel}`}
          className="arcane-panel group flex flex-col justify-between rounded-3xl p-5 transition hover:border-cyan-400/50"
        >
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600/20 text-violet-300 ring-1 ring-violet-400/35">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-lg font-extrabold text-white">
              Kho Bài giảng Toán {character.gradeLevel}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Đủ 10 bài HK1–HK2, lý thuyết KaTeX, 3 ví dụ giải chi tiết và 10 câu luyện tập phân hóa mỗi bài.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300">
            Vào học ngay
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </div>
        </Link>

        <Link
          href="/world"
          className="arcane-panel group flex flex-col justify-between rounded-3xl p-5 transition hover:border-cyan-400/50"
        >
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/35">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-lg font-extrabold text-white">
              Bản đồ Kiến thức (6–12)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Chuyển nhanh giữa các khối lớp, xem lộ trình môn học, Đề cương toàn khóa và 4 kỳ kiểm tra.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300">
            Mở Bản đồ
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </div>
        </Link>

        <Link
          href={`/battle?grade=${character.gradeLevel}&mode=endless`}
          className="arcane-panel group flex flex-col justify-between rounded-3xl p-5 transition hover:border-cyan-400/50"
        >
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/35">
              <Swords className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-lg font-extrabold text-white">
              Phòng Đánh giá & Ôn tập
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Thi thử Giữa kỳ – Cuối kỳ, Ôn tập liên tục và nhận Báo cáo Lỗ hổng Kiến thức tự động.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300">
            Bắt đầu Đánh giá
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </div>
        </Link>
      </section>

      {/* 3. Tóm tắt gọn 2 cột: Nhiệm vụ nổi bật + Huy hiệu mới nhất */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="arcane-panel rounded-3xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ScrollText className="h-4 w-4 text-violet-300" />
              <h2 className="font-display text-base font-bold text-white">Nhiệm vụ nổi bật</h2>
            </div>
            <Link href="/quests" className="text-xs font-semibold text-cyan-300 hover:underline">
              Xem tất cả →
            </Link>
          </div>

          {highlightedQuests.length === 0 ? (
            <p className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-xs text-slate-400">
              Bạn đã hoàn thành các nhiệm vụ hiện tại. Mở mục <strong>Nhiệm vụ</strong> trong Menu 3 gạch để xem thêm.
            </p>
          ) : (
            <div className="space-y-2.5">
              {highlightedQuests.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3.5"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-white">{q.title}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      Tiến độ: {q.currentCount}/{q.targetCount} • +{q.rewardXp} KN
                    </div>
                  </div>
                  {q.status === QuestStatus.COMPLETED ? (
                    <button
                      type="button"
                      onClick={() => claimQuest(q.id)}
                      className="shrink-0 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
                    >
                      Nhận thưởng
                    </button>
                  ) : (
                    <span className="shrink-0 rounded-lg bg-white/5 px-2.5 py-1 text-[11px] font-bold text-slate-300">
                      Đang làm
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="arcane-panel rounded-3xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-300" />
              <h2 className="font-display text-base font-bold text-white">Huy hiệu gần nhất</h2>
            </div>
            <Link
              href="/community?tab=leaderboard"
              className="text-xs font-semibold text-cyan-300 hover:underline"
            >
              Bảng xếp hạng →
            </Link>
          </div>

          {earnedBadges.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-xs leading-relaxed text-slate-400">
              Chưa có huy hiệu nào. Hoàn thành một kỳ đánh giá trong <strong>Phòng Đánh giá</strong> để mở khóa huy hiệu đầu tiên của bạn!
            </div>
          ) : (
            <div className="space-y-2.5">
              {earnedBadges.slice(0, 3).map((badge) => (
                <div
                  key={badge.code}
                  className="flex items-center gap-3 rounded-2xl border border-amber-400/25 bg-slate-950/60 p-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5">
                    <Award className="h-4 w-4" style={{ color: badge.accentHex }} />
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
      </div>

      {/* 4. Thanh truy cập nhanh Quản trị viên (gọn 1 dòng, chỉ hiện với ADMIN) */}
      {userRole === 'ADMIN' && (
        <section className="arcane-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl border-rose-400/35 px-5 py-3.5">
          <div className="flex items-center gap-2.5 text-xs text-slate-200">
            <ShieldAlert className="h-4 w-4 shrink-0 text-rose-300" />
            <span>
              <strong>Chế độ Quản trị viên:</strong> Hiện có{' '}
              <strong className="text-white">{studentAccountsCount}</strong> tài khoản học sinh đã đăng ký.
            </span>
          </div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-violet-600 px-3.5 py-1.5 text-xs font-extrabold text-white hover:brightness-110"
          >
            Mở Trung tâm Quản trị
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      )}
    </div>
  );
}
