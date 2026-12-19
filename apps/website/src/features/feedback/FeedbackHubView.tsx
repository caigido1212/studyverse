'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MessageSquareHeart,
  Send,
  ShieldAlert,
  Star,
  Trash2,
} from 'lucide-react';
import { FeedbackCategory, FeedbackStatus } from '@studyverse/shared';
import { useCommunityStore } from '@/stores/communityStore';
import { useGameStore } from '@/stores/gameStore';

const CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  FEATURE: 'Đề xuất tính năng',
  BUG: 'Báo lỗi kỹ thuật',
  CONTENT: 'Góp ý bài giảng & câu hỏi',
  UI_UX: 'Giao diện & trải nghiệm',
};

const STATUS_BADGE: Record<FeedbackStatus, { label: string; style: string }> = {
  NEW: { label: 'Mới tiếp nhận', style: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35' },
  REVIEWING: { label: 'Đang xem xét', style: 'bg-amber-500/15 text-amber-200 border-amber-400/35' },
  DONE: { label: 'Đã hoàn thành', style: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/35' },
};

export function FeedbackHubView() {
  const { userEmail, userRole, character } = useGameStore();
  const { feedbacks, submitFeedback, updateFeedbackStatus, replyFeedback, deleteFeedback } =
    useCommunityStore();

  const [category, setCategory] = useState<FeedbackCategory>('FEATURE');
  const [rating, setRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentNotice, setSentNotice] = useState(false);

  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 4) {
      setError('Tiêu đề góp ý cần tối thiểu 4 ký tự.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Nội dung góp ý cần tối thiểu 10 ký tự.');
      return;
    }

    submitFeedback({
      authorEmail: userEmail,
      authorName: character.displayName,
      category,
      rating,
      title,
      message,
    });

    setTitle('');
    setMessage('');
    setRating(5);
    setError(null);
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  const handleAdminReply = (fbId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = (replyDrafts[fbId] ?? '').trim();
    if (!text) return;
    replyFeedback(fbId, text);
    setReplyDrafts((prev) => ({ ...prev, [fbId]: '' }));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        {/* Submit Feedback Form */}
        <form onSubmit={handleSubmit} className="arcane-panel arcane-glow h-fit rounded-3xl p-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 text-xs font-bold text-violet-200">
            <MessageSquareHeart className="h-3.5 w-3.5" />
            Trung tâm Góp ý & Phản hồi
          </div>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-white">
            Gửi Góp ý & Báo lỗi
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Mọi ý kiến đóng góp giúp đội ngũ hoàn thiện Bản đồ Kiến thức, ngân hàng câu hỏi Toán và trải nghiệm ôn tập ngày càng tốt hơn.
          </p>

          <div className="mt-5 space-y-4">
            {/* Star Rating */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Mức độ hài lòng của bạn
              </label>
              <div className="flex items-center gap-1.5">
                {([1, 2, 3, 4, 5] as const).map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="rounded-lg p-1 transition hover:scale-110"
                    aria-label={`${star} sao`}
                  >
                    <Star
                      className={`h-6 w-6 ${
                        star <= rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-600'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-bold text-amber-300">{rating}/5 sao</span>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">Phân loại</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as FeedbackCategory)}
                className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                {(Object.keys(CATEGORY_LABELS) as FeedbackCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">Tiêu đề *</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="VD: Đề xuất thêm bài tập Hình học Oxyz..."
                className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Nội dung chi tiết *
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mô tả điều bạn thích, lỗi gặp phải hoặc ý tưởng cải tiến..."
                className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
                {error}
              </div>
            )}

            {sentNotice && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-200">
                <CheckCircle2 className="h-4 w-4" />
                Cảm ơn bạn! Góp ý đã được ghi nhận lên bảng phản hồi.
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110"
            >
              <Send className="h-4 w-4" />
              Gửi Góp ý ngay
            </button>
          </div>
        </form>

        {/* Feedback Board & Admin Replies */}
        <section className="arcane-panel rounded-3xl p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-white">
              Danh sách Góp ý ({feedbacks.length})
            </h2>
            {userRole === 'ADMIN' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-1 text-[11px] font-extrabold text-rose-200">
                <ShieldAlert className="h-3.5 w-3.5" />
                Quyền Quản trị: Có thể duyệt & phản hồi
              </span>
            )}
          </div>

          <div className="space-y-4">
            {feedbacks.map((fb) => {
              const st = STATUS_BADGE[fb.status];
              const canDelete =
                userRole === 'ADMIN' ||
                fb.authorEmail.toLowerCase() === userEmail.toLowerCase();

              return (
                <div
                  key={fb.id}
                  className="rounded-2xl border border-white/10 bg-slate-950/65 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${st.style}`}>
                          {st.label}
                        </span>
                        <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                          {CATEGORY_LABELS[fb.category]}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-xs font-bold text-amber-300">
                          {fb.rating}
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        </span>
                      </div>
                      <h3 className="mt-2 text-sm font-bold text-white">{fb.title}</h3>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-400">
                        <Clock className="h-3 w-3" />
                        <span>Bởi {fb.authorName}</span>
                      </div>
                    </div>

                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => deleteFeedback(fb.id)}
                        className="rounded-lg p-1 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300"
                        title="Xóa góp ý"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{fb.message}</p>

                  {fb.adminReply && (
                    <div className="mt-3 rounded-xl border border-cyan-400/25 bg-cyan-950/30 p-3 text-xs text-cyan-100">
                      <span className="font-extrabold text-cyan-300">Phản hồi từ Quản trị viên: </span>
                      {fb.adminReply}
                    </div>
                  )}

                  {/* Admin Moderation Controls */}
                  {userRole === 'ADMIN' && (
                    <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-slate-400">Đổi trạng thái:</span>
                        {(['NEW', 'REVIEWING', 'DONE'] as const).map((nextSt) => (
                          <button
                            key={nextSt}
                            type="button"
                            onClick={() => updateFeedbackStatus(fb.id, nextSt)}
                            className={`rounded-lg px-2 py-1 text-[10px] font-bold ${
                              fb.status === nextSt
                                ? 'bg-violet-600 text-white'
                                : 'bg-white/5 text-slate-300 hover:bg-white/10'
                            }`}
                          >
                            {STATUS_BADGE[nextSt].label}
                          </button>
                        ))}
                      </div>

                      <form
                        onSubmit={(e) => handleAdminReply(fb.id, e)}
                        className="flex gap-2"
                      >
                        <input
                          value={replyDrafts[fb.id] ?? ''}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [fb.id]: e.target.value }))
                          }
                          placeholder="Nhập phản hồi chính thức từ Quản trị viên..."
                          className="flex-1 rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="rounded-xl bg-rose-500/80 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-500"
                        >
                          Phản hồi
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
