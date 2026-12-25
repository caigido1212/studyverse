'use client';

import { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  RefreshCw,
  Save,
  Sparkles,
  Upload,
  Wand2,
  XCircle,
} from 'lucide-react';
import { MathText } from '@/components/MathText';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { ThptFullExamView } from '@/features/generator/ThptFullExamView';
import { DemoBattleQuestion } from '@/lib/sampleWorld';
import { STUDY_LESSONS } from '@/lib/markdownLessons';
import {
  ExamTemplatePreset,
  MathBranch,
  SAMPLE_CUSTOM_MARKDOWN,
  buildCustomLessonDoc,
  generateExamFromLessons,
  generateStructuredExam,
  getBranchLabel,
  getLessonBranch,
  parseCustomMarkdownToStudyPack,
} from '@/lib/markdownQuizGenerator';
import { useGameStore } from '@/stores/gameStore';

export interface RepoMarkdownDoc {
  grade: 10 | 11 | 12;
  fileName: string;
  label: string;
  content: string;
}

interface MarkdownExamGeneratorViewProps {
  repoMarkdownDocs?: RepoMarkdownDoc[];
}

export function MarkdownExamGeneratorView({
  repoMarkdownDocs = [],
}: MarkdownExamGeneratorViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { character, userRole, grantRewards, saveCustomLesson } = useGameStore();
  const isAdmin = userRole === 'ADMIN';

  const rawGrade = Number(searchParams.get('grade'));
  const defaultGrade: 10 | 11 | 12 =
    rawGrade === 10 || rawGrade === 11 || rawGrade === 12
      ? rawGrade
      : character.gradeLevel;
  const paramLesson = searchParams.get('lesson');

  const [mode, setMode] = useState<'library' | 'thpt_exam' | 'custom_md'>('library');
  const effectiveMode = !isAdmin && mode === 'custom_md' ? 'library' : mode;
  const [grade, setGrade] = useState<10 | 11 | 12>(defaultGrade);
  const [selectedLessonIds, setSelectedLessonIds] = useState<string[]>(
    paramLesson ? [paramLesson] : [],
  );
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [templatePreset, setTemplatePreset] = useState<ExamTemplatePreset>('STANDARD');
  const [includeProcedural, setIncludeProcedural] = useState<boolean>(true);
  const [seenSignatures, setSeenSignatures] = useState<string[]>([]);
  const [examCode, setExamCode] = useState<string>('');
  const [examMetaSummary, setExamMetaSummary] = useState<string>('');

  // Custom Markdown Editor state
  const [rawMarkdown, setRawMarkdown] = useState<string>(SAMPLE_CUSTOM_MARKDOWN);
  const [previewMd, setPreviewMd] = useState<boolean>(false);

  // Generated Exam Runner state
  const [generatedQuestions, setGeneratedQuestions] = useState<DemoBattleQuestion[]>([]);
  const [examTitle, setExamTitle] = useState<string>('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const lessonsInGrade = useMemo(
    () => STUDY_LESSONS.filter((l) => l.grade === grade),
    [grade],
  );

  const toggleLessonSelection = (id: string) => {
    setSelectedLessonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectByBranch = (branch: MathBranch | 'ALL' | 'HK1' | 'HK2' | 'CLEAR') => {
    if (branch === 'CLEAR' || branch === 'ALL') {
      setSelectedLessonIds([]);
      return;
    }
    if (branch === 'HK1') {
      setSelectedLessonIds(
        lessonsInGrade
          .filter((l) => (l.semester ?? (l.lessonNumber <= 5 ? 1 : 2)) === 1)
          .map((l) => l.id),
      );
      return;
    }
    if (branch === 'HK2') {
      setSelectedLessonIds(
        lessonsInGrade
          .filter((l) => (l.semester ?? (l.lessonNumber <= 5 ? 1 : 2)) === 2)
          .map((l) => l.id),
      );
      return;
    }
    setSelectedLessonIds(
      lessonsInGrade.filter((l) => getLessonBranch(l.id) === branch).map((l) => l.id),
    );
  };

  const handleGenerateFromLibrary = () => {
    const result = generateStructuredExam({
      grade,
      lessonIds: selectedLessonIds,
      questionCount,
      includeProcedural,
      templatePreset,
      excludeSignatures: new Set(seenSignatures),
    });

    const presetLabel =
      templatePreset === 'STANDARD'
        ? 'Chuẩn phân hóa 4D·4TB·2K'
        : templatePreset === 'FOUNDATION'
          ? 'Ôn nền tảng (Dễ–TB)'
          : templatePreset === 'ADVANCED'
            ? 'Nâng cao (TB–Khó)'
            : 'Trộn đa dạng';

    const scopeLabel =
      selectedLessonIds.length === 0
        ? `Toàn bộ Toán ${grade}`
        : selectedLessonIds.length === 1
          ? (lessonsInGrade.find((l) => l.id === selectedLessonIds[0])?.title ?? `1 chuyên đề Toán ${grade}`)
          : `${selectedLessonIds.length} chuyên đề đã chọn`;

    setGeneratedQuestions(result.questions);
    setExamCode(result.examCode);
    setExamTitle(`Đề Tự sinh • Toán ${grade} — ${scopeLabel}`);
    setExamMetaSummary(
      `Mã đề ${result.examCode} • Mẫu: ${presetLabel} • ${result.proceduralCount} câu số liệu mới + ${result.staticCount} câu nền (0 câu trùng, 100% đúng chuyên đề)`,
    );
    setSeenSignatures((prev) => [...prev, ...result.signatures].slice(-80));
    setAnswers({});
    setSubmitted(false);
  };

  const handleUploadMdFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRawMarkdown(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleGenerateFromCustomMd = () => {
    const parsed = parseCustomMarkdownToStudyPack(rawMarkdown);
    const qs =
      parsed.questions.length > 0
        ? parsed.questions
        : generateExamFromLessons({
            grade,
            lessonIds: [],
            questionCount: 5,
            includeProcedural: true,
          });
    setGeneratedQuestions(qs);
    setExamTitle(`Đề Luyện tập Bổ sung: ${parsed.title} (${qs.length} câu)`);
    setAnswers({});
    setSubmitted(false);
  };

  const handleSaveAsLesson = () => {
    const parsed = parseCustomMarkdownToStudyPack(rawMarkdown);
    const newDoc = buildCustomLessonDoc(parsed, grade);
    saveCustomLesson(newDoc);
    router.push(`/learn?grade=${grade}&lesson=${newDoc.id}`);
  };

  const correctCount = generatedQuestions.filter(
    (q) => answers[q.id] === q.correctOptionId,
  ).length;

  const handleSubmitExam = () => {
    if (submitted || generatedQuestions.length === 0) return;
    setSubmitted(true);
    const earnedXp = correctCount * 15;
    const earnedGold = correctCount * 8;
    if (earnedXp > 0) {
      grantRewards(earnedXp, earnedGold, `Hoàn thành đề tự sinh (${correctCount}/${generatedQuestions.length} câu đúng)`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <section className="arcane-panel arcane-glow rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-200">
              <Wand2 className="h-3.5 w-3.5" />
              Hệ thống Tự sinh Đề luyện tập THPT
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Tự sinh Đề luyện tập Toán học
            </h1>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Chọn khối lớp, chuyên đề và số lượng câu hỏi — hệ thống tự động tạo đề luyện tập mới với công thức chuẩn, đáp án và lời giải chi tiết từng bước.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-slate-950/70 p-1.5">
            <button
              type="button"
              onClick={() => setMode('library')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                effectiveMode === 'library'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Sinh đề Chuyên đề (10–12)
            </button>
            <button
              type="button"
              onClick={() => setMode('thpt_exam')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                effectiveMode === 'thpt_exam'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Award className="h-4 w-4" />
              Đề thi Chuẩn TN THPT (3 Phần)
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setMode('custom_md')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                  effectiveMode === 'custom_md'
                    ? 'bg-rose-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <FileText className="h-4 w-4" />
                Quản trị Học liệu (.md)
              </button>
            )}
          </div>
        </div>
      </section>

      {effectiveMode === 'thpt_exam' ? (
        <ThptFullExamView />
      ) : effectiveMode === 'library' ? (
        <section className="arcane-panel rounded-3xl p-6">
          <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="font-display text-base font-bold text-white">
                1. Chọn Khối lớp & Chuyên đề Ôn tập
              </h2>
              <div className="mt-3 flex gap-2">
                {([10, 11, 12] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setGrade(g);
                      setSelectedLessonIds([]);
                      setSeenSignatures([]);
                    }}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                      grade === g
                        ? 'bg-cyan-400 text-slate-950'
                        : 'border border-white/10 bg-slate-950/60 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    Toán Lớp {g}
                  </button>
                ))}
              </div>

              {/* Quick Filter by Branch (Hình học / Đại số / Xác suất) & Semester */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => selectByBranch('GEOMETRY')}
                  className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-200 transition hover:bg-emerald-500/20"
                >
                  Chỉ Hình học
                </button>
                <button
                  type="button"
                  onClick={() => selectByBranch('ALGEBRA')}
                  className="rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-bold text-cyan-200 transition hover:bg-cyan-500/20"
                >
                  Chỉ Đại số / Giải tích
                </button>
                <button
                  type="button"
                  onClick={() => selectByBranch('PROB_STATS')}
                  className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold text-amber-200 transition hover:bg-amber-500/20"
                >
                  Chỉ Xác suất – TK
                </button>
                <button
                  type="button"
                  onClick={() => selectByBranch('HK1')}
                  className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:bg-white/10"
                >
                  Học kỳ I
                </button>
                <button
                  type="button"
                  onClick={() => selectByBranch('HK2')}
                  className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:bg-white/10"
                >
                  Học kỳ II
                </button>
                {selectedLessonIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => selectByBranch('CLEAR')}
                    className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-200 transition hover:bg-rose-500/20"
                  >
                    Bỏ chọn ({selectedLessonIds.length})
                  </button>
                )}
              </div>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {lessonsInGrade.map((lesson) => {
                  const checked = selectedLessonIds.includes(lesson.id);
                  const branch = getLessonBranch(lesson.id);
                  const branchBadgeClass =
                    branch === 'GEOMETRY'
                      ? 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30'
                      : branch === 'PROB_STATS'
                        ? 'bg-amber-500/15 text-amber-200 border-amber-400/30'
                        : 'bg-cyan-500/15 text-cyan-200 border-cyan-400/30';
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => toggleLessonSelection(lesson.id)}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        checked
                          ? 'border-cyan-400 bg-cyan-500/15 text-white'
                          : 'border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-cyan-300">
                          Bài {lesson.lessonNumber} • HK{lesson.semester ?? (lesson.lessonNumber <= 5 ? 1 : 2)}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[9px] font-bold ${branchBadgeClass}`}
                        >
                          {getBranchLabel(branch)}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-bold text-white">{lesson.title}</div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                *(Chỉ sinh câu hỏi đúng 100% chuyên đề đã chọn — chọn Hình học sẽ chỉ ra câu Hình học, không bao giờ lẫn Đại số.)*
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/65 p-5">
              <div className="space-y-4">
                <h2 className="font-display text-base font-bold text-white">
                  2. Cấu hình Mẫu đề luyện tập
                </h2>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Mẫu đề thi
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'STANDARD', label: 'Chuẩn phân hóa', sub: '40% Dễ · 40% TB · 20% Khó' },
                        { id: 'FOUNDATION', label: 'Ôn nền tảng', sub: 'Tập trung mức Dễ & TB' },
                        { id: 'ADVANCED', label: 'Vận dụng cao', sub: 'Tập trung mức TB & Khó' },
                        { id: 'MIXED', label: 'Ngẫu nhiên đa dạng', sub: 'Trộn đều tất cả dạng bài' },
                      ] as const
                    ).map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setTemplatePreset(preset.id)}
                        className={`rounded-xl border p-2.5 text-left transition ${
                          templatePreset === preset.id
                            ? 'border-cyan-400 bg-cyan-500/15 text-white'
                            : 'border-white/10 bg-slate-900 text-slate-300 hover:border-white/20'
                        }`}
                      >
                        <div className="text-xs font-bold">{preset.label}</div>
                        <div className="mt-0.5 text-[10px] text-slate-400">{preset.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Số lượng câu hỏi
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[5, 10, 15, 20].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setQuestionCount(count)}
                        className={`rounded-xl border py-2 text-xs font-bold transition ${
                          questionCount === count
                            ? 'border-violet-400 bg-violet-600/30 text-white'
                            : 'border-white/10 bg-slate-900 text-slate-300'
                        }`}
                      >
                        {count} câu
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-slate-200">
                  <input
                    type="checkbox"
                    checked={includeProcedural}
                    onChange={(e) => setIncludeProcedural(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-cyan-400"
                  />
                  <span>
                    <strong className="text-cyan-200">Tự sinh số liệu mới theo từng bài:</strong>{' '}
                    Hơn 90 khuôn mẫu tham số hóa riêng cho 30 bài Toán 10–12, tự động chống trùng lặp trong cùng đề và giữa các lần bấm sinh đề.
                  </span>
                </label>
              </div>

              <button
                type="button"
                onClick={handleGenerateFromLibrary}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110"
              >
                <RefreshCw className="h-4 w-4" />
                Sinh đề luyện tập Toán {grade} ngay
              </button>
            </div>
          </div>
        </section>
      ) : (
        /* TAB 2: CUSTOM MARKDOWN IMPORTER -> LESSON + AUTO QUIZ */
        <section className="arcane-panel rounded-3xl p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Dán hoặc Tải lên Tài liệu Markdown (.md)
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Hỗ trợ tiêu đề <code># / ##</code>, công thức <code>$...$</code>,{' '}
                <code>$$...$$</code>, định nghĩa <code>- **Khái niệm**: Mô tả</code> và câu hỏi{' '}
                <code>Q: / A. / B. / C. / D. / Answer:</code>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-white/10">
                <Upload className="h-3.5 w-3.5" />
                Tải file .md
                <input
                  type="file"
                  accept=".md,.txt"
                  onChange={handleUploadMdFile}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={() => setPreviewMd((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-400/20"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {previewMd ? 'Quay lại soạn Markdown' : 'Xem trước Bài giảng KaTeX'}
              </button>
            </div>
          </div>

          {repoMarkdownDocs.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2 rounded-2xl border border-violet-400/25 bg-violet-500/10 p-3">
              <span className="text-xs font-bold text-violet-200">
                Nạp nhanh từ thư mục <code>tai_lieu_markdown/</code>:
              </span>
              {repoMarkdownDocs.map((doc) => (
                <button
                  key={doc.fileName}
                  type="button"
                  onClick={() => {
                    setRawMarkdown(doc.content);
                    setGrade(doc.grade);
                  }}
                  className="rounded-xl border border-cyan-400/35 bg-slate-950/75 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/20"
                >
                  {doc.label}
                </button>
              ))}
            </div>
          )}

          {previewMd ? (
            <div className="rounded-2xl border border-white/10 bg-slate-950/75 p-5">
              <MarkdownRenderer markdown={rawMarkdown} />
            </div>
          ) : (
            <textarea
              rows={12}
              value={rawMarkdown}
              onChange={(e) => setRawMarkdown(e.target.value)}
              className="w-full rounded-2xl border border-white/15 bg-slate-950/85 p-4 font-mono text-xs leading-relaxed text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span>Gắn vào khối:</span>
              <select
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value) as 10 | 11 | 12)}
                className="rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-xs text-white"
              >
                <option value={10}>Toán Lớp 10</option>
                <option value={11}>Toán Lớp 11</option>
                <option value={12}>Toán Lớp 12</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleSaveAsLesson}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-extrabold text-emerald-200 hover:bg-emerald-500/25"
              >
                <Save className="h-4 w-4" />
                Lưu thành Bài giảng Tự học
              </button>
              <button
                type="button"
                onClick={handleGenerateFromCustomMd}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-xs font-extrabold text-white shadow hover:brightness-110"
              >
                <Wand2 className="h-4 w-4" />
                Tự sinh Đề từ tài liệu này
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Generated Exam Interactive Runner */}
      {effectiveMode !== 'thpt_exam' && generatedQuestions.length > 0 && (
        <section className="arcane-panel arcane-glow rounded-3xl p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl font-extrabold text-white">{examTitle}</h2>
                {examCode && (
                  <span className="rounded-lg bg-cyan-400/15 px-2.5 py-0.5 text-xs font-extrabold text-cyan-200 ring-1 ring-cyan-400/35">
                    {examCode}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {examMetaSummary ||
                  'Mỗi câu đúng thưởng +15 điểm KN và +8 điểm tích lũy sau khi nộp bài.'}
              </p>
            </div>
            <button
              type="button"
              onClick={
                effectiveMode === 'library' ? handleGenerateFromLibrary : handleGenerateFromCustomMd
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Tạo bộ đề mới khác
            </button>
          </div>

          <div className="mt-5 space-y-5">
            {generatedQuestions.map((q, idx) => {
              const selected = answers[q.id];
              const isRight = selected === q.correctOptionId;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-white/10 bg-slate-950/65 p-5"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-bold text-cyan-300">
                      Câu {idx + 1} / {generatedQuestions.length}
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
                      const showRight = submitted && opt.id === q.correctOptionId;
                      const showWrong = submitted && picked && !isRight;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                          }
                          className={`flex items-center gap-3 rounded-xl border p-3 text-left text-sm transition ${
                            showRight
                              ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100'
                              : showWrong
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

                  {submitted && (
                    <div
                      className={`mt-3 flex items-start gap-2 rounded-xl border p-3 text-xs ${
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
            {!submitted ? (
              <button
                type="button"
                onClick={handleSubmitExam}
                disabled={Object.keys(answers).length < generatedQuestions.length}
                className="rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Nộp bài & Chấm điểm ({Object.keys(answers).length}/{generatedQuestions.length} câu đã làm)
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <div className="text-base font-extrabold text-white">
                  Điểm số:{' '}
                  <span className="text-cyan-300">
                    {((correctCount / generatedQuestions.length) * 10).toFixed(1)} / 10
                  </span>{' '}
                  ({correctCount}/{generatedQuestions.length} câu đúng)
                </div>
                <button
                  type="button"
                  onClick={
                    effectiveMode === 'library' ? handleGenerateFromLibrary : handleGenerateFromCustomMd
                  }
                  className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-violet-500"
                >
                  Sinh đề mới luyện tiếp →
                </button>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
