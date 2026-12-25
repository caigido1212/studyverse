'use client';

import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { MathText } from '@/components/MathText';
import {
  ThptFullExam,
  generateThptFullExam,
  parseVietnameseNumber,
  scoreTrueFalseQuestion,
} from '@/lib/markdownQuizGenerator';
import { useGameStore } from '@/stores/gameStore';

export function ThptFullExamView() {
  const { grantRewards } = useGameStore();
  const [exam, setExam] = useState<ThptFullExam>(() => generateThptFullExam());

  // Part I answers: questionId -> optionId
  const [p1Answers, setP1Answers] = useState<Record<string, string>>({});
  // Part II answers: `${questionId}_${stmtId}` -> boolean
  const [p2Answers, setP2Answers] = useState<Record<string, boolean>>({});
  // Part III answers: questionId -> raw string input
  const [p3Answers, setP3Answers] = useState<Record<string, string>>({});
  // Optional hint toggles for Part III
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleRegenerate = () => {
    setExam(generateThptFullExam());
    setP1Answers({});
    setP2Answers({});
    setP3Answers({});
    setOpenHints({});
    setSubmitted(false);
  };

  // Compute official MOET 10-point score
  const p1Correct = exam.part1.filter((q) => p1Answers[q.id] === q.correctOptionId).length;
  const p1Score = p1Correct * 0.25;

  const p2Breakdown = exam.part2.map((q) => {
    const rightStmts = q.statements.filter(
      (st) => p2Answers[`${q.id}_${st.id}`] === st.isTrue,
    ).length;
    return { id: q.id, rightStmts, pts: scoreTrueFalseQuestion(rightStmts) };
  });
  const p2Score = p2Breakdown.reduce((acc, item) => acc + item.pts, 0);

  const p3Correct = exam.part3.filter((q) => {
    const parsed = parseVietnameseNumber(p3Answers[q.id] ?? '');
    if (parsed === null) return false;
    return Math.abs(parsed - q.answer) <= (q.tolerance ?? 0.05);
  }).length;
  const p3Score = p3Correct * 0.5;

  const totalScore = Number((p1Score + p2Score + p3Score).toFixed(2));

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    const earnedXp = Math.round(totalScore * 25);
    const earnedGold = Math.round(totalScore * 12);
    if (earnedXp > 0) {
      grantRewards(
        earnedXp,
        earnedGold,
        `Hoàn thành Đề thi thử TN THPT (${exam.examCode}) đạt ${totalScore.toFixed(2)}/10 điểm`,
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Exam Header & Controls */}
      <section className="arcane-panel arcane-glow rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-extrabold text-emerald-200">
                <Award className="h-3.5 w-3.5" />
                Cấu trúc chuẩn Bộ GDĐT 2025–2026
              </span>
              <span className="rounded-lg bg-cyan-400/15 px-2.5 py-1 text-xs font-extrabold text-cyan-200 ring-1 ring-cyan-400/35">
                Mã đề: {exam.examCode}
              </span>
            </div>
            <h2 className="mt-2 font-display text-xl font-extrabold text-white sm:text-2xl">
              Đề thi thử Tốt nghiệp THPT Toán — 3 Phần (Thang điểm 10)
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Phần I: 12 câu Trắc nghiệm (3,0đ) • Phần II: 4 câu Đúng/Sai 4 ý (4,0đ) • Phần III: 6
              câu Trả lời ngắn thực tế (3,0đ). Số liệu tự sinh mới mỗi lần bấm.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRegenerate}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-xs font-extrabold text-white shadow-lg transition hover:brightness-110"
          >
            <RefreshCw className="h-4 w-4" />
            Sinh Đề thi thử mới (Mã đề khác)
          </button>
        </div>

        {submitted && (
          <div className="mt-5 grid gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-950/25 p-4 sm:grid-cols-4">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Tổng điểm (Thang 10)
              </div>
              <div className="mt-1 font-display text-2xl font-extrabold text-emerald-300">
                {totalScore.toFixed(2)} / 10
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-400">Phần I (12 câu TN)</div>
              <div className="mt-1 text-base font-extrabold text-white">
                {p1Score.toFixed(2)} / 3.00{' '}
                <span className="text-xs font-normal text-slate-400">({p1Correct}/12)</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-400">Phần II (4 câu Đ/S)</div>
              <div className="mt-1 text-base font-extrabold text-white">
                {p2Score.toFixed(2)} / 4.00
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-slate-400">Phần III (6 câu TLN)</div>
              <div className="mt-1 text-base font-extrabold text-white">
                {p3Score.toFixed(2)} / 3.00{' '}
                <span className="text-xs font-normal text-slate-400">({p3Correct}/6)</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ==================== PHẦN I: 12 CÂU TRẮC NGHIỆM 4 LỰA CHỌN ==================== */}
      <section className="arcane-panel rounded-3xl p-6">
        <div className="mb-4 border-b border-white/10 pb-3">
          <h3 className="font-display text-lg font-extrabold text-cyan-300">
            PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (12 câu — 0,25 điểm/câu)
          </h3>
          <p className="text-xs text-slate-400">Mỗi câu hỏi chọn một phương án đúng duy nhất.</p>
        </div>

        <div className="space-y-4">
          {exam.part1.map((q, idx) => {
            const selected = p1Answers[q.id];
            const isRight = selected === q.correctOptionId;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-white/10 bg-slate-950/65 p-4 sm:p-5"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-bold text-cyan-300">Câu {idx + 1}</span>
                  <span>0,25 điểm</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-white">{q.prompt}</p>
                {q.formula && (
                  <div className="mt-2 rounded-xl border border-white/10 bg-[#080c19] px-4 py-2 text-center text-cyan-200">
                    <MathText formula={q.formula} displayMode />
                  </div>
                )}

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const picked = selected === opt.id;
                    const showRight = submitted && opt.id === q.correctOptionId;
                    const showWrong = submitted && picked && !isRight;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={submitted}
                        onClick={() => setP1Answers((prev) => ({ ...prev, [q.id]: opt.id }))}
                        className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left text-sm transition ${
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
                      <strong>{isRight ? 'Chính xác (+0,25đ)!' : 'Chưa chính xác.'} </strong>
                      {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== PHẦN II: 4 CÂU ĐÚNG / SAI (4 Ý a, b, c, d) ==================== */}
      <section className="arcane-panel rounded-3xl p-6">
        <div className="mb-4 border-b border-white/10 pb-3">
          <h3 className="font-display text-lg font-extrabold text-violet-300">
            PHẦN II. Câu trắc nghiệm Đúng / Sai (4 câu × 4 ý — tối đa 1,0 điểm/câu)
          </h3>
          <p className="text-xs text-slate-400">
            Chấm điểm theo thang Bộ GDĐT: đúng 1 ý (+0,1đ), 2 ý (+0,25đ), 3 ý (+0,5đ), 4 ý (+1,0đ).
          </p>
        </div>

        <div className="space-y-5">
          {exam.part2.map((q, idx) => {
            const summary = p2Breakdown[idx];
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-white/10 bg-slate-950/65 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-extrabold text-violet-300">
                    Câu {idx + 1} (Phần II — Đúng/Sai)
                  </span>
                  {submitted && (
                    <span className="rounded-full bg-violet-500/20 px-2.5 py-0.5 font-bold text-violet-200">
                      Đúng {summary.rightStmts}/4 ý • +{summary.pts.toFixed(2)}đ
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm leading-relaxed text-white">{q.stem}</p>
                {q.formula && (
                  <div className="mt-2 rounded-xl border border-white/10 bg-[#080c19] px-4 py-2 text-center text-cyan-200">
                    <MathText formula={q.formula} displayMode />
                  </div>
                )}

                <div className="mt-3 space-y-2.5">
                  {q.statements.map((st) => {
                    const key = `${q.id}_${st.id}`;
                    const picked = p2Answers[key];
                    const isCorrect = picked === st.isTrue;
                    return (
                      <div
                        key={st.id}
                        className={`rounded-xl border p-3 transition ${
                          submitted
                            ? isCorrect
                              ? 'border-emerald-400/35 bg-emerald-500/10'
                              : 'border-rose-400/35 bg-rose-500/10'
                            : 'border-white/10 bg-slate-900/70'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex-1 text-xs leading-relaxed text-slate-100 sm:text-sm">
                            <strong className="mr-1.5 text-cyan-300">{st.id})</strong>
                            {st.text}
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              disabled={submitted}
                              onClick={() => setP2Answers((prev) => ({ ...prev, [key]: true }))}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-extrabold transition ${
                                picked === true
                                  ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                                  : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                              }`}
                            >
                              Đúng
                            </button>
                            <button
                              type="button"
                              disabled={submitted}
                              onClick={() => setP2Answers((prev) => ({ ...prev, [key]: false }))}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-extrabold transition ${
                                picked === false
                                  ? 'border-rose-400 bg-rose-500 text-white'
                                  : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                              }`}
                            >
                              Sai
                            </button>
                          </div>
                        </div>

                        {submitted && (
                          <div className="mt-2 border-t border-white/10 pt-2 text-xs text-slate-200">
                            <strong className={isCorrect ? 'text-emerald-300' : 'text-rose-300'}>
                              Đáp án: {st.isTrue ? 'ĐÚNG' : 'SAI'}.
                            </strong>{' '}
                            {st.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== PHẦN III: 6 CÂU TRẢ LỜI NGẮN ==================== */}
      <section className="arcane-panel rounded-3xl p-6">
        <div className="mb-4 border-b border-white/10 pb-3">
          <h3 className="font-display text-lg font-extrabold text-amber-300">
            PHẦN III. Câu trắc nghiệm Trả lời ngắn (6 câu — 0,5 điểm/câu)
          </h3>
          <p className="text-xs text-slate-400">
            Nhập kết quả số (hỗ trợ cả dấu phẩy <code>,</code> hoặc dấu chấm <code>.</code>, ví dụ{' '}
            <code>3,5</code> hoặc <code>-20</code>).
          </p>
        </div>

        <div className="space-y-4">
          {exam.part3.map((q, idx) => {
            const raw = p3Answers[q.id] ?? '';
            const parsed = parseVietnameseNumber(raw);
            const isRight =
              parsed !== null && Math.abs(parsed - q.answer) <= (q.tolerance ?? 0.05);
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-white/10 bg-slate-950/65 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-extrabold text-amber-300">
                    Câu {idx + 1} (Trả lời ngắn • 0,5 điểm)
                  </span>
                  {!submitted && (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-200 hover:underline"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      {openHints[q.id] ? 'Ẩn gợi ý' : 'Xem gợi ý hướng làm'}
                    </button>
                  )}
                </div>

                <p className="mt-2 text-sm leading-relaxed text-white">{q.prompt}</p>
                {q.formula && (
                  <div className="mt-2 rounded-xl border border-white/10 bg-[#080c19] px-4 py-2 text-center text-cyan-200">
                    <MathText formula={q.formula} displayMode />
                  </div>
                )}

                {openHints[q.id] && !submitted && (
                  <div className="mt-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-100">
                    <strong>Gợi ý:</strong> {q.hint}
                  </div>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <label className="text-xs font-bold text-slate-300">Đáp số của bạn:</label>
                  <input
                    type="text"
                    disabled={submitted}
                    value={raw}
                    onChange={(e) =>
                      setP3Answers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Nhập số (VD: 3,5 hoặc 594)..."
                    className="w-52 rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-sm font-bold text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none disabled:opacity-60"
                  />
                  {q.unit && <span className="text-xs text-slate-400">{q.unit}</span>}
                </div>

                {submitted && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-xl border p-3 text-xs ${
                      isRight
                        ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
                        : 'border-rose-400/35 bg-rose-500/10 text-rose-100'
                    }`}
                  >
                    {isRight ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    )}
                    <div>
                      <strong>
                        {isRight
                          ? 'Chính xác (+0,5đ)!'
                          : `Chưa chính xác — Đáp số chuẩn: ${String(q.answer).replace('.', ',')}.`}
                      </strong>{' '}
                      {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Submit / Retry Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg transition hover:brightness-110"
            >
              <ClipboardCheck className="h-4 w-4" />
              Nộp bài & Chấm điểm thang 10
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-base font-extrabold text-white">
                <Sparkles className="h-5 w-5 text-amber-300" />
                Kết quả: <span className="text-emerald-300">{totalScore.toFixed(2)} / 10 điểm</span>
              </div>
              <button
                type="button"
                onClick={handleRegenerate}
                className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-violet-500"
              >
                Sinh Đề thi thử mới luyện tiếp →
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
