'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  BookOpen,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Sparkles,
  Target,
  Trash2,
  Wand2,
  XCircle,
} from 'lucide-react';
import { MathText } from '@/components/MathText';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { STUDY_LESSONS, StudyLessonDoc } from '@/lib/markdownLessons';
import { GradeSyllabusDoc } from '@/lib/loadSyllabusServer';
import { useGameStore } from '@/stores/gameStore';

interface LessonCodexViewProps {
  syllabusDocs?: GradeSyllabusDoc[];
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
  const activeSyllabus = syllabusDocs.find((s) => s.grade === selectedGrade);

  // Collapsible worked examples
  const [openExampleIds, setOpenExampleIds] = useState<Record<string, boolean>>({});
  // Exercise answers per question id
  const [pickedAnswers, setPickedAnswers] = useState<Record<string, string>>({});
  const [checkedExercises, setCheckedExercises] = useState(false);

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
  }, [activeLesson.id]);

  const toggleExample = (id: string) => {
    setOpenExampleIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const correctCount = activeLesson.exercises.filter(
    (q) => pickedAnswers[q.id] === q.correctOptionId,
  ).length;
  const passThreshold = Math.max(1, Math.ceil(activeLesson.exercises.length * 0.75));

  const handleGradeChange = (grade: 10 | 11 | 12) => {
    setSelectedGrade(grade);
    setViewingSyllabus(false);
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

  return (
    <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
      {/* Left Curriculum Sidebar (Multi-Lesson Self-Study Navigation) */}
      <aside className="arcane-panel h-fit rounded-3xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
            Kho Bài giảng Tự học
          </span>
          <Link
            href="/generator"
            className="inline-flex items-center gap-1 rounded-lg bg-violet-600/25 px-2 py-1 text-[10px] font-bold text-violet-200 ring-1 ring-violet-400/35 hover:bg-violet-600/40"
          >
            <Wand2 className="h-3 w-3" />
            Tạo đề ôn
          </Link>
        </div>

        {/* Grade Switcher */}
        <div className="mb-4 grid grid-cols-3 gap-1.5">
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

        {/* Full HK1 & HK2 Syllabus Entry loaded from tai_lieu_markdown */}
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
                Đề cương Hệ thống Kiến thức Toán {selectedGrade}
              </div>
            </div>
          </button>
        )}

        {/* Lesson List */}
        <div className="space-y-2">
          {lessonsInGrade.map((lesson) => {
            const selected = !viewingSyllabus && lesson.id === activeLesson.id;
            const done = completedLessonIds.includes(lesson.id);
            return (
              <div
                key={lesson.id}
                className={`group flex items-start justify-between gap-2 rounded-2xl border p-3 transition ${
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
                      <span>Bài {lesson.lessonNumber}</span>
                    )}
                    <span>• {lesson.examples.length} VD • {lesson.exercises.length} BT</span>
                  </div>
                  <div className="mt-1 text-xs font-bold leading-snug text-white">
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
          })}
        </div>

        <Link
          href={`/generator?grade=${selectedGrade}&lesson=${activeLesson.id}`}
          className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-2.5 text-xs font-extrabold text-white transition hover:brightness-110"
        >
          <FileText className="h-3.5 w-3.5" />
          Tự sinh Đề luyện tập Toán {selectedGrade}
        </Link>
      </aside>

      {/* Right Main Self-Study Article */}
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
        {/* Lesson Header + Objectives + Long Markdown Body */}
        <article className="arcane-panel rounded-3xl p-6 md:p-8">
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
                {activeLesson.title}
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
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-400/20"
            >
              <Bot className="h-4 w-4" />
              Hỏi Trợ lý AI
            </button>
          </div>

          {/* Learning Objectives */}
          <div className="mt-5 rounded-2xl border border-cyan-400/25 bg-cyan-950/20 p-4">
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

        {/* Worked Examples with Step-by-step Collapsible Solutions */}
        {activeLesson.examples.length > 0 && (
          <section className="arcane-panel rounded-3xl p-6 md:p-8">
            <div className="mb-4 flex items-center justify-between gap-2">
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
                    <h3 className="font-display text-base font-bold text-cyan-200">{ex.title}</h3>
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
          </section>
        )}

        {/* Self-Practice Exercises (4 Interactive Questions per Lesson) */}
        <section className="arcane-panel arcane-glow rounded-3xl p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-300" />
                <h2 className="font-display text-xl font-extrabold text-white">
                  Bài tập Tự luyện ({activeLesson.exercises.length} câu hỏi)
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Đạt từ {passThreshold}/{activeLesson.exercises.length} câu đúng để hoàn thành bài giảng và nhận +{activeLesson.rewardXp} điểm KN, +{activeLesson.rewardGold} điểm tích lũy.
              </p>
            </div>
            <Link
              href={`/generator?grade=${activeLesson.grade}&lesson=${activeLesson.id}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-400/20"
            >
              <Wand2 className="h-3.5 w-3.5" />
              Tạo thêm đề luyện tập mới
            </Link>
          </div>

          <div className="mt-5 space-y-5">
            {activeLesson.exercises.map((q, qIdx) => {
              const selected = pickedAnswers[q.id];
              const isRight = selected === q.correctOptionId;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-white/10 bg-slate-950/65 p-5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-bold text-violet-300">
                      Câu {qIdx + 1} / {activeLesson.exercises.length}
                    </span>
                    <span>Mức độ {q.difficulty}/4</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-white">{q.prompt}</p>
                  {q.formula && (
                    <div className="mt-2.5 rounded-xl border border-white/10 bg-[#080c19] px-4 py-2.5 text-center text-cyan-200">
                      <MathText formula={q.formula} displayMode />
                    </div>
                  )}

                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {q.options.map((opt) => {
                      const picked = selected === opt.id;
                      const showCorrectHighlight = checkedExercises && opt.id === q.correctOptionId;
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
                          {opt.formula ? <MathText formula={opt.formula} /> : <span>{opt.text}</span>}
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
              disabled={Object.keys(pickedAnswers).length < activeLesson.exercises.length}
              className="rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Chấm điểm Bài tập ({Object.keys(pickedAnswers).length}/{activeLesson.exercises.length} câu đã chọn)
            </button>

            {checkedExercises && (
              <div className="text-sm font-bold text-white">
                Kết quả:{' '}
                <span className={correctCount >= passThreshold ? 'text-emerald-300' : 'text-amber-300'}>
                  {correctCount}/{activeLesson.exercises.length} câu đúng
                </span>
                {correctCount >= passThreshold
                  ? ' — Đạt chuẩn hoàn thành bài giảng!'
                  : ` — Cần tối thiểu ${passThreshold} câu đúng để hoàn thành.`}
              </div>
            )}
          </div>
        </section>
      </div>
      )}
    </div>
  );
}
