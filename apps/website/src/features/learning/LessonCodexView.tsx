'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Sparkles,
  Target,
  Trash2,
  Wand2,
  XCircle,
} from 'lucide-react';
import { MathText } from '@/components/MathText';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { DemoBattleQuestion } from '@/lib/sampleWorld';
import { STUDY_LESSONS, StudyLessonDoc } from '@/lib/markdownLessons';
import { generateStructuredExam } from '@/lib/markdownQuizGenerator';
import { GradeSyllabusDoc } from '@/lib/loadSyllabusServer';
import { useGameStore } from '@/stores/gameStore';

interface LessonCodexViewProps {
  syllabusDocs?: GradeSyllabusDoc[];
}

type DifficultyFilter = 'ALL' | 1 | 2 | 3;

function getDifficultyMeta(difficulty: number) {
  if (difficulty <= 1) {
    return {
      label: 'Dễ',
      badgeClass: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
    };
  }
  if (difficulty === 2) {
    return {
      label: 'Trung bình',
      badgeClass: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
    };
  }
  return {
    label: 'Khó',
    badgeClass: 'border-rose-400/35 bg-rose-500/15 text-rose-200',
  };
}

export function LessonCodexView({ syllabusDocs = [] }: LessonCodexViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    character,
    completedLessonIds,
    customLessons,
    completeLesson,
    deleteCustomLesson,
    openAura,
  } = useGameStore();

  const allLessons: StudyLessonDoc[] = useMemo(
    () => [...STUDY_LESSONS, ...customLessons],
    [customLessons],
  );

  const paramLessonId = searchParams.get('lesson');
  const paramGrade = Number(searchParams.get('grade'));
  const paramTab = searchParams.get('tab');

  const initialGrade: 10 | 11 | 12 =
    paramGrade === 10 || paramGrade === 11 || paramGrade === 12
      ? paramGrade
      : (allLessons.find((l) => l.id === paramLessonId)?.grade ?? character.gradeLevel);

  const [selectedGrade, setSelectedGrade] = useState<10 | 11 | 12>(initialGrade);
  const [viewingSyllabus, setViewingSyllabus] = useState<boolean>(
    searchParams.get('view') === 'syllabus',
  );
  const [activeLessonId, setActiveLessonId] = useState<string>(
    paramLessonId ??
      STUDY_LESSONS.find((l) => l.grade === initialGrade)?.id ??
      STUDY_LESSONS[0].id,
  );
  const [activeTab, setActiveTab] = useState<'theory' | 'practice'>(
    paramTab === 'practice' ? 'practice' : 'theory',
  );
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('ALL');
  const activeSyllabus = syllabusDocs.find((s) => s.grade === selectedGrade);

  // Collapsible worked examples & per-question hints
  const [openExampleIds, setOpenExampleIds] = useState<Record<string, boolean>>({});
  const [openHintIds, setOpenHintIds] = useState<Record<string, boolean>>({});
  // Exercise answers per question id
  const [pickedAnswers, setPickedAnswers] = useState<Record<string, string>>({});
  const [checkedExercises, setCheckedExercises] = useState(false);
  const [extraPracticeSet, setExtraPracticeSet] = useState<DemoBattleQuestion[] | null>(null);
  const [practiceSetCode, setPracticeSetCode] = useState<string>('');
  const [seenPracticeSigs, setSeenPracticeSigs] = useState<string[]>([]);

  useEffect(() => {
    if (paramLessonId) {
      const found = allLessons.find((l) => l.id === paramLessonId);
      if (found) {
        setSelectedGrade(found.grade);
        setActiveLessonId(found.id);
      }
    }
  }, [paramLessonId, allLessons]);

  const lessonsInGrade = useMemo(
    () => allLessons.filter((l) => l.grade === selectedGrade),
    [allLessons, selectedGrade],
  );

  const hk1Lessons = useMemo(
    () => lessonsInGrade.filter((l) => !l.isCustom && (l.semester ?? (l.lessonNumber <= 5 ? 1 : 2)) === 1),
    [lessonsInGrade],
  );
  const hk2Lessons = useMemo(
    () => lessonsInGrade.filter((l) => !l.isCustom && (l.semester ?? (l.lessonNumber <= 5 ? 1 : 2)) === 2),
    [lessonsInGrade],
  );
  const customGradeLessons = useMemo(
    () => lessonsInGrade.filter((l) => l.isCustom),
    [lessonsInGrade],
  );

  const completedInGrade = useMemo(
    () => lessonsInGrade.filter((l) => completedLessonIds.includes(l.id)).length,
    [lessonsInGrade, completedLessonIds],
  );

  const activeLesson =
    allLessons.find((l) => l.id === activeLessonId) ??
    lessonsInGrade[0] ??
    STUDY_LESSONS[0];

  const isCompleted = completedLessonIds.includes(activeLesson.id);

  // Reset local exercise state when switching lessons
  useEffect(() => {
    setPickedAnswers({});
    setCheckedExercises(false);
    setOpenExampleIds({});
    setOpenHintIds({});
    setDifficultyFilter('ALL');
    setExtraPracticeSet(null);
    setPracticeSetCode('');
    setSeenPracticeSigs([]);
  }, [activeLesson.id]);

  const activeExercises = extraPracticeSet ?? activeLesson.exercises;

  const handleGenerateFreshLessonSet = () => {
    const res = generateStructuredExam({
      grade: activeLesson.grade,
      lessonIds: [activeLesson.id],
      questionCount: 10,
      includeProcedural: true,
      templatePreset: 'STANDARD',
      excludeSignatures: new Set(seenPracticeSigs),
    });
    setExtraPracticeSet(res.questions);
    setPracticeSetCode(res.examCode);
    setSeenPracticeSigs((prev) => [...prev, ...res.signatures].slice(-60));
    setPickedAnswers({});
    setCheckedExercises(false);
    setOpenHintIds({});
    setDifficultyFilter('ALL');
  };

  const toggleExample = (id: string) => {
    setOpenExampleIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleHint = (id: string) => {
    setOpenHintIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const easyQs = activeExercises.filter((q) => q.difficulty <= 1);
  const mediumQs = activeExercises.filter((q) => q.difficulty === 2);
  const hardQs = activeExercises.filter((q) => q.difficulty >= 3);

  const visibleExercises = activeExercises.filter((q) => {
    if (difficultyFilter === 'ALL') return true;
    if (difficultyFilter === 1) return q.difficulty <= 1;
    if (difficultyFilter === 2) return q.difficulty === 2;
    return q.difficulty >= 3;
  });

  const correctCount = activeExercises.filter(
    (q) => pickedAnswers[q.id] === q.correctOptionId,
  ).length;
  const easyCorrect = easyQs.filter((q) => pickedAnswers[q.id] === q.correctOptionId).length;
  const mediumCorrect = mediumQs.filter((q) => pickedAnswers[q.id] === q.correctOptionId).length;
  const hardCorrect = hardQs.filter((q) => pickedAnswers[q.id] === q.correctOptionId).length;

  const answeredCount = Object.keys(pickedAnswers).length;
  const passThreshold = Math.max(1, Math.ceil(activeExercises.length * 0.7));

  const handleGradeChange = (grade: 10 | 11 | 12) => {
    setSelectedGrade(grade);
    setViewingSyllabus(false);
    setActiveTab('theory');
    const first = allLessons.find((l) => l.grade === grade);
    if (first) {
      setActiveLessonId(first.id);
      router.replace(`/learn?grade=${grade}&lesson=${first.id}`);
    }
  };

  const handleSelectLesson = (lesson: StudyLessonDoc) => {
    setViewingSyllabus(false);
    setActiveLessonId(lesson.id);
    router.replace(`/learn?grade=${lesson.grade}&lesson=${lesson.id}`);
  };

  const handleGradeExercises = () => {
    setCheckedExercises(true);
    if (correctCount >= passThreshold) {
      completeLesson(activeLesson.id, activeLesson.rewardXp, activeLesson.rewardGold);
    }
  };

  const handleResetExercises = () => {
    setPickedAnswers({});
    setCheckedExercises(false);
    setOpenHintIds({});
  };

  const renderLessonItem = (lesson: StudyLessonDoc) => {
    const selected = !viewingSyllabus && lesson.id === activeLesson.id;
    const done = completedLessonIds.includes(lesson.id);
    return (
      <div
        key={lesson.id}
        className={`group flex items-start justify-between gap-2 rounded-2xl border p-2.5 transition ${
          selected
            ? 'border-cyan-400 bg-cyan-500/15'
            : 'border-white/10 bg-slate-950/60 hover:border-white/25'
        }`}
      >
        <button
          type="button"
          onClick={() => handleSelectLesson(lesson)}
          className="flex-1 text-left"
        >
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
            {lesson.isCustom ? (
              <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-amber-200">
                Chuyên đề bổ sung
              </span>
            ) : (
              <span className="text-cyan-300">Bài {lesson.lessonNumber}</span>
            )}
            <span>• {lesson.examples.length} VD • {lesson.exercises.length} câu LT</span>
          </div>
          <div className="mt-0.5 text-xs font-bold leading-snug text-white">
            {lesson.title}
          </div>
        </button>
        <div className="flex shrink-0 items-center gap-1 pt-0.5">
          {done && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
          {lesson.isCustom && (
            <button
              type="button"
              onClick={() => deleteCustomLesson(lesson.id)}
              className="rounded p-1 text-slate-500 hover:text-rose-300"
              title="Xóa bài Markdown cá nhân"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[310px_1fr]">
      {/* Left Curriculum Sidebar */}
      <aside className="arcane-panel h-fit rounded-3xl p-4 lg:sticky lg:top-20">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
            Kho Bài giảng Tự học
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-200 ring-1 ring-emerald-400/30">
            {completedInGrade}/{lessonsInGrade.length} bài
          </span>
        </div>

        {/* Grade Switcher */}
        <div className="mb-3 grid grid-cols-3 gap-1.5">
          {([10, 11, 12] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => handleGradeChange(g)}
              className={`rounded-xl py-1.5 text-xs font-bold transition ${
                selectedGrade === g
                  ? 'bg-cyan-400 text-slate-950'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              Toán {g}
            </button>
          ))}
        </div>

        {/* Full HK1 & HK2 Syllabus Entry */}
        {activeSyllabus && (
          <button
            type="button"
            onClick={() => setViewingSyllabus(true)}
            className={`mb-3 flex w-full items-start gap-2 rounded-2xl border p-3 text-left transition ${
              viewingSyllabus
                ? 'border-amber-400 bg-amber-500/15 text-white'
                : 'border-amber-400/25 bg-amber-950/20 text-amber-100 hover:border-amber-400/50'
            }`}
          >
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                Tổng hợp HK1 & HK2
              </div>
              <div className="mt-0.5 text-xs font-bold leading-snug text-white">
                Đề cương Toàn khóa Toán {selectedGrade}
              </div>
            </div>
          </button>
        )}

        {/* Lesson List Grouped by Semester */}
        <div className="max-h-[58vh] space-y-4 overflow-y-auto pr-1">
          {hk1Lessons.length > 0 && (
            <div>
              <div className="mb-1.5 px-1 text-[10px] font-extrabold uppercase tracking-wider text-violet-300">
                Học kỳ I ({hk1Lessons.length} bài giảng)
              </div>
              <div className="space-y-2">{hk1Lessons.map(renderLessonItem)}</div>
            </div>
          )}

          {hk2Lessons.length > 0 && (
            <div>
              <div className="mb-1.5 px-1 text-[10px] font-extrabold uppercase tracking-wider text-cyan-300">
                Học kỳ II ({hk2Lessons.length} bài giảng)
              </div>
              <div className="space-y-2">{hk2Lessons.map(renderLessonItem)}</div>
            </div>
          )}

          {customGradeLessons.length > 0 && (
            <div>
              <div className="mb-1.5 px-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                Chuyên đề bổ sung ({customGradeLessons.length})
              </div>
              <div className="space-y-2">{customGradeLessons.map(renderLessonItem)}</div>
            </div>
          )}
        </div>

        <Link
          href={`/generator?grade=${selectedGrade}&lesson=${activeLesson.id}`}
          className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-2.5 text-xs font-extrabold text-white transition hover:brightness-110"
        >
          <Wand2 className="h-3.5 w-3.5" />
          Tự sinh Đề luyện tập Toán {selectedGrade}
        </Link>
      </aside>

      {/* Right Main Self-Study Area */}
      {viewingSyllabus && activeSyllabus ? (
        <article className="arcane-panel rounded-3xl p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-200 ring-1 ring-amber-400/35">
                <FileText className="h-3.5 w-3.5" />
                Đề cương Toàn khóa • Học kỳ I & Học kỳ II
              </span>
              <h1 className="mt-3 font-display text-2xl font-extrabold text-white">
                {activeSyllabus.title}
              </h1>
            </div>
            <Link
              href={`/generator?grade=${selectedGrade}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-extrabold text-white hover:brightness-110"
            >
              <Wand2 className="h-4 w-4" />
              Sinh đề ôn từ Đề cương Toán {selectedGrade}
            </Link>
          </div>
          <div className="mt-6">
            <MarkdownRenderer markdown={activeSyllabus.content} />
          </div>
        </article>
      ) : (
        <div className="space-y-6">
          {/* Lesson Header + Mode Switcher (Lý thuyết & Ví dụ | Luyện tập 10 câu) */}
          <div className="arcane-panel rounded-3xl p-6 md:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-3 py-1 text-xs font-bold text-violet-200 ring-1 ring-violet-400/35">
                    <BookOpen className="h-3.5 w-3.5" />
                    Toán Lớp {activeLesson.grade} • {activeLesson.chapterTitle}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-slate-300">
                    <Clock className="h-3 w-3" />~{activeLesson.estimatedMins} phút tự học
                  </span>
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Đã hoàn thành
                    </span>
                  )}
                </div>
                <h1 className="mt-3 font-display text-2xl font-extrabold text-white md:text-3xl">
                  Bài {activeLesson.lessonNumber}: {activeLesson.title}
                </h1>
              </div>

              <button
                type="button"
                onClick={() =>
                  openAura(
                    `Tài liệu Bài giảng • ${activeLesson.title}`,
                    activeLesson.exercises[0]?.hint ??
                      'Hãy đọc phần lý thuyết trọng tâm và thử nháp Ví dụ 1 trước khi xem lời giải.',
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-200 hover:bg-amber-400/20"
              >
                <Bot className="h-4 w-4" />
                Trợ lý AI (Sắp ra mắt)
              </button>
            </div>

            {/* 2-Tab Navigation: Lý thuyết & Ví dụ vs Luyện tập 10 câu */}
            <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-slate-950/70 p-1.5">
              <button
                type="button"
                onClick={() => setActiveTab('theory')}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold transition sm:text-sm ${
                  activeTab === 'theory'
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>Lý thuyết & {activeLesson.examples.length} Ví dụ</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('practice')}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold transition sm:text-sm ${
                  activeTab === 'practice'
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <ListChecks className="h-4 w-4" />
                <span>
                  Luyện tập ({activeLesson.exercises.length} câu: {easyQs.length}D · {mediumQs.length}TB · {hardQs.length}K)
                </span>
              </button>
            </div>
          </div>

          {/* TAB 1: THEORY + WORKED EXAMPLES */}
          {activeTab === 'theory' && (
            <>
              <article className="arcane-panel rounded-3xl p-6 md:p-8">
                {/* Learning Objectives */}
                <div className="rounded-2xl border border-cyan-400/25 bg-cyan-950/20 p-4">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                    <Target className="h-4 w-4" />
                    Mục tiêu Tự học của Bài giảng
                  </div>
                  <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-200">
                    {activeLesson.objectives.map((obj, idx) => (
                      <li key={idx}>{obj}</li>
                    ))}
                  </ul>
                </div>

                {/* Full Markdown + KaTeX Theory */}
                <div className="mt-6">
                  <MarkdownRenderer markdown={activeLesson.markdownContent} />
                </div>
              </article>

              {/* Worked Examples */}
              {activeLesson.examples.length > 0 && (
                <section className="arcane-panel rounded-3xl p-6 md:p-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-extrabold text-white">
                      Ví dụ Minh họa có Lời giải Chi tiết ({activeLesson.examples.length} ví dụ)
                    </h2>
                    <span className="text-xs text-slate-400">
                      Tự nháp trước rồi bấm xem lời giải
                    </span>
                  </div>

                  <div className="space-y-4">
                    {activeLesson.examples.map((ex) => {
                      const open = !!openExampleIds[ex.id];
                      return (
                        <div
                          key={ex.id}
                          className="rounded-2xl border border-white/10 bg-slate-950/65 p-5"
                        >
                          <h3 className="font-display text-base font-bold text-cyan-200">
                            {ex.title}
                          </h3>
                          <div className="mt-2">
                            <MarkdownRenderer markdown={ex.problemMd} />
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleExample(ex.id)}
                            className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-violet-400/35 bg-violet-500/15 px-3.5 py-1.5 text-xs font-bold text-violet-200 hover:bg-violet-500/25"
                          >
                            {open ? (
                              <>
                                <ChevronUp className="h-4 w-4" />
                                Ẩn lời giải chi tiết
                              </>
                            ) : (
                              <>
                                <ChevronDown className="h-4 w-4" />
                                Xem lời giải từng bước
                              </>
                            )}
                          </button>

                          {open && (
                            <div className="mt-3 rounded-2xl border border-emerald-400/25 bg-emerald-950/20 p-4">
                              <div className="mb-1 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                                Hướng dẫn giải:
                              </div>
                              <MarkdownRenderer markdown={ex.solutionMd} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex justify-end border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('practice');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110"
                    >
                      Chuyển sang Luyện tập ({activeLesson.exercises.length} câu: {easyQs.length} Dễ · {mediumQs.length} TB · {hardQs.length} Khó)
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </section>
              )}
            </>
          )}

          {/* TAB 2: DEDICATED 10-QUESTION PRACTICE (4 Dễ · 4 Trung bình · 2 Khó) */}
          {activeTab === 'practice' && (
            <section className="arcane-panel arcane-glow rounded-3xl p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-amber-300" />
                    <h2 className="font-display text-xl font-extrabold text-white">
                      Luyện tập theo Bài ({activeLesson.exercises.length} câu hỏi phân hóa)
                    </h2>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Cấu trúc chuẩn: <strong className="text-emerald-300">{easyQs.length} câu Dễ</strong> ·{' '}
                    <strong className="text-amber-300">{mediumQs.length} câu Trung bình</strong> ·{' '}
                    <strong className="text-rose-300">{hardQs.length} câu Khó</strong>. Đạt từ{' '}
                    {passThreshold}/{activeLesson.exercises.length} câu đúng để hoàn thành bài giảng (+{activeLesson.rewardXp} KN, +{activeLesson.rewardGold} điểm tích lũy).
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {!activeLesson.isCustom && (
                    <button
                      type="button"
                      onClick={handleGenerateFreshLessonSet}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 py-2 text-xs font-extrabold text-white shadow transition hover:brightness-110"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {extraPracticeSet ? 'Sinh bộ 10 câu mới khác' : 'Sinh thêm 10 câu mới (đúng bài này)'}
                    </button>
                  )}
                  {extraPracticeSet && (
                    <button
                      type="button"
                      onClick={() => {
                        setExtraPracticeSet(null);
                        setPracticeSetCode('');
                        setPickedAnswers({});
                        setCheckedExercises(false);
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-200 hover:bg-amber-500/20"
                    >
                      Về 10 câu chuẩn ({practiceSetCode})
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleResetExercises}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                  <Link
                    href={`/generator?grade=${activeLesson.grade}&lesson=${activeLesson.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-400/20"
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                    Phòng Tự sinh Đề
                  </Link>
                </div>
              </div>

              {/* Difficulty Filter Pills + Progress */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { key: 'ALL', label: `Tất cả (${activeExercises.length})` },
                      { key: 1, label: `Dễ (${easyQs.length})` },
                      { key: 2, label: `Trung bình (${mediumQs.length})` },
                      { key: 3, label: `Khó (${hardQs.length})` },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={String(tab.key)}
                      type="button"
                      onClick={() => setDifficultyFilter(tab.key)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                        difficultyFilter === tab.key
                          ? 'bg-cyan-400 text-slate-950'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <div className="text-xs font-semibold text-slate-300">
                  Đã chọn:{' '}
                  <span className="font-mono-num font-bold text-cyan-300">
                    {answeredCount}/{activeExercises.length}
                  </span>{' '}
                  câu
                </div>
              </div>

              {/* Score Summary Breakdown when graded */}
              {checkedExercises && (
                <div className="mt-4 grid gap-3 rounded-2xl border border-violet-400/30 bg-violet-950/25 p-4 sm:grid-cols-4">
                  <div className="rounded-xl bg-slate-950/60 p-3 text-center">
                    <div className="text-[11px] text-slate-400">Tổng điểm</div>
                    <div
                      className={`mt-0.5 font-mono-num text-lg font-extrabold ${
                        correctCount >= passThreshold ? 'text-emerald-300' : 'text-amber-300'
                      }`}
                    >
                      {correctCount}/{activeExercises.length}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-950/60 p-3 text-center">
                    <div className="text-[11px] text-emerald-300">Mức Dễ</div>
                    <div className="mt-0.5 font-mono-num text-lg font-extrabold text-white">
                      {easyCorrect}/{easyQs.length}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-950/60 p-3 text-center">
                    <div className="text-[11px] text-amber-300">Mức Trung bình</div>
                    <div className="mt-0.5 font-mono-num text-lg font-extrabold text-white">
                      {mediumCorrect}/{mediumQs.length}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-950/60 p-3 text-center">
                    <div className="text-[11px] text-rose-300">Mức Khó</div>
                    <div className="mt-0.5 font-mono-num text-lg font-extrabold text-white">
                      {hardCorrect}/{hardQs.length}
                    </div>
                  </div>
                </div>
              )}

              {/* Question Cards */}
              <div className="mt-5 space-y-5">
                {visibleExercises.map((q) => {
                  const globalIdx = activeLesson.exercises.findIndex((item) => item.id === q.id);
                  const selected = pickedAnswers[q.id];
                  const isRight = selected === q.correctOptionId;
                  const diffMeta = getDifficultyMeta(q.difficulty);
                  const hintOpen = !!openHintIds[q.id];

                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-white/10 bg-slate-950/65 p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-violet-300">
                            Câu {globalIdx + 1} / {activeLesson.exercises.length}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${diffMeta.badgeClass}`}
                          >
                            {diffMeta.label}
                          </span>
                        </div>
                        {q.hint && (
                          <button
                            type="button"
                            onClick={() => toggleHint(q.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-amber-200 hover:bg-white/10"
                          >
                            <Lightbulb className="h-3.5 w-3.5" />
                            {hintOpen ? 'Ẩn gợi ý' : 'Xem gợi ý'}
                          </button>
                        )}
                      </div>

                      <p className="mt-2.5 text-sm font-medium leading-relaxed text-white">
                        {q.prompt}
                      </p>

                      {q.formula && (
                        <div className="mt-2.5 rounded-xl border border-white/10 bg-[#080c19] px-4 py-2.5 text-center text-cyan-200">
                          <MathText formula={q.formula} displayMode />
                        </div>
                      )}

                      {hintOpen && q.hint && (
                        <div className="mt-2.5 rounded-xl border border-amber-400/25 bg-amber-950/20 px-3.5 py-2 text-xs text-amber-100">
                          <strong>Gợi ý tư duy: </strong>
                          {q.hint}
                        </div>
                      )}

                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {q.options.map((opt) => {
                          const picked = selected === opt.id;
                          const showCorrectHighlight =
                            checkedExercises && opt.id === q.correctOptionId;
                          const showWrongHighlight = checkedExercises && picked && !isRight;

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {
                                setPickedAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                                setCheckedExercises(false);
                              }}
                              className={`flex items-center gap-3 rounded-xl border p-3 text-left text-sm transition ${
                                showCorrectHighlight
                                  ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100'
                                  : showWrongHighlight
                                    ? 'border-rose-400 bg-rose-500/15 text-rose-100'
                                    : picked
                                      ? 'border-cyan-400 bg-cyan-500/15 text-white'
                                      : 'border-white/10 bg-slate-900/70 text-slate-200 hover:border-white/25'
                              }`}
                            >
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10 text-xs font-bold">
                                {opt.label}
                              </span>
                              {opt.formula ? (
                                <MathText formula={opt.formula} />
                              ) : (
                                <span>{opt.text}</span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {checkedExercises && (
                        <div
                          className={`mt-3 flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
                            isRight
                              ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100'
                              : 'border-rose-400/30 bg-rose-500/10 text-rose-100'
                          }`}
                        >
                          {isRight ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          ) : (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                          )}
                          <div>
                            <strong>{isRight ? 'Chính xác!' : 'Chưa chính xác.'} </strong>
                            {q.explanation}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={handleGradeExercises}
                  disabled={answeredCount < activeExercises.length}
                  className="rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Chấm điểm Bài tập ({answeredCount}/{activeExercises.length} câu đã chọn)
                </button>

                {checkedExercises && (
                  <div className="text-sm font-bold text-white">
                    Kết quả:{' '}
                    <span
                      className={
                        correctCount >= passThreshold ? 'text-emerald-300' : 'text-amber-300'
                      }
                    >
                      {correctCount}/{activeExercises.length} câu đúng
                    </span>
                    {correctCount >= passThreshold
                      ? ' — Đạt chuẩn hoàn thành bài giảng!'
                      : ` — Cần tối thiểu ${passThreshold} câu đúng để hoàn thành.`}
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
