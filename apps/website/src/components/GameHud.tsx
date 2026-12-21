'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BookOpen,
  Bot,
  Coins,
  Compass,
  Flame,
  Heart,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  MessageSquareHeart,
  Moon,
  ScrollText,
  Settings,
  ShieldAlert,
  Sparkles,
  Sun,
  Swords,
  Users,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import { QuestStatus, xpRequiredForLevel } from '@studyverse/shared';
import { useGameStore } from '@/stores/gameStore';
import { useCommunityStore } from '@/stores/communityStore';
import { useSettingsStore } from '@/stores/settingsStore';

const PRIMARY_NAV_ITEMS = [
  { href: '/dashboard', label: 'Tổng quan', en: 'Home', icon: LayoutDashboard },
  { href: '/world', label: 'Bản đồ', en: 'Map', icon: Compass },
  { href: '/learn', label: 'Bài giảng', en: 'Lessons', icon: BookOpen },
  { href: '/battle', label: 'Đánh giá', en: 'Assess', icon: Swords },
];

const EXTRA_NAV_ITEMS = [
  { href: '/generator', label: 'Tự sinh đề', desc: 'Sinh đề tham số ngẫu nhiên', icon: Wand2 },
  { href: '/quests', label: 'Nhiệm vụ', desc: 'Lộ trình & Nhiệm vụ liên chuyên đề', icon: ScrollText },
  { href: '/community', label: 'Cộng đồng', desc: 'Chia sẻ kiến thức & BXH Huy hiệu', icon: Users },
  { href: '/feedback', label: 'Góp ý', desc: 'Đánh giá & báo lỗi học liệu', icon: MessageSquareHeart },
  { href: '/settings', label: 'Cài đặt', desc: 'Giao diện Sáng/Tối, cỡ chữ & học cụ', icon: Settings },
];

export function GameHud() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const { character, userRole, quests, openAura, openGuide, logout, lastToast, clearToast } =
    useGameStore();
  const { systemAnnouncement } = useCommunityStore();
  const { theme, language, focusMode, toggleQuickTheme } = useSettingsStore();

  const nextXp = xpRequiredForLevel(character.level);
  const xpPct = Math.min(100, Math.round((character.currentXp / nextXp) * 100));
  const claimableCount = quests.filter((q) => q.status === QuestStatus.COMPLETED).length;

  const isRouteActive = (href: string) =>
    pathname === href || (href === '/dashboard' && pathname === '/hub');

  return (
    <>
      {systemAnnouncement && (
        <div className="border-b border-amber-400/30 bg-gradient-to-r from-amber-500/20 via-violet-600/20 to-cyan-500/20 px-4 py-2 text-center text-xs font-semibold text-amber-100">
          <div className="mx-auto flex max-w-6xl items-center justify-center gap-2">
            <Megaphone className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span>{systemAnnouncement}</span>
          </div>
        </div>
      )}

      {/* Thanh ngang tinh giản tối đa: Menu 3 gạch + Logo | 4 mục chính | Sáng/Tối + Trợ lý AI */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0f1c]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
          {/* Menu 3 gạch + Brand */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Mở menu điều hướng"
              title="Mở menu đầy đủ & hồ sơ"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-cyan-400/50 hover:bg-white/10 hover:text-white"
            >
              <Menu className="h-5 w-5" />
              {claimableCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[9px] font-extrabold text-slate-950">
                  {claimableCount}
                </span>
              )}
            </button>

            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-600/25 text-violet-300 ring-1 ring-violet-500/45">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-display text-base font-extrabold tracking-wide text-white">
                STUDY<span className="text-cyan-400">VERSE</span>
              </span>
            </Link>

            {userRole === 'ADMIN' && (
              <Link
                href="/admin"
                className="hidden rounded-lg bg-rose-500/20 px-2 py-0.5 text-[10px] font-extrabold text-rose-200 ring-1 ring-rose-400/40 hover:bg-rose-500/30 sm:inline-block"
              >
                QUẢN TRỊ
              </Link>
            )}
          </div>

          {/* 4 mục điều hướng cốt lõi */}
          <nav className="hidden items-center gap-1 md:flex">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-violet-600/20 text-white ring-1 ring-violet-400/45'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>
                    {item.label}
                    {language === 'bilingual' ? ` · ${item.en}` : ''}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Góc phải gọn nhẹ: Sáng/Tối + Trợ lý AI */}
          <div className="flex items-center gap-2">
            {!focusMode && (
              <span
                className="hidden items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-300 lg:inline-flex"
                title="Khối lớp hiện tại"
              >
                Lớp {character.gradeLevel}
              </span>
            )}
            <button
              type="button"
              onClick={toggleQuickTheme}
              title={theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
              aria-label="Đổi chế độ Sáng/Tối"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-violet-500" />}
            </button>
            <button
              type="button"
              onClick={() => openAura()}
              title="Trợ lý Học tập AI — Sắp ra mắt (Coming Soon)"
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-2.5 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-400/20"
            >
              <Bot className="h-4 w-4" />
              <span className="hidden sm:inline">Trợ lý AI</span>
              <span className="rounded-md bg-amber-400/20 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-amber-200">
                Sắp ra mắt
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Nav Bar tinh gọn (4 mục chính) */}
        <div className="grid grid-cols-4 border-t border-white/5 px-2 py-1.5 md:hidden">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-0.5 whitespace-nowrap rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                  active ? 'bg-violet-600/15 text-cyan-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </header>

      {/* Slide-out Navigation Drawer (Menu 3 gạch — nơi chứa hồ sơ chi tiết, công cụ & cài đặt) */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />

          <aside className="relative z-10 flex h-full w-80 max-w-[88vw] flex-col border-r border-white/10 bg-[#0c1020] p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <Link
                href="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-600/25 text-violet-300 ring-1 ring-violet-500/50">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="font-display text-base font-extrabold tracking-wide text-white">
                  STUDY<span className="text-cyan-400">VERSE</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Đóng menu"
                className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Hồ sơ & Chỉ số chi tiết (được chuyển gọn vào Menu để trang chính thông thoáng) */}
            <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/70 p-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-xs font-extrabold text-slate-950">
                  C.{character.level}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 truncate text-sm font-bold text-white">
                    <span className="truncate">{character.displayName}</span>
                    {userRole === 'ADMIN' && (
                      <span className="shrink-0 rounded bg-rose-500/25 px-1.5 py-0.5 text-[9px] font-extrabold text-rose-200">
                        QUẢN TRỊ
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Lớp {character.gradeLevel} • {character.currentXp}/{nextXp} điểm KN
                  </div>
                </div>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                  style={{ width: `${xpPct}%` }}
                />
              </div>

              {/* Chỉ số phụ gọn trong Menu */}
              <div className="mt-3 grid grid-cols-2 gap-1.5 text-[11px] font-semibold">
                <div className="flex items-center gap-1.5 rounded-lg bg-white/5 px-2 py-1 text-amber-300">
                  <Coins className="h-3.5 w-3.5" />
                  <span>{character.gold} điểm</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-white/5 px-2 py-1 text-orange-300">
                  <Flame className="h-3.5 w-3.5" />
                  <span>{character.streakDays} ngày</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-white/5 px-2 py-1 text-emerald-300">
                  <Heart className="h-3.5 w-3.5" />
                  <span>Độ bền {character.maxHp}</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-white/5 px-2 py-1 text-cyan-300">
                  <Zap className="h-3.5 w-3.5" />
                  <span>Tư duy {character.baseAtk}</span>
                </div>
              </div>
            </div>

            {/* Danh sách điều hướng */}
            <div className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1">
              {userRole === 'ADMIN' && (
                <div>
                  <div className="mb-1.5 px-2 text-[10px] font-extrabold uppercase tracking-wider text-rose-300">
                    Quản trị viên (Admin)
                  </div>
                  <Link
                    href="/admin"
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 transition ${
                      isRouteActive('/admin')
                        ? 'border-rose-400 bg-rose-500/20 text-white'
                        : 'border-rose-400/30 bg-rose-950/25 text-rose-100 hover:bg-rose-500/20'
                    }`}
                  >
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    <div>
                      <div className="text-sm font-extrabold leading-tight">Trung tâm Quản trị</div>
                      <div className="mt-0.5 text-[11px] text-rose-200/80">
                        Tài khoản, Cấp thưởng, Góp ý & Cộng đồng
                      </div>
                    </div>
                  </Link>
                </div>
              )}

              <div>
                <div className="mb-1.5 px-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Học tập chính
                </div>
                <div className="space-y-1">
                  {PRIMARY_NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = isRouteActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                          active
                            ? 'bg-violet-600/25 text-white ring-1 ring-violet-400/45'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 text-cyan-300" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1.5 px-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Tiện ích, Cộng đồng & Cài đặt
                </div>
                <div className="space-y-1">
                  {EXTRA_NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = isRouteActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-start justify-between gap-2 rounded-xl px-3 py-2 transition ${
                          active
                            ? 'bg-cyan-500/15 text-white ring-1 ring-cyan-400/45'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                          <div>
                            <div className="text-sm font-semibold leading-tight">{item.label}</div>
                            <div className="mt-0.5 text-[11px] text-slate-400">{item.desc}</div>
                          </div>
                        </div>
                        {item.href === '/quests' && claimableCount > 0 && (
                          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1.5 text-[10px] font-extrabold text-slate-950">
                            {claimableCount}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer actions inside Drawer */}
            <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openGuide();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/35 bg-violet-500/15 px-3 py-2 text-xs font-bold text-violet-200 hover:bg-violet-500/25"
              >
                <HelpCircle className="h-4 w-4" />
                Hướng dẫn & Lộ trình Tự học
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  logout();
                  router.push('/login');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/20"
              >
                <LogOut className="h-4 w-4" />
                Đăng xuất / Đổi tài khoản
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Reward / Event Toast */}
      {lastToast && (
        <div className="fixed bottom-5 right-5 z-40 max-w-sm rounded-2xl border border-violet-400/40 bg-[#151b34]/95 px-4 py-3 text-sm text-slate-100 shadow-2xl backdrop-blur-md">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
              <span>{lastToast}</span>
            </div>
            <button
              type="button"
              onClick={clearToast}
              className="text-xs text-slate-400 hover:text-white"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </>
  );
}
