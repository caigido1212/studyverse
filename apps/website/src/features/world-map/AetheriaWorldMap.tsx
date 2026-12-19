'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Infinity as InfinityIcon,
  Layers,
  Lock,
  RotateCcw,
  SkipForward,
  Sparkles,
  Swords,
  Wand2,
  Zap,
} from 'lucide-react';
import { BossType, NodeStatus, QuestStatus, QuestType } from '@studyverse/shared';
import {
  MATH_ENCOUNTERS_BY_GRADE,
  WORLD_DIMENSIONS,
  createEndlessBadge,
} from '@/lib/worldDimensions';
import { STUDY_LESSONS } from '@/lib/markdownLessons';
import { StatBar } from '@/components/StatBar';
import { useGameStore } from '@/stores/gameStore';

export function AetheriaWorldMap() {
  const {
    character,
    quests,
    earnedBadges,
    clearedEncounterIds,
    completedLessonIds,
    customLessons,
    bestEndlessWave,
    claimQuest,
    skipQuest,
    restoreQuest,
  } = useGameStore();

  const [selectedGrade, setSelectedGrade] = useState<6 | 7 | 8 | 9 | 10 | 11 | 12>(
    character.gradeLevel,
  );
  const [selectedRealmSlug, setSelectedRealmSlug] = useState<string>(
    `math-${character.gradeLevel}`,
  );

  const activeDimension =
    WORLD_DIMENSIONS.find((d) => d.grade === selectedGrade) ?? WORLD_DIMENSIONS[4];

  const handleSelectDimension = (grade: 6 | 7 | 8 | 9 | 10 | 11 | 12) => {
    setSelectedGrade(grade);
    setSelectedRealmSlug(`math-${grade}`);
  };

  const activeRealm =
    activeDimension.realms.find((r) => r.slug === selectedRealmSlug) ??
    activeDimension.realms[0];

  const isDimensionUnlocked = activeDimension.status === NodeStatus.UNLOCKED;
  const isMathUnlocked =
    isDimensionUnlocked && activeRealm.status === NodeStatus.UNLOCKED;

  const hsGrade = (selectedGrade >= 10 ? selectedGrade : 10) as 10 | 11 | 12;
  const encounters = MATH_ENCOUNTERS_BY_GRADE[hsGrade];
  const lessonsInGrade = [...STUDY_LESSONS, ...customLessons].filter((l) => l.grade === hsGrade);
  const completedLessonsInGrade = lessonsInGrade.filter((l) =>
    completedLessonIds.includes(l.id),
  ).length;
  const clearedCountInGrade = encounters.filter((e) =>
    clearedEncounterIds.includes(e.id),
  ).length;
  const mathMastery = isMathUnlocked
    ? Math.min(
        100,
        Math.round(
          (completedLessonsInGrade / Math.max(1, lessonsInGrade.length)) * 50 +
            (clearedCountInGrade / encounters.length) * 50,
        ),
      )
    : 0;

  const comboQuests = quests.filter((q) => q.type === QuestType.CROSS_REALM_COMBO);
  const endlessBadge = createEndlessBadge(hsGrade);
  const hasEndlessBadge = earnedBadges.some((b) => b.code === endlessBadge.code);

  return (
    <div className="space-y-6">
      {/* 1. Dimension Selector (Lớp 6 -> Lớp 12) */}
      <section className="arcane-panel rounded-3xl p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-cyan-300" />
            <div>
              <h1 className="font-display text-lg font-extrabold text-white sm:text-xl">
                Bản đồ Kiến thức Đa Khối (Lớp 6 → Lớp 12)
              </h1>
              <p className="text-xs text-slate-400">
                Khối 10–12 đã mở phân khu Toán học (4 kỳ đánh giá + Chuyên đề nâng cao + Ôn tập liên tục). Khối 6–9 và các môn khác đang chuẩn bị ra mắt.
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-200">
            <Award className="h-3.5 w-3.5" />
            Huy hiệu đã sở hữu: {earnedBadges.length}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {WORLD_DIMENSIONS.map((dim) => {
            const isSelected = dim.grade === selectedGrade;
            const unlocked = dim.status === NodeStatus.UNLOCKED;
            return (
              <button
                key={dim.grade}
                type="button"
                onClick={() => handleSelectDimension(dim.grade)}
                className={`relative rounded-2xl border p-3 text-left transition ${
                  isSelected
                    ? 'border-cyan-300 bg-cyan-500/15 shadow-[0_0_20px_rgba(34,211,238,0.22)]'
                    : unlocked
                      ? 'border-violet-400/35 bg-slate-950/70 hover:border-violet-300'
                      : 'border-white/10 bg-slate-950/40 opacity-70 hover:opacity-95'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-num text-[10px] font-bold text-slate-400">
                    {dim.code}
                  </span>
                  {unlocked ? (
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  ) : (
                    <Lock className="h-3 w-3 text-slate-500" />
                  )}
                </div>
                <div className="mt-1 font-display text-sm font-extrabold text-white">
                  Lớp {dim.grade}
                </div>
                <div
                  className={`mt-0.5 text-[10px] font-semibold ${
                    unlocked ? 'text-cyan-300' : 'text-slate-500'
                  }`}
                >
                  {unlocked ? 'Đang mở Toán' : 'Sắp ra mắt'}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. 2D SVG Subject Realms Map inside Selected Dimension + Realm Summary */}
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="arcane-panel relative overflow-hidden rounded-3xl p-4 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                {activeDimension.code} • {activeDimension.name}
              </span>
              <h2 className="font-display text-lg font-extrabold text-white">
                Sơ đồ các Phân khu Môn học — Lớp {activeDimension.grade}
              </h2>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                isDimensionUnlocked
                  ? 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                  : 'border border-white/15 bg-slate-800/80 text-slate-400'
              }`}
            >
              {isDimensionUnlocked ? 'Đã mở học liệu' : 'Sắp ra mắt (Lớp 6–9)'}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070a14]">
            <svg
              viewBox="0 0 100 62.5"
              className="h-full w-full"
              role="img"
              aria-label={`Bản đồ chiều không gian lớp ${activeDimension.grade}`}
            >
              <defs>
                <radialGradient id="dimNebula" cx="45%" cy="45%" r="60%">
                  <stop
                    offset="0%"
                    stopColor={activeDimension.accentHex}
                    stopOpacity={isDimensionUnlocked ? '0.24' : '0.1'}
                  />
                  <stop offset="60%" stopColor="#7C5CFF" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#070a14" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="100" height="62.5" fill="url(#dimNebula)" />

              {[20, 40, 60, 80].map((x) => (
                <line
                  key={`gx_${x}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={62.5}
                  stroke="rgba(148,163,184,0.06)"
                  strokeWidth="0.2"
                />
              ))}
              {[15, 31, 47].map((y) => (
                <line
                  key={`gy_${y}`}
                  x1={0}
                  y1={y}
                  x2={100}
                  y2={y}
                  stroke="rgba(148,163,184,0.06)"
                  strokeWidth="0.2"
                />
              ))}

              {/* Ley-lines linking subject realms */}
              <path
                d="M 22 22.5 L 50 15 L 78 22.5 M 22 22.5 L 28 46.25 L 54 42.5 L 78 46.25 M 50 15 L 54 42.5"
                fill="none"
                stroke="rgba(34, 211, 238, 0.28)"
                strokeWidth="0.45"
                strokeDasharray="1.4 1.2"
              />
            </svg>

            {activeDimension.realms.map((realm) => {
              const isSelected = realm.slug === activeRealm.slug;
              const unlocked = realm.status === NodeStatus.UNLOCKED;

              return (
                <button
                  key={realm.slug}
                  type="button"
                  onClick={() => setSelectedRealmSlug(realm.slug)}
                  style={{ left: `${realm.mapPosX}%`, top: `${realm.mapPosY}%` }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 text-center transition ${
                    isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                  }`}
                >
                  <div
                    className={`mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border-2 transition sm:h-13 sm:w-13 ${
                      isSelected
                        ? 'border-cyan-300 bg-[#182144] shadow-[0_0_24px_rgba(34,211,238,0.5)]'
                        : unlocked
                          ? 'border-cyan-400/70 bg-[#131936] shadow-[0_0_16px_rgba(34,211,238,0.25)]'
                          : 'border-slate-700 bg-slate-900/90 opacity-70'
                    }`}
                  >
                    {unlocked ? (
                      <Sparkles className="h-5 w-5" style={{ color: realm.accentHex }} />
                    ) : (
                      <Lock className="h-4 w-4 text-slate-500" />
                    )}
                  </div>
                  <div className="mt-1 rounded-lg bg-[#090b14]/90 px-2 py-0.5 text-[10px] font-bold text-white ring-1 ring-white/10 sm:text-[11px]">
                    {realm.subjectName}
                    <span
                      className={`block text-[9px] font-semibold ${
                        unlocked ? 'text-emerald-300' : 'text-slate-500'
                      }`}
                    >
                      {unlocked ? 'Đã mở' : 'Sắp ra mắt'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Realm Overview Panel */}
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
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  isMathUnlocked
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {isMathUnlocked ? 'ĐANG MỞ' : 'SẮP RA MẮT'}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
              {activeRealm.realmName}
            </h3>
            <p className="mt-1 text-xs font-semibold text-cyan-300">{activeRealm.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {activeRealm.description}
            </p>

            {isMathUnlocked ? (
              <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <StatBar
                  label={`Mức độ Nắm vững Toán ${hsGrade}`}
                  value={mathMastery}
                  max={100}
                  colorClass="bg-gradient-to-r from-cyan-400 to-emerald-400"
                />
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Bài giảng tự học đã hoàn thành</span>
                  <span className="font-mono-num font-bold text-white">
                    {completedLessonsInGrade} / {lessonsInGrade.length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Kỳ đánh giá & Chuyên đề đã hoàn thành</span>
                  <span className="font-mono-num font-bold text-white">
                    {clearedCountInGrade} / {encounters.length}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Kỷ lục Ôn tập Liên tục</span>
                  <span className="font-mono-num font-bold text-violet-300">
                    Chặng {bestEndlessWave}
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-xs leading-relaxed text-slate-400">
                Hiện tại STUDYVERSE đang tập trung hoàn thiện chiều sâu học liệu cho{' '}
                <strong className="text-cyan-300">Toán học Lớp 10, 11, 12</strong> (4 kỳ đánh giá
                định kỳ, thử thách nâng cao, ôn tập liên tục và huy hiệu). Khối 6–9 và các môn Lý,
                Hóa, Văn, Anh, Sử đã dựng sẵn cấu trúc để mở dần ở các giai đoạn tiếp theo.
              </div>
            )}
          </div>

          <div className="mt-5 space-y-2.5">
            {isMathUnlocked ? (
              <>
                <Link
                  href={`/learn?grade=${hsGrade}`}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-500"
                >
                  <BookOpen className="h-4 w-4" />
                  Mở Kho Bài giảng Toán {hsGrade} ({lessonsInGrade.length} bài)
                </Link>
                <Link
                  href={`/generator?grade=${hsGrade}`}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-violet-400/40 bg-violet-500/15 px-4 py-2.5 text-sm font-bold text-violet-200 transition hover:bg-violet-500/25"
                >
                  <Wand2 className="h-4 w-4" />
                  Tự sinh Đề luyện tập Toán {hsGrade}
                </Link>
                <Link
                  href={`/battle?grade=${hsGrade}&mode=endless`}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-400/45 bg-cyan-500/15 px-4 py-3 text-sm font-bold text-cyan-200 transition hover:bg-cyan-500/25"
                >
                  <InfinityIcon className="h-4 w-4" />
                  Chế độ Ôn tập Liên tục Toán {hsGrade}
                </Link>
              </>
            ) : (
              <button
                type="button"
                onClick={() => handleSelectDimension(10)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-3 text-xs font-bold text-cyan-200 hover:bg-cyan-500/20"
              >
                Chuyển nhanh sang Phân khu Toán 10–12 đang mở →
              </button>
            )}
          </div>
        </aside>
      </div>

      {/* 2B. Self-Study Markdown Lessons Roadmap for Selected Grade (10-12) */}
      {isMathUnlocked && (
        <section className="arcane-panel rounded-3xl p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                Lộ trình Tự học Lý thuyết • Toán Lớp {hsGrade}
              </span>
              <h2 className="mt-0.5 font-display text-xl font-extrabold text-white">
                Hệ thống Bài giảng Chi tiết, Ví dụ có Lời giải & Bài tập Tự luyện
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Mỗi bài giảng gồm lý thuyết trọng tâm chuẩn chương trình GDPT 2018, 3 ví dụ giải chi tiết từng bước và 10 bài tập tự luyện phân hóa (4 Dễ · 4 Trung bình · 2 Khó).
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/learn?grade=${hsGrade}&view=syllabus`}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-amber-400/40 bg-amber-500/15 px-4 py-2 text-xs font-extrabold text-amber-200 hover:bg-amber-500/25"
              >
                <FileText className="h-4 w-4" />
                Đề cương HK1 & HK2 Toán {hsGrade}
              </Link>
              <Link
                href={`/generator?grade=${hsGrade}`}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-extrabold text-cyan-200 hover:bg-cyan-500/25"
              >
                <Wand2 className="h-4 w-4" />
                Tự sinh Đề luyện tập
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {lessonsInGrade.map((lesson) => {
              const done = completedLessonIds.includes(lesson.id);
              return (
                <div
                  key={lesson.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                    done
                      ? 'border-emerald-400/35 bg-emerald-950/20'
                      : 'border-white/10 bg-slate-950/65 hover:border-cyan-400/35'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-violet-200">
                        {lesson.isCustom ? 'Chuyên đề bổ sung' : `Bài ${lesson.lessonNumber}`}
                      </span>
                      {done && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                    </div>
                    <h3 className="mt-2.5 font-display text-sm font-bold leading-snug text-white">
                      {lesson.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-400">{lesson.chapterTitle}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-semibold text-cyan-200">
                      <span className="rounded-md bg-white/5 px-2 py-0.5">
                        {lesson.examples.length} Ví dụ chi tiết
                      </span>
                      <span className="rounded-md bg-white/5 px-2 py-0.5">
                        {lesson.exercises.length} Bài tập tự luyện
                      </span>
                      <span className="rounded-md bg-white/5 px-2 py-0.5">
                        ~{lesson.estimatedMins} phút
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Link
                      href={`/learn?grade=${hsGrade}&lesson=${lesson.id}`}
                      className={`flex items-center justify-center gap-1 rounded-xl py-2 text-xs font-extrabold transition ${
                        done
                          ? 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                          : 'bg-violet-600 text-white hover:bg-violet-500'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {done ? 'Ôn lại' : 'Học bài'}
                    </Link>
                    <Link
                      href={`/learn?grade=${hsGrade}&lesson=${lesson.id}&tab=practice`}
                      className="flex items-center justify-center gap-1 rounded-xl border border-cyan-400/35 bg-cyan-500/15 py-2 text-xs font-extrabold text-cyan-200 transition hover:bg-cyan-500/25"
                    >
                      <Zap className="h-3.5 w-3.5" />
                      Luyện {lesson.exercises.length} câu
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Elite + 4 Season Bosses (Giữa Kì 1, Cuối Kì 1, Giữa Kì 2, Cuối Kì 2) + Endless Mode */}
      {isMathUnlocked && (
        <section className="arcane-panel rounded-3xl p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-300">
                Lộ trình Kiểm tra Định kỳ • Toán Lớp {hsGrade}
              </span>
              <h2 className="mt-0.5 font-display text-xl font-extrabold text-white">
                Chuyên đề Nâng cao, 4 Kỳ Đánh giá (Giữa kỳ I → Cuối kỳ II) & Ôn tập Liên tục
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Hoàn thành từng bài kiểm tra Chuyên đề hoặc Kỳ đánh giá để nhận Huy hiệu thành tích tương ứng.
              </p>
            </div>
            <Link
              href={`/battle?grade=${hsGrade}&mode=endless`}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg transition hover:brightness-110"
            >
              <InfinityIcon className="h-4 w-4" />
              Ôn tập Liên tục • Toán {hsGrade}
              {hasEndlessBadge && <Award className="h-3.5 w-3.5 text-amber-200" />}
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {encounters.map((enc) => {
              const cleared = clearedEncounterIds.includes(enc.id);
              const isElite = enc.type === BossType.ELITE;
              return (
                <div
                  key={enc.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                    cleared
                      ? 'border-emerald-400/35 bg-emerald-950/20'
                      : isElite
                        ? 'border-sky-400/35 bg-sky-950/20'
                        : 'border-rose-400/25 bg-slate-950/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                          isElite
                            ? 'bg-sky-500/20 text-sky-200'
                            : 'bg-rose-500/20 text-rose-200'
                        }`}
                      >
                        {enc.seasonLabel}
                      </span>
                      {cleared && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                    </div>

                    <h3 className="mt-3 font-display text-base font-bold text-white">
                      {enc.name}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                      {enc.curriculumFocus}
                    </p>

                    <div className="mt-3 space-y-1 text-[11px] text-slate-300">
                      <div className="flex justify-between">
                        <span>Độ khó / Mức độ</span>
                        <span className="font-mono-num font-bold text-white">
                          {enc.maxHp} • {enc.baseAtk}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Điểm thưởng</span>
                        <span className="font-mono-num font-bold text-amber-300">
                          +{enc.rewardXp} KN • +{enc.rewardGold} đ
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0c1022] px-2.5 py-2 text-[11px]">
                      <Award
                        className="h-4 w-4 shrink-0"
                        style={{ color: enc.rewardBadge.accentHex }}
                      />
                      <span className="truncate font-semibold text-slate-200">
                        {enc.rewardBadge.name}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/battle?grade=${hsGrade}&encounter=${enc.id}`}
                    className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold transition ${
                      cleared
                        ? 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                        : 'bg-rose-600/85 text-white hover:bg-rose-500'
                    }`}
                  >
                    <Swords className="h-3.5 w-3.5" />
                    {cleared ? 'Làm lại bài ôn' : 'Bắt đầu Đánh giá'}
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Cross-Realm Combo Quests (Lên LV nhanh - Có thể Skip) */}
      <section className="arcane-panel rounded-3xl p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-300" />
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Nhiệm vụ Liên chuyên đề (Tăng tiến nhanh — Có thể bỏ qua)
              </h2>
              <p className="text-xs text-slate-400">
                Kết hợp hoạt động học tập từ nhiều chuyên đề để nhận điểm kinh nghiệm cao hơn. Có thể bấm{' '}
                <strong className="text-slate-200">Bỏ qua</strong> nếu không muốn thực hiện (không ảnh hưởng tiến trình).
              </p>
            </div>
          </div>
          <Link href="/quests" className="text-xs font-semibold text-cyan-300 hover:underline">
            Xem Lộ trình Nhiệm vụ →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {comboQuests.map((quest) => {
            const isSkipped = quest.status === QuestStatus.SKIPPED;
            const isReady = quest.status === QuestStatus.COMPLETED;
            const isClaimed = quest.status === QuestStatus.CLAIMED;

            return (
              <div
                key={quest.id}
                className={`rounded-2xl border p-4 transition ${
                  isSkipped
                    ? 'border-white/10 bg-slate-950/40 opacity-65'
                    : isReady
                      ? 'border-amber-400/50 bg-amber-500/10'
                      : 'border-violet-400/30 bg-slate-950/65'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-amber-400/20 px-2 py-0.5 text-[10px] font-extrabold text-amber-200">
                        TĂNG TIẾN x2
                      </span>
                      {quest.linkedRealms?.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-cyan-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-white">{quest.title}</h3>
                    <p className="mt-1 text-xs text-slate-400">{quest.description}</p>
                  </div>

                  <div className="shrink-0 text-right">
                    <div className="font-mono-num text-xs font-extrabold text-violet-300">
                      +{quest.rewardXp} KN
                    </div>
                    <div className="font-mono-num text-[11px] font-bold text-amber-300">
                      +{quest.rewardGold} điểm
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-num text-xs text-slate-300">
                    Tiến độ: {quest.currentCount} / {quest.targetCount}
                  </span>

                  <div className="flex items-center gap-2">
                    {isReady && (
                      <button
                        type="button"
                        onClick={() => claimQuest(quest.id)}
                        className="rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
                      >
                        Nhận thưởng
                      </button>
                    )}
                    {isClaimed && (
                      <span className="rounded-xl bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                        Đã nhận
                      </span>
                    )}
                    {quest.status === QuestStatus.ACTIVE && quest.skippable && (
                      <button
                        type="button"
                        onClick={() => skipQuest(quest.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
                      >
                        <SkipForward className="h-3.5 w-3.5" />
                        Bỏ qua
                      </button>
                    )}
                    {isSkipped && (
                      <button
                        type="button"
                        onClick={() => restoreQuest(quest.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/20"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Khôi phục
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
