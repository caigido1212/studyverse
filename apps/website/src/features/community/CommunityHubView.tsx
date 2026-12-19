'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Award,
  BookOpen,
  Calendar,
  Crown,
  MessageSquare,
  Plus,
  Search,
  Send,
  Sparkles,
  ThumbsUp,
  Trash2,
  Trophy,
  Users,
} from 'lucide-react';
import { CommunityPost, LeaderboardPeriod } from '@studyverse/shared';
import { MathText } from '@/components/MathText';
import {
  COMMUNITY_LEADERBOARD_PEERS,
  useCommunityStore,
} from '@/stores/communityStore';
import { useGameStore } from '@/stores/gameStore';

const CATEGORY_META: Record<
  CommunityPost['category'],
  { label: string; colorClass: string }
> = {
  FORMULA: { label: 'Công thức', colorClass: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/30' },
  BOSS_TIP: { label: 'Kinh nghiệm ôn thi', colorClass: 'bg-rose-500/15 text-rose-200 border-rose-400/30' },
  SUMMARY: { label: 'Tóm tắt chuyên đề', colorClass: 'bg-violet-500/15 text-violet-200 border-violet-400/30' },
  QA: { label: 'Hỏi đáp', colorClass: 'bg-amber-500/15 text-amber-200 border-amber-400/30' },
};

const PERIOD_META: Record<LeaderboardPeriod, { label: string; days: number | null; desc: string }> = {
  WEEK: { label: 'Tuần này', days: 7, desc: 'Số huy hiệu thành tích đạt được trong 7 ngày gần nhất' },
  MONTH: { label: 'Tháng này', days: 30, desc: 'Số huy hiệu thành tích đạt được trong 30 ngày gần nhất' },
  SEASON: { label: 'Học kỳ', days: 120, desc: 'Số huy hiệu tích lũy trong học kỳ hiện tại (4 kỳ đánh giá)' },
  ALL_TIME: { label: 'Toàn thời gian', days: null, desc: 'Tổng số huy hiệu thành tích từ trước đến nay' },
};

function countBadgesInPeriod(
  badges: { earnedAt?: string }[],
  period: LeaderboardPeriod,
): number {
  const days = PERIOD_META[period].days;
  if (days === null) return badges.length;
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return badges.filter((b) => {
    if (!b.earnedAt) return true;
    const ts = Date.parse(b.earnedAt);
    return Number.isNaN(ts) ? true : ts >= cutoff;
  }).length;
}

function formatTimeAgo(iso: string): string {
  const diffMs = Math.max(0, Date.now() - Date.parse(iso));
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Vừa xong';
  if (mins < 60) return `${mins} phút trước`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} giờ trước`;
  const days = Math.floor(hours / 24);
  return `${days} ngày trước`;
}

export function CommunityHubView() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'leaderboard' ? 'leaderboard' : 'feed';

  const { userEmail, userRole, character, earnedBadges, accounts, bestEndlessWave } =
    useGameStore();
  const { posts, createPost, toggleLikePost, addComment, deletePost } =
    useCommunityStore();

  const [activeTab, setActiveTab] = useState<'feed' | 'leaderboard'>(initialTab);
  const [period, setPeriod] = useState<LeaderboardPeriod>('WEEK');

  // Filter states
  const [gradeFilter, setGradeFilter] = useState<'ALL' | 10 | 11 | 12>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | CommunityPost['category']>('ALL');
  const [searchText, setSearchText] = useState('');

  // Composer states
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [formula, setFormula] = useState('');
  const [postGrade, setPostGrade] = useState<10 | 11 | 12>(character.gradeLevel);
  const [postCategory, setPostCategory] = useState<CommunityPost['category']>('FORMULA');
  const [postError, setPostError] = useState<string | null>(null);

  // Comment draft per post
  const [openCommentsId, setOpenCommentsId] = useState<string | null>(null);
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const filteredPosts = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return posts.filter((post) => {
      if (gradeFilter !== 'ALL' && post.gradeLevel !== gradeFilter) return false;
      if (categoryFilter !== 'ALL' && post.category !== categoryFilter) return false;
      if (
        q &&
        !post.title.toLowerCase().includes(q) &&
        !post.content.toLowerCase().includes(q) &&
        !post.authorName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [posts, gradeFilter, categoryFilter, searchText]);

  // Dynamic Badge Leaderboard by Time Period (combining real local accounts + community scholars)
  const leaderboardRows = useMemo(() => {
    const map = new Map<
      string,
      {
        email: string;
        displayName: string;
        gradeLevel: number;
        level: number;
        badgeCount: number;
        bestEndlessWave: number;
        isCurrentUser: boolean;
        isAdmin: boolean;
      }
    >();

    // Add community peers
    for (const peer of COMMUNITY_LEADERBOARD_PEERS) {
      map.set(peer.email.toLowerCase(), {
        email: peer.email.toLowerCase(),
        displayName: peer.displayName,
        gradeLevel: peer.gradeLevel,
        level: peer.level,
        badgeCount: peer.badgesByPeriod[period],
        bestEndlessWave: peer.bestEndlessWave,
        isCurrentUser: false,
        isAdmin: false,
      });
    }

    // Merge real registered accounts from this browser
    for (const acc of Object.values(accounts)) {
      if (!acc.hasCharacter) continue;
      const key = acc.email.toLowerCase();
      const isMe = key === userEmail.toLowerCase();
      const badgesSource = isMe ? earnedBadges : (acc.earnedBadges ?? []);
      const waveSource = isMe ? bestEndlessWave : (acc.bestEndlessWave ?? 0);
      const charSource = isMe ? character : acc.character;

      map.set(key, {
        email: key,
        displayName: charSource.displayName || acc.email,
        gradeLevel: charSource.gradeLevel,
        level: charSource.level,
        badgeCount: countBadgesInPeriod(badgesSource, period),
        bestEndlessWave: waveSource,
        isCurrentUser: isMe,
        isAdmin: acc.role === 'ADMIN',
      });
    }

    return Array.from(map.values()).sort((a, b) => {
      if (b.badgeCount !== a.badgeCount) return b.badgeCount - a.badgeCount;
      if (b.level !== a.level) return b.level - a.level;
      return b.bestEndlessWave - a.bestEndlessWave;
    });
  }, [accounts, period, userEmail, earnedBadges, bestEndlessWave, character]);

  const myRankIndex = leaderboardRows.findIndex((r) => r.isCurrentUser);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5) {
      setPostError('Tiêu đề cần tối thiểu 5 ký tự.');
      return;
    }
    if (content.trim().length < 10) {
      setPostError('Nội dung chia sẻ cần tối thiểu 10 ký tự.');
      return;
    }

    createPost({
      authorEmail: userEmail,
      authorName: character.displayName,
      authorRole: userRole,
      authorLevel: character.level,
      authorBadgeCount: earnedBadges.length,
      gradeLevel: postGrade,
      category: postCategory,
      title,
      content,
      formula,
    });

    setTitle('');
    setContent('');
    setFormula('');
    setPostError(null);
    setComposerOpen(false);
  };

  const handleSubmitComment = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = (commentDrafts[postId] ?? '').trim();
    if (!text) return;

    addComment({
      postId,
      authorEmail: userEmail,
      authorName: character.displayName,
      authorRole: userRole,
      authorLevel: character.level,
      content: text,
    });
    setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="space-y-6">
      {/* Header + Mode Tabs */}
      <section className="arcane-panel arcane-glow rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-200">
              <Users className="h-3.5 w-3.5" />
              Diễn đàn Học thuật STUDYVERSE
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Cộng đồng Chia sẻ Kiến thức & Bảng xếp hạng Huy hiệu
            </h1>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Mọi học sinh đều có thể chia sẻ công thức chuẩn KaTeX, kinh nghiệm ôn thi và theo dõi bảng xếp hạng huy hiệu theo Tuần / Tháng / Học kỳ.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/70 p-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('feed')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                activeTab === 'feed'
                  ? 'bg-violet-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Chia sẻ Kiến thức ({posts.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('leaderboard')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                activeTab === 'leaderboard'
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Trophy className="h-4 w-4" />
              Bảng xếp hạng Huy hiệu
            </button>
          </div>
        </div>
      </section>

      {activeTab === 'feed' ? (
        <div className="space-y-5">
          {/* Action & Filter Bar */}
          <div className="arcane-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Tìm bài chia sẻ..."
                  className="w-44 rounded-xl border border-white/15 bg-slate-950/75 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none sm:w-56"
                />
              </div>

              {(['ALL', 10, 11, 12] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGradeFilter(g)}
                  className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                    gradeFilter === g
                      ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50'
                      : 'bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  {g === 'ALL' ? 'Mọi lớp' : `Lớp ${g}`}
                </button>
              ))}

              <select
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value as 'ALL' | CommunityPost['category'])
                }
                className="rounded-xl border border-white/15 bg-slate-950/80 px-2.5 py-1.5 text-xs text-slate-200 focus:border-cyan-400 focus:outline-none"
              >
                <option value="ALL">Mọi chủ đề</option>
                <option value="FORMULA">Công thức</option>
                <option value="BOSS_TIP">Kinh nghiệm ôn thi</option>
                <option value="SUMMARY">Tóm tắt chuyên đề</option>
                <option value="QA">Hỏi đáp</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setComposerOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-extrabold text-white shadow transition hover:brightness-110"
            >
              <Plus className="h-4 w-4" />
              {composerOpen ? 'Đóng khung đăng bài' : 'Đăng bài chia sẻ kiến thức'}
            </button>
          </div>

          {/* Post Composer */}
          {composerOpen && (
            <form
              onSubmit={handleCreatePost}
              className="arcane-panel arcane-glow space-y-4 rounded-3xl p-6"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                Chia sẻ kiến thức mới với cộng đồng ({character.displayName})
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">Khối lớp</label>
                  <select
                    value={postGrade}
                    onChange={(e) => setPostGrade(Number(e.target.value) as 10 | 11 | 12)}
                    className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value={10}>Toán Lớp 10</option>
                    <option value={11}>Toán Lớp 11</option>
                    <option value={12}>Toán Lớp 12</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">Danh mục</label>
                  <select
                    value={postCategory}
                    onChange={(e) => setPostCategory(e.target.value as CommunityPost['category'])}
                    className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="FORMULA">Công thức tổng hợp</option>
                    <option value="BOSS_TIP">Kinh nghiệm làm bài thi</option>
                    <option value="SUMMARY">Tóm tắt chuyên đề</option>
                    <option value="QA">Hỏi đáp bài tập</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">Tiêu đề *</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="VD: Cách nhớ nhanh dấu tam thức bậc hai..."
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Nội dung chia sẻ *
                </label>
                <textarea
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Trình bày kiến thức, mẹo giải nhanh hoặc câu hỏi của bạn..."
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-300">
                  Công thức Toán LaTeX/KaTeX (không bắt buộc)
                </label>
                <input
                  value={formula}
                  onChange={(e) => setFormula(e.target.value)}
                  placeholder="VD: \\Delta = b^2 - 4ac"
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-3.5 py-2 font-mono text-xs text-cyan-200 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {formula.trim() && (
                  <div className="mt-2 rounded-xl border border-cyan-400/25 bg-[#080c19] p-3 text-center text-cyan-200">
                    <div className="mb-1 text-[10px] text-slate-400">Xem trước công thức:</div>
                    <MathText formula={formula} displayMode />
                  </div>
                )}
              </div>

              {postError && (
                <div className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
                  {postError}
                </div>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/5"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-violet-600 px-5 py-2 text-xs font-extrabold text-white hover:bg-violet-500"
                >
                  Đăng lên Cộng đồng
                </button>
              </div>
            </form>
          )}

          {/* Community Posts Feed */}
          <div className="space-y-4">
            {filteredPosts.length === 0 ? (
              <div className="arcane-panel rounded-3xl p-8 text-center text-sm text-slate-400">
                Chưa có bài chia sẻ nào khớp bộ lọc. Hãy là người đầu tiên đăng bài!
              </div>
            ) : (
              filteredPosts.map((post) => {
                const cat = CATEGORY_META[post.category];
                const liked = post.likedByEmails.includes(userEmail.toLowerCase());
                const canDelete =
                  userRole === 'ADMIN' ||
                  post.authorEmail.toLowerCase() === userEmail.toLowerCase();
                const showComments = openCommentsId === post.id;

                return (
                  <article key={post.id} className="arcane-panel rounded-3xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-[11px] font-extrabold text-slate-950">
                          C.{post.authorLevel}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-sm font-bold text-white">{post.authorName}</span>
                            {post.authorRole === 'ADMIN' && (
                              <span className="rounded bg-rose-500/25 px-1.5 py-0.5 text-[9px] font-extrabold text-rose-200">
                                QUẢN TRỊ
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 rounded-md bg-amber-400/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                              <Award className="h-3 w-3" />
                              {post.authorBadgeCount}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Lớp {post.gradeLevel} • {formatTimeAgo(post.createdAt)}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${cat.colorClass}`}
                        >
                          {cat.label}
                        </span>
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => deletePost(post.id)}
                            title="Xóa bài viết"
                            className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <h2 className="mt-4 font-display text-lg font-bold text-white">{post.title}</h2>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                      {post.content}
                    </p>

                    {post.formula && (
                      <div className="mt-3 rounded-2xl border border-white/10 bg-[#080c19] px-4 py-3 text-center text-cyan-200">
                        <MathText formula={post.formula} displayMode />
                      </div>
                    )}

                    {/* Like & Comment Footer */}
                    <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3">
                      <button
                        type="button"
                        onClick={() => toggleLikePost(post.id, userEmail)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                          liked
                            ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40'
                            : 'bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                        Hữu ích ({post.likedByEmails.length})
                      </button>

                      <button
                        type="button"
                        onClick={() => setOpenCommentsId(showComments ? null : post.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-300 hover:bg-white/10"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        Bình luận ({post.comments.length})
                      </button>
                    </div>

                    {showComments && (
                      <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                        {post.comments.length === 0 ? (
                          <p className="text-xs text-slate-500">
                            Chưa có bình luận nào. Hãy chia sẻ góc nhìn của bạn!
                          </p>
                        ) : (
                          post.comments.map((cmt) => (
                            <div key={cmt.id} className="rounded-xl bg-white/5 p-3 text-xs">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-cyan-200">
                                  {cmt.authorName} (Cấp {cmt.authorLevel})
                                </span>
                                <span className="text-[10px] text-slate-500">
                                  {formatTimeAgo(cmt.createdAt)}
                                </span>
                              </div>
                              <p className="mt-1 text-slate-200">{cmt.content}</p>
                            </div>
                          ))
                        )}

                        <form
                          onSubmit={(e) => handleSubmitComment(post.id, e)}
                          className="flex gap-2"
                        >
                          <input
                            value={commentDrafts[post.id] ?? ''}
                            onChange={(e) =>
                              setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                            }
                            placeholder="Viết bình luận trao đổi kiến thức..."
                            className="flex-1 rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                          />
                          <button
                            type="submit"
                            className="inline-flex items-center gap-1 rounded-xl bg-cyan-400 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-cyan-300"
                          >
                            <Send className="h-3.5 w-3.5" />
                            Gửi
                          </button>
                        </form>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      ) : (
        /* TAB 2: TIME-BASED BADGE LEADERBOARD */
        <div className="space-y-5">
          <div className="arcane-panel rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Calendar className="h-4 w-4" />
                  Bảng Xếp hạng Huy hiệu theo Đơn vị Thời gian
                </div>
                <p className="mt-1 text-xs text-slate-400">{PERIOD_META[period].desc}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['WEEK', 'MONTH', 'SEASON', 'ALL_TIME'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriod(p)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                      period === p
                        ? 'bg-amber-400 text-slate-950 shadow'
                        : 'border border-white/10 bg-slate-950/60 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {PERIOD_META[p].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Current User Rank Callout */}
            {myRankIndex >= 0 && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono-num flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400 text-sm font-extrabold text-slate-950">
                    #{myRankIndex + 1}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-white">
                      Thứ hạng hiện tại của bạn ({character.displayName})
                    </div>
                    <div className="text-xs text-cyan-200">
                      {leaderboardRows[myRankIndex].badgeCount} Huy hiệu ({PERIOD_META[period].label}) • Cấp {character.level} • Kỷ lục ôn liên tục: Chặng {bestEndlessWave}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-slate-300">
                  Hoàn thành bài Chuyên đề, Đánh giá 4 kỳ hoặc Chặng 3+ Ôn liên tục để nâng hạng.
                </span>
              </div>
            )}

            {/* Top 3 Podium */}
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {leaderboardRows.slice(0, 3).map((row, idx) => {
                const medalColors = [
                  'border-amber-400/60 bg-amber-500/10 text-amber-300',
                  'border-slate-300/40 bg-slate-400/10 text-slate-200',
                  'border-orange-400/45 bg-orange-500/10 text-orange-300',
                ];
                return (
                  <div
                    key={row.email}
                    className={`rounded-2xl border p-5 text-center ${medalColors[idx]}`}
                  >
                    <Crown className="mx-auto h-7 w-7" />
                    <div className="mt-1 font-mono-num text-xs font-extrabold uppercase">
                      Hạng #{idx + 1}
                    </div>
                    <div className="mt-2 font-display text-lg font-extrabold text-white">
                      {row.displayName} {row.isCurrentUser ? '(Bạn)' : ''}
                    </div>
                    <div className="text-xs text-slate-300">
                      Lớp {row.gradeLevel} • Cấp {row.level}
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 px-3.5 py-1.5 text-sm font-extrabold text-amber-300">
                      <Award className="h-4 w-4" />
                      {row.badgeCount} Huy hiệu
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Full Ranking Table */}
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-slate-400">
                    <th className="py-3 pl-3">Hạng</th>
                    <th className="py-3">Học sinh</th>
                    <th className="py-3">Khối</th>
                    <th className="py-3">Cấp độ</th>
                    <th className="py-3">Kỷ lục Ôn liên tục</th>
                    <th className="py-3 pr-3 text-right">Huy hiệu ({PERIOD_META[period].label})</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {leaderboardRows.map((row, index) => (
                    <tr
                      key={row.email}
                      className={
                        row.isCurrentUser
                          ? 'bg-cyan-500/10 font-semibold text-white'
                          : 'text-slate-200 hover:bg-white/5'
                      }
                    >
                      <td className="font-mono-num py-3 pl-3 font-bold">#{index + 1}</td>
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <span>{row.displayName}</span>
                          {row.isCurrentUser && (
                            <span className="rounded bg-cyan-400/20 px-1.5 py-0.5 text-[10px] font-bold text-cyan-200">
                              BẠN
                            </span>
                          )}
                          {row.isAdmin && (
                            <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-bold text-rose-200">
                              QUẢN TRỊ
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 text-xs text-slate-400">Lớp {row.gradeLevel}</td>
                      <td className="font-mono-num py-3 text-xs text-violet-300">Cấp {row.level}</td>
                      <td className="font-mono-num py-3 text-xs text-cyan-300">
                        Chặng {row.bestEndlessWave}
                      </td>
                      <td className="font-mono-num py-3 pr-3 text-right font-extrabold text-amber-300">
                        {row.badgeCount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
