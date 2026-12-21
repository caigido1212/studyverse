'use client';

import { Bot, Clock, Lightbulb, Lock, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';

const UPCOMING_FEATURES = [
  {
    icon: Sparkles,
    title: 'Hướng dẫn gợi mở từng bước (Socratic)',
    desc: 'Phân tích câu hỏi Toán THPT, chỉ ra công thức trọng tâm và hướng biến đổi theo trình độ của bạn.',
  },
  {
    icon: ShieldCheck,
    title: 'Chế độ Bảo mật Đáp án khi đánh giá',
    desc: 'Đảm bảo tính trung thực học thuật: chỉ gợi ý phương pháp tư duy, không tiết lộ đáp án khi đang làm bài thi.',
  },
  {
    icon: Lightbulb,
    title: 'Phân tích lỗ hổng kiến thức cá nhân hóa',
    desc: 'Tổng hợp lỗi sai sau mỗi kỳ đánh giá định kỳ và đề xuất đúng chuyên đề, bài tập cần ôn lại.',
  },
];

export function AuraDrawer() {
  const { auraOpen, auraContextLabel, auraHintPayload, closeAura } = useGameStore();

  if (!auraOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Trợ lý Học tập AI — Sắp ra mắt"
    >
      <div className="fixed inset-0" onClick={closeAura} />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-amber-400/25 bg-[#0c1122] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/40">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-base font-bold text-white">Trợ lý Học tập AI</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-200 ring-1 ring-amber-400/40">
                  <Clock className="h-2.5 w-2.5" />
                  Sắp ra mắt
                </span>
              </div>
              <p className="text-xs text-slate-400">{auraContextLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAura}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Đóng Trợ lý AI"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Main Coming Soon Content */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Coming Soon Hero Card */}
          <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/10 via-violet-600/10 to-slate-950/60 p-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40">
              <Clock className="h-6 w-6" />
            </div>
            <div className="mt-3 inline-block rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-200">
              Coming Soon • Giai đoạn 2
            </div>
            <h3 className="mt-2.5 font-display text-lg font-extrabold text-white">
              Trợ lý Học tập AI đang được phát triển
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Để đảm bảo độ chính xác toán học cao và bảo mật kết nối qua máy chủ, tính năng trò
              chuyện cùng Trợ lý AI sẽ được mở khóa ở bản cập nhật tiếp theo.
            </p>
          </div>

          {/* Static Context Hint if opened from a Lesson or Assessment */}
          {auraHintPayload && (
            <div className="rounded-2xl border border-cyan-400/30 bg-cyan-950/25 p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-cyan-300">
                <Lightbulb className="h-3.5 w-3.5" />
                Gợi ý học liệu có sẵn cho mục hiện tại
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-200">{auraHintPayload}</p>
            </div>
          )}

          {/* Planned Capabilities */}
          <div>
            <div className="mb-2.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Tính năng dự kiến khi ra mắt
            </div>
            <div className="space-y-2.5">
              {UPCOMING_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/30">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{item.title}</div>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-3.5 text-xs leading-relaxed text-slate-300">
            <strong className="text-white">Trong lúc chờ ra mắt:</strong> Bạn vẫn có thể sử dụng nút{' '}
            <strong className="text-amber-300">Xem gợi ý</strong> &{' '}
            <strong className="text-cyan-300">Lời giải chi tiết từng bước</strong> ngay trong 30 bài
            giảng, 300 câu luyện tập và Công cụ Tự sinh đề.
          </div>
        </div>

        {/* Locked Footer */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3.5 py-2.5 text-xs text-slate-500">
            <Lock className="h-3.5 w-3.5 shrink-0" />
            <span>Trò chuyện AI sẽ sớm ra mắt (Coming Soon)...</span>
          </div>
          <button
            type="button"
            onClick={closeAura}
            className="mt-2.5 w-full rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-bold text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            Đóng cửa sổ
          </button>
        </div>
      </div>
    </div>
  );
}
