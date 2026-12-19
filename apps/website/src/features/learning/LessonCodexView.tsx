'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Bot, CheckCircle2, Sparkles, Swords, XCircle } from 'lucide-react';
import { MathText } from '@/components/MathText';
import { SAMPLE_LESSON } from '@/lib/sampleWorld';
import { useGameStore } from '@/stores/gameStore';

export function LessonCodexView() {
  const { lessonCompleted, completeSampleLesson, openAura } = useGameStore();
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const cp = SAMPLE_LESSON.checkpoint;
  const isCorrect = submitted && selectedOpt === cp.correctOptionId;

  const handleSubmit = () => {
    if (!selectedOpt) return;
    setSubmitted(true);
    if (selectedOpt === cp.correctOptionId) {
      completeSampleLesson();
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="arcane-panel rounded-3xl p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-3 py-1 text-xs font-bold text-violet-200 ring-1 ring-violet-400/35">
              <BookOpen className="h-3.5 w-3.5" />
              {SAMPLE_LESSON.realmName}
            </span>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-white md:text-3xl">
              {SAMPLE_LESSON.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => openAura(`Tài liệu Bài giảng • ${SAMPLE_LESSON.title}`, cp.hint)}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-400/20"
          >
            <Bot className="h-4 w-4" />
            Hỏi Trợ lý AI về bài này
          </button>
        </div>

        {/* Structured Lesson Content Blocks with KaTeX */}
        <div className="mt-6 space-y-4">
          {SAMPLE_LESSON.blocks.map((block) => (
            <div
              key={block.id}
              className={`rounded-2xl border p-5 ${
                block.kind === 'key_point'
                  ? 'border-cyan-400/30 bg-cyan-950/25'
                  : block.kind === 'example'
                    ? 'border-amber-400/25 bg-amber-950/20'
                    : 'border-white/10 bg-slate-950/60'
              }`}
            >
              <h2 className="font-display text-base font-bold text-white">{block.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{block.body}</p>
              {block.formula && (
                <div className="mt-3 rounded-xl border border-white/10 bg-[#0a0e1d] px-4 py-3 text-center text-cyan-200">
                  <MathText formula={block.formula} displayMode />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Micro-Checkpoint Challenge */}
      <section className="arcane-panel arcane-glow rounded-3xl p-6 md:p-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-300" />
            <h2 className="font-display text-lg font-bold text-white">
              Câu hỏi Củng cố Kiến thức
            </h2>
          </div>
          {lessonCompleted && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Đã ghi nhận +50 điểm KN & +25 điểm tích lũy
            </span>
          )}
        </div>

        <p className="mt-3 text-sm text-slate-200">{cp.prompt}</p>
        {cp.formula && (
          <div className="mt-3 rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-center text-white">
            <MathText formula={cp.formula} displayMode />
          </div>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {cp.options.map((opt) => {
            const picked = selectedOpt === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSelectedOpt(opt.id);
                  setSubmitted(false);
                }}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                  picked
                    ? 'border-cyan-400 bg-cyan-500/15 text-white'
                    : 'border-white/10 bg-slate-950/60 text-slate-200 hover:border-white/25'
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

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!selectedOpt}
            className="rounded-2xl bg-violet-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Chốt đáp án Củng cố
          </button>

          {lessonCompleted && (
            <Link
              href="/battle"
              className="inline-flex items-center gap-2 rounded-2xl border border-rose-400/40 bg-rose-500/15 px-4 py-2.5 text-sm font-bold text-rose-200 hover:bg-rose-500/25"
            >
              <Swords className="h-4 w-4" />
              Chuyển sang Bài Đánh giá Định kỳ →
            </Link>
          )}
        </div>

        {submitted && (
          <div
            className={`mt-4 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
              isCorrect
                ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
                : 'border-rose-400/35 bg-rose-500/10 text-rose-100'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
            )}
            <div>
              <div className="font-bold">
                {isCorrect ? 'Chính xác! Bạn đã hoàn thành nội dung bài giảng này.' : 'Chưa chính xác — hãy xem gợi ý và thử lại.'}
              </div>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                {isCorrect ? cp.explanation : cp.hint}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
