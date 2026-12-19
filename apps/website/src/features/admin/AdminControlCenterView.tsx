'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Coins,
  Gift,
  KeyRound,
  Lock,
  Megaphone,
  MessageSquareHeart,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  Star,
  Trash2,
  Unlock,
  UserPlus,
  Users,
  Wand2,
} from 'lucide-react';
import { FeedbackStatus, InventoryItem } from '@studyverse/shared';
import { STUDY_LESSONS } from '@/lib/markdownLessons';
import { StoredAccount, useGameStore } from '@/stores/gameStore';
import { useCommunityStore } from '@/stores/communityStore';

type AdminTab = 'accounts' | 'feedback' | 'community' | 'system';

const PRESET_BADGES = [
  {
    title: 'Học sinh Xuất sắc STUDYVERSE',
    desc: 'Ghi nhận thành tích tự học nổi bật do Quản trị viên trao tặng.',
  },
  {
    title: 'Gương mặt Tiêu biểu Tháng',
    desc: 'Vinh danh tinh thần học tập bền bỉ và đóng góp tích cực.',
  },
  {
    title: 'Tiên phong Chinh phục Toán THPT',
    desc: 'Hoàn thành xuất sắc thử thách học thuật cấp trường.',
  },
];

const FEEDBACK_STATUS_LABELS: Record<FeedbackStatus, { label: string; cls: string }> = {
  NEW: { label: 'Mới nhận', cls: 'border-amber-400/35 bg-amber-500/15 text-amber-200' },
  REVIEWING: { label: 'Đang xử lý', cls: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200' },
  DONE: { label: 'Đã giải quyết', cls: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200' },
};

export function AdminControlCenterView() {
  const {
    userRole,
    accounts,
    customLessons,
    deleteStudentAccount,
    adminCreateStudentAccount,
    adminGrantToAccount,
    adminToggleSuspendAccount,
    deleteCustomLesson,
  } = useGameStore();

  const {
    posts,
    feedbacks,
    systemAnnouncement,
    updateFeedbackStatus,
    replyFeedback,
    deleteFeedback,
    deletePost,
    deleteComment,
    setSystemAnnouncement,
  } = useCommunityStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('accounts');

  // Account filters & creation
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<'ALL' | 10 | 11 | 12>('ALL');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newName, setNewName] = useState('');
  const [newGrade, setNewGrade] = useState<10 | 11 | 12>(10);
  const [newTextbook, setNewTextbook] = useState<'kntt' | 'ctst' | 'cd'>('kntt');
  const [createError, setCreateError] = useState<string | null>(null);

  // Expanded Grant panel per account
  const [expandedEmail, setExpandedEmail] = useState<string | null>(null);
  const [confirmDeleteEmail, setConfirmDeleteEmail] = useState<string | null>(null);
  const [grantXp, setGrantXp] = useState<number>(200);
  const [grantGold, setGrantGold] = useState<number>(200);
  const [grantItemCode, setGrantItemCode] = useState<InventoryItem['code']>('hp_potion');
  const [grantItemQty, setGrantItemQty] = useState<number>(2);
  const [customBadgeTitle, setCustomBadgeTitle] = useState('');
  const [resetPassValue, setResetPassValue] = useState('');

  // Feedback management
  const [fbFilter, setFbFilter] = useState<'ALL' | FeedbackStatus>('ALL');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // Announcement editor
  const [announcementDraft, setAnnouncementDraft] = useState(systemAnnouncement);

  const studentAccounts = useMemo(
    () =>
      Object.values(accounts)
        .filter((acc) => acc.role !== 'ADMIN')
        .sort((a, b) => (b.character.totalXp ?? 0) - (a.character.totalXp ?? 0)),
    [accounts],
  );

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return studentAccounts.filter((acc) => {
      if (gradeFilter !== 'ALL' && acc.character.gradeLevel !== gradeFilter) return false;
      if (!q) return true;
      return (
        acc.email.toLowerCase().includes(q) ||
        (acc.character.displayName || '').toLowerCase().includes(q)
      );
    });
  }, [studentAccounts, searchQuery, gradeFilter]);

  const filteredFeedbacks = useMemo(
    () => feedbacks.filter((fb) => (fbFilter === 'ALL' ? true : fb.status === fbFilter)),
    [feedbacks, fbFilter],
  );

  const avgRating =
    feedbacks.length > 0
      ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
      : '—';

  const newFeedbackCount = feedbacks.filter((f) => f.status === 'NEW').length;

  // Strict guard for non-admin
  if (userRole !== 'ADMIN') {
    return (
      <div className="arcane-panel mx-auto max-w-xl rounded-3xl border-rose-400/35 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-extrabold text-white">
          Khu vực dành riêng cho Quản trị viên
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Tài khoản hiện tại không có quyền Quản trị viên. Vui lòng quay lại Trung tâm Học tập.
        </p>
        <Link
          href="/dashboard"
          className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-violet-500"
        >
          Về trang Tổng quan
        </Link>
      </div>
    );
  }

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const res = adminCreateStudentAccount({
      email: newEmail,
      password: newPassword,
      displayName: newName,
      gradeLevel: newGrade,
      textbookSlug: newTextbook,
    });
    if (!res.ok) {
      setCreateError(res.error ?? 'Không thể tạo tài khoản.');
      return;
    }
    setCreateError(null);
    setNewEmail('');
    setNewPassword('');
    setNewName('');
    setShowCreateForm(false);
  };

  const renderAccountCard = (acc: StoredAccount) => {
    const isExpanded = expandedEmail === acc.email;
    const isConfirmingDelete = confirmDeleteEmail === acc.email;
    const lessonsDone = acc.completedLessonIds?.length ?? 0;
    const badgesCount = acc.earnedBadges?.length ?? 0;

    return (
      <div
        key={acc.email}
        className={`rounded-2xl border p-4 transition ${
          acc.isSuspended
            ? 'border-rose-500/40 bg-rose-950/15'
            : isExpanded
              ? 'border-cyan-400/50 bg-slate-950/80'
              : 'border-white/10 bg-slate-950/60 hover:border-white/20'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-base font-extrabold text-white">
                {acc.character.displayName || '(Chưa đặt tên)'}
              </span>
              <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-bold text-cyan-200">
                Lớp {acc.character.gradeLevel}
              </span>
              <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] font-bold text-violet-200">
                Cấp {acc.character.level}
              </span>
              {acc.isSuspended ? (
                <span className="rounded-full bg-rose-500/25 px-2 py-0.5 text-[10px] font-extrabold text-rose-200">
                  ĐANG TẠM KHÓA
                </span>
              ) : (
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  Hoạt động
                </span>
              )}
            </div>

            <div className="mt-1 text-xs text-slate-400">{acc.email}</div>

            <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="rounded-lg bg-white/5 px-2.5 py-1 text-violet-200">
                Tổng KN: {acc.character.totalXp}
              </span>
              <span className="rounded-lg bg-amber-400/10 px-2.5 py-1 text-amber-300">
                Điểm tích lũy: {acc.character.gold}
              </span>
              <span className="rounded-lg bg-white/5 px-2.5 py-1 text-emerald-200">
                Bài đã học: {lessonsDone}
              </span>
              <span className="rounded-lg bg-white/5 px-2.5 py-1 text-cyan-200">
                Huy hiệu: {badgesCount}
              </span>
              <span className="rounded-lg bg-white/5 px-2.5 py-1 text-slate-300">
                Học cụ: {acc.inventory.map((i) => `${i.name} x${i.quantity}`).join(' · ')}
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setExpandedEmail(isExpanded ? null : acc.email);
                setConfirmDeleteEmail(null);
                setResetPassValue('');
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                isExpanded
                  ? 'bg-cyan-400 text-slate-950'
                  : 'border border-cyan-400/40 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25'
              }`}
            >
              <Gift className="h-3.5 w-3.5" />
              {isExpanded ? 'Đóng bảng cấp' : 'Cấp phát & Điều chỉnh'}
            </button>

            <button
              type="button"
              onClick={() => adminToggleSuspendAccount(acc.email)}
              className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                acc.isSuspended
                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                  : 'border-amber-400/35 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
              }`}
              title={acc.isSuspended ? 'Mở khóa tài khoản' : 'Tạm khóa tài khoản'}
            >
              {acc.isSuspended ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
              {acc.isSuspended ? 'Mở khóa' : 'Khóa'}
            </button>

            {isConfirmingDelete ? (
              <div className="flex items-center gap-1.5 rounded-xl border border-rose-400/50 bg-rose-500/20 px-2.5 py-1.5">
                <span className="text-[11px] font-bold text-rose-100">Xác nhận xóa?</span>
                <button
                  type="button"
                  onClick={() => {
                    deleteStudentAccount(acc.email);
                    setConfirmDeleteEmail(null);
                  }}
                  className="rounded-lg bg-rose-600 px-2 py-1 text-[11px] font-extrabold text-white hover:bg-rose-500"
                >
                  Xóa ngay
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteEmail(null)}
                  className="rounded-lg bg-white/10 px-2 py-1 text-[11px] font-bold text-slate-200 hover:bg-white/20"
                >
                  Hủy
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDeleteEmail(acc.email)}
                className="inline-flex items-center gap-1 rounded-xl border border-rose-400/35 bg-rose-500/15 px-3 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/25"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Xóa
              </button>
            )}
          </div>
        </div>

        {/* Inline Grant & Control Drawer */}
        {isExpanded && (
          <div className="mt-4 grid gap-4 border-t border-white/10 pt-4 md:grid-cols-2">
            {/* 1. Cấp KN & Điểm tích lũy */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                <Coins className="h-4 w-4" />
                Cấp Điểm kinh nghiệm (KN) & Điểm tích lũy
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] text-slate-400">Số điểm KN (+)</label>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={grantXp}
                    onChange={(e) => setGrantXp(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400">Điểm tích lũy (+/-)</label>
                  <input
                    type="number"
                    step={50}
                    value={grantGold}
                    onChange={(e) => setGrantGold(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-sm text-white"
                  />
                </div>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => adminGrantToAccount(acc.email, { xp: grantXp, gold: grantGold })}
                  className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3.5 py-1.5 text-xs font-extrabold text-white hover:brightness-110"
                >
                  Cấp ngay (+{grantXp} KN, {grantGold >= 0 ? `+${grantGold}` : grantGold} điểm)
                </button>
                <button
                  type="button"
                  onClick={() => adminGrantToAccount(acc.email, { xp: 500, gold: 500 })}
                  className="rounded-xl border border-amber-400/35 bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-500/25"
                >
                  Gói nhanh +500 KN / +500 điểm
                </button>
              </div>
            </div>

            {/* 2. Cấp Học cụ Hỗ trợ */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                <Sparkles className="h-4 w-4" />
                Cấp Học cụ Hỗ trợ Đánh giá
              </div>
              <div className="mt-3 grid grid-cols-[1fr_90px] gap-2">
                <select
                  value={grantItemCode}
                  onChange={(e) => setGrantItemCode(e.target.value as InventoryItem['code'])}
                  className="rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <option value="hp_potion">Thẻ Hồi phục</option>
                  <option value="aegis_scroll">Thẻ Bảo toàn</option>
                  <option value="oracle_crystal">Thẻ Gợi ý Chuyên sâu</option>
                </select>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={grantItemQty}
                  onChange={(e) => setGrantItemQty(Math.max(1, Number(e.target.value)))}
                  className="rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-sm text-white"
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  adminGrantToAccount(acc.email, {
                    itemCode: grantItemCode,
                    itemQuantity: grantItemQty,
                  })
                }
                className="mt-2.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25"
              >
                Cấp +{grantItemQty} học cụ đã chọn
              </button>
            </div>

            {/* 3. Cấp Huy hiệu Vinh danh */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-violet-300">
                <Award className="h-4 w-4" />
                Trao Huy hiệu Thành tích đặc biệt
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {PRESET_BADGES.map((b) => (
                  <button
                    key={b.title}
                    type="button"
                    onClick={() =>
                      adminGrantToAccount(acc.email, {
                        badgeTitle: b.title,
                        badgeDescription: b.desc,
                      })
                    }
                    className="rounded-lg border border-violet-400/30 bg-violet-500/15 px-2.5 py-1 text-[11px] font-bold text-violet-200 hover:bg-violet-500/25"
                  >
                    + {b.title}
                  </button>
                ))}
              </div>
              <div className="mt-2.5 flex gap-2">
                <input
                  value={customBadgeTitle}
                  onChange={(e) => setCustomBadgeTitle(e.target.value)}
                  placeholder="Hoặc nhập tên huy hiệu tùy chỉnh..."
                  className="flex-1 rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder:text-slate-500"
                />
                <button
                  type="button"
                  disabled={!customBadgeTitle.trim()}
                  onClick={() => {
                    adminGrantToAccount(acc.email, { badgeTitle: customBadgeTitle });
                    setCustomBadgeTitle('');
                  }}
                  className="rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-violet-500 disabled:opacity-40"
                >
                  Trao
                </button>
              </div>
            </div>

            {/* 4. Đổi Khối lớp & Đặt lại Mật khẩu */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                <KeyRound className="h-4 w-4" />
                Chuyển Khối lớp & Đặt lại Mật khẩu
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="text-xs text-slate-400">Chuyển lớp:</span>
                {([10, 11, 12] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => adminGrantToAccount(acc.email, { gradeLevel: g })}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                      acc.character.gradeLevel === g
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    Lớp {g}
                  </button>
                ))}
              </div>
              <div className="mt-2.5 flex gap-2">
                <input
                  type="text"
                  value={resetPassValue}
                  onChange={(e) => setResetPassValue(e.target.value)}
                  placeholder="Mật khẩu mới (≥ 6 ký tự)..."
                  className="flex-1 rounded-xl border border-white/15 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder:text-slate-500"
                />
                <button
                  type="button"
                  disabled={resetPassValue.trim().length < 6}
                  onClick={() => {
                    adminGrantToAccount(acc.email, { newPassword: resetPassValue });
                    setResetPassValue('');
                  }}
                  className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-40"
                >
                  Đổi MK
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Admin Header Banner */}
      <section className="arcane-panel arcane-glow rounded-3xl border-rose-400/35 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/40 bg-rose-500/20 px-3 py-1 text-xs font-extrabold text-rose-200">
              <ShieldAlert className="h-3.5 w-3.5" />
              TRUNG TÂM QUẢN TRỊ HỆ THỐNG (ADMIN)
            </span>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Bảng Điều khiển Toàn diện STUDYVERSE
            </h1>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Quản lý toàn bộ tài khoản học sinh, cấp điểm/học cụ/huy hiệu, xử lý góp ý, kiểm duyệt cộng đồng và phát thông báo toàn hệ thống.
            </p>
          </div>
          <Link
            href="/generator"
            className="inline-flex items-center gap-2 rounded-2xl border border-violet-400/40 bg-violet-500/15 px-4 py-2.5 text-xs font-extrabold text-violet-200 hover:bg-violet-500/25"
          >
            <Wand2 className="h-4 w-4" />
            Mở Trình nạp Học liệu Markdown
          </Link>
        </div>

        {/* 4 System KPI Cards */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-slate-950/65 p-4">
            <div className="text-xs text-slate-400">Tài khoản học sinh</div>
            <div className="font-mono-num mt-1 text-2xl font-extrabold text-white">
              {studentAccounts.length}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/65 p-4">
            <div className="text-xs text-slate-400">Góp ý (Đánh giá TB)</div>
            <div className="font-mono-num mt-1 text-2xl font-extrabold text-amber-300">
              {feedbacks.length} <span className="text-sm text-slate-400">({avgRating}★)</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/65 p-4">
            <div className="text-xs text-slate-400">Bài viết Cộng đồng</div>
            <div className="font-mono-num mt-1 text-2xl font-extrabold text-cyan-300">
              {posts.length}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/65 p-4">
            <div className="text-xs text-slate-400">Kho Bài giảng</div>
            <div className="font-mono-num mt-1 text-2xl font-extrabold text-emerald-300">
              {STUDY_LESSONS.length + customLessons.length}
            </div>
          </div>
        </div>
      </section>

      {/* Admin Navigation Tabs */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-slate-950/75 p-1.5 sm:grid-cols-4">
        {(
          [
            { key: 'accounts', label: `Tài khoản (${studentAccounts.length})`, icon: Users },
            {
              key: 'feedback',
              label: `Góp ý (${feedbacks.length})${newFeedbackCount > 0 ? ` • ${newFeedbackCount} mới` : ''}`,
              icon: MessageSquareHeart,
            },
            { key: 'community', label: `Cộng đồng (${posts.length})`, icon: BookOpen },
            { key: 'system', label: 'Thông báo & Học liệu', icon: Megaphone },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold transition ${
                active
                  ? 'bg-gradient-to-r from-rose-600 to-violet-600 text-white shadow'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: ACCOUNTS & GRANTS */}
      {activeTab === 'accounts' && (
        <section className="arcane-panel rounded-3xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-1 flex-wrap items-center gap-2">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm học sinh theo tên hoặc email..."
                  className="w-full rounded-xl border border-white/15 bg-slate-950/80 py-2 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-1">
                {(['ALL', 10, 11, 12] as const).map((g) => (
                  <button
                    key={String(g)}
                    type="button"
                    onClick={() => setGradeFilter(g)}
                    className={`rounded-xl px-3 py-2 text-xs font-bold ${
                      gradeFilter === g
                        ? 'bg-cyan-400 text-slate-950'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {g === 'ALL' ? 'Tất cả' : `Lớp ${g}`}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowCreateForm((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-extrabold text-white hover:brightness-110"
            >
              <UserPlus className="h-4 w-4" />
              {showCreateForm ? 'Đóng biểu mẫu' : 'Tạo nhanh Tài khoản Học sinh'}
            </button>
          </div>

          {/* Inline Create Student Form */}
          {showCreateForm && (
            <form
              onSubmit={handleCreateStudent}
              className="mt-4 rounded-2xl border border-cyan-400/35 bg-cyan-950/15 p-4"
            >
              <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                Cấp tài khoản học sinh mới
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                <input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Họ và tên học sinh"
                  className="rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-xs text-white"
                />
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="Email đăng nhập"
                  className="rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Mật khẩu (≥ 6 ký tự)"
                  className="rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-xs text-white"
                />
                <select
                  value={newGrade}
                  onChange={(e) => setNewGrade(Number(e.target.value) as 10 | 11 | 12)}
                  className="rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-xs font-semibold text-white"
                >
                  <option value={10}>Khối Lớp 10</option>
                  <option value={11}>Khối Lớp 11</option>
                  <option value={12}>Khối Lớp 12</option>
                </select>
                <select
                  value={newTextbook}
                  onChange={(e) => setNewTextbook(e.target.value as 'kntt' | 'ctst' | 'cd')}
                  className="rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-xs font-semibold text-white"
                >
                  <option value="kntt">SGK Kết nối tri thức</option>
                  <option value="ctst">SGK Chân trời sáng tạo</option>
                  <option value="cd">SGK Cánh diều</option>
                </select>
              </div>
              {createError && <p className="mt-2 text-xs font-semibold text-rose-300">{createError}</p>}
              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-400"
                >
                  Xác nhận tạo tài khoản
                </button>
              </div>
            </form>
          )}

          {/* Student List */}
          <div className="mt-5 space-y-3">
            {filteredStudents.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-6 text-center text-xs text-slate-400">
                Chưa có tài khoản học sinh nào khớp bộ lọc. Bạn có thể bấm{' '}
                <strong className="text-cyan-300">“Tạo nhanh Tài khoản Học sinh”</strong> ở trên hoặc đợi học sinh tự đăng ký tại <code>/register</code>.
              </div>
            ) : (
              filteredStudents.map(renderAccountCard)
            )}
          </div>
        </section>
      )}

      {/* TAB 2: FEEDBACK MANAGEMENT */}
      {activeTab === 'feedback' && (
        <section className="arcane-panel rounded-3xl p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-extrabold text-white">
              Toàn bộ Góp ý & Đánh giá từ Người dùng
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'NEW', 'REVIEWING', 'DONE'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFbFilter(st)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                    fbFilter === st
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {st === 'ALL'
                    ? 'Tất cả'
                    : FEEDBACK_STATUS_LABELS[st].label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredFeedbacks.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-6 text-center text-xs text-slate-400">
                Không có góp ý nào trong nhóm này.
              </div>
            ) : (
              filteredFeedbacks.map((fb) => {
                const stMeta = FEEDBACK_STATUS_LABELS[fb.status];
                const draft = replyDrafts[fb.id] ?? fb.adminReply ?? '';
                return (
                  <div
                    key={fb.id}
                    className="rounded-2xl border border-white/10 bg-slate-950/65 p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold ${stMeta.cls}`}
                          >
                            {stMeta.label}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-xs font-bold text-amber-300">
                            {Array.from({ length: fb.rating }).map((_, idx) => (
                              <Star key={idx} className="h-3.5 w-3.5 fill-amber-300" />
                            ))}
                          </span>
                          <span className="text-xs text-slate-400">
                            {fb.authorName} ({fb.authorEmail})
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-base font-bold text-white">
                          {fb.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">{fb.message}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => deleteFeedback(fb.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-rose-400/35 bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-200 hover:bg-rose-500/25"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Xóa góp ý
                      </button>
                    </div>

                    {/* Status Switcher + Reply Box */}
                    <div className="mt-4 space-y-2.5 border-t border-white/10 pt-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-slate-400">Đổi trạng thái:</span>
                        {(['NEW', 'REVIEWING', 'DONE'] as const).map((statusOption) => (
                          <button
                            key={statusOption}
                            type="button"
                            onClick={() => updateFeedbackStatus(fb.id, statusOption)}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                              fb.status === statusOption
                                ? 'bg-cyan-400 text-slate-950'
                                : 'bg-white/5 text-slate-300 hover:bg-white/10'
                            }`}
                          >
                            {FEEDBACK_STATUS_LABELS[statusOption].label}
                          </button>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <input
                          value={draft}
                          onChange={(e) =>
                            setReplyDrafts((prev) => ({ ...prev, [fb.id]: e.target.value }))
                          }
                          placeholder="Nhập phản hồi chính thức từ Quản trị viên..."
                          className="flex-1 rounded-xl border border-white/15 bg-slate-900 px-3 py-2 text-xs text-white placeholder:text-slate-500"
                        />
                        <button
                          type="button"
                          disabled={!draft.trim()}
                          onClick={() => replyFeedback(fb.id, draft)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-500 disabled:opacity-40"
                        >
                          <Send className="h-3.5 w-3.5" />
                          Gửi phản hồi
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      )}

      {/* TAB 3: COMMUNITY MODERATION */}
      {activeTab === 'community' && (
        <section className="arcane-panel rounded-3xl p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold text-white">
              Kiểm duyệt Bài đăng & Bình luận Cộng đồng
            </h2>
            <Link
              href="/community"
              className="text-xs font-bold text-cyan-300 hover:underline"
            >
              Mở trang Cộng đồng →
            </Link>
          </div>

          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="rounded-2xl border border-white/10 bg-slate-950/65 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="text-[11px] text-slate-400">
                      <strong className="text-cyan-200">{post.authorName}</strong> ({post.authorEmail}) • Lớp {post.gradeLevel} • {post.likedByEmails.length} hữu ích • {post.comments.length} bình luận
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-white">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{post.content}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deletePost(post.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-400/35 bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-200 hover:bg-rose-500/25"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Xóa bài
                  </button>
                </div>

                {post.comments.length > 0 && (
                  <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      Bình luận ({post.comments.length})
                    </div>
                    {post.comments.map((cmt) => (
                      <div
                        key={cmt.id}
                        className="flex items-center justify-between gap-3 rounded-xl bg-slate-900/70 px-3 py-2 text-xs"
                      >
                        <div>
                          <strong className="text-violet-200">{cmt.authorName}: </strong>
                          <span className="text-slate-300">{cmt.content}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteComment(post.id, cmt.id)}
                          className="shrink-0 text-[11px] font-bold text-rose-300 hover:text-rose-200"
                        >
                          Xóa
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: SYSTEM ANNOUNCEMENT & CUSTOM LESSONS */}
      {activeTab === 'system' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="arcane-panel rounded-3xl p-6">
            <div className="flex items-center gap-2 text-base font-extrabold text-white">
              <Megaphone className="h-5 w-5 text-amber-300" />
              Thông báo Chung Toàn Hệ thống
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Nội dung đăng tại đây sẽ hiển thị ngay phía trên thanh điều hướng cho toàn bộ học sinh khi truy cập STUDYVERSE.
            </p>
            <textarea
              rows={3}
              value={announcementDraft}
              onChange={(e) => setAnnouncementDraft(e.target.value)}
              placeholder="VD: Đã cập nhật đủ 30 bài giảng Toán 10–12 (10 câu luyện tập/bài). Chúc các bạn ôn thi đạt kết quả cao!"
              className="mt-3 w-full rounded-2xl border border-white/15 bg-slate-950/80 p-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSystemAnnouncement(announcementDraft)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110"
              >
                <CheckCircle2 className="h-4 w-4" />
                Đăng / Cập nhật Thông báo
              </button>
              {systemAnnouncement && (
                <button
                  type="button"
                  onClick={() => {
                    setAnnouncementDraft('');
                    setSystemAnnouncement('');
                  }}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10"
                >
                  Tắt thông báo
                </button>
              )}
            </div>
          </section>

          <section className="arcane-panel rounded-3xl p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-base font-extrabold text-white">
                <BookOpen className="h-5 w-5 text-cyan-300" />
                Chuyên đề bổ sung từ Markdown ({customLessons.length})
              </div>
              <Link
                href="/generator"
                className="rounded-xl bg-violet-600/25 px-3 py-1.5 text-xs font-bold text-violet-200 ring-1 ring-violet-400/35 hover:bg-violet-600/40"
              >
                + Nạp tệp .md
              </Link>
            </div>
            <div className="mt-4 space-y-2.5">
              {customLessons.length === 0 ? (
                <p className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-xs text-slate-400">
                  Hiện có <strong>{STUDY_LESSONS.length} bài giảng gốc</strong> (10 bài/khối 10–12). Chưa có chuyên đề bổ sung từ tệp Markdown cá nhân.
                </p>
              ) : (
                customLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3.5"
                  >
                    <div>
                      <div className="text-xs font-bold text-white">{lesson.title}</div>
                      <div className="text-[11px] text-slate-400">
                        Toán Lớp {lesson.grade} • {lesson.exercises.length} câu hỏi
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteCustomLesson(lesson.id)}
                      className="rounded-lg border border-rose-400/35 bg-rose-500/15 px-2.5 py-1 text-xs font-bold text-rose-200 hover:bg-rose-500/25"
                    >
                      Xóa
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
