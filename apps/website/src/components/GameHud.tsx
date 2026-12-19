'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BookOpen,
  Bot,
  Coins,
  Compass,
  Flame,
  LayoutDashboard,
  LogOut,
  MessageSquareHeart,
  ScrollText,
  Sparkles,
  Swords,
  Users,
  Wand2,
} from 'lucide-react';
import { QuestStatus, xpRequiredForLevel } from '@studyverse/shared';
import { useGameStore } from '@/stores/gameStore';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { href: '/world', label: 'Bản đồ', icon: Compass },
  { href: '/learn', label: 'Bài giảng', icon: BookOpen },
  { href: '/generator', label: 'Tự sinh đề', icon: Wand2 },
  { href: '/battle', label: 'Đánh giá', icon: Swords },
  { href: '/quests', label: 'Nhiệm vụ', icon: ScrollText },
  { href: '/community', label: 'Cộng đồng', icon: Users },
  { href: '/feedback', label: 'Góp ý', icon: MessageSquareHeart },
];

export function GameHud() {
  const pathname = usePathname();
  const router = useRouter();
  const { character, userRole, quests, openAura, logout, lastToast, clearToast } = useGameStore();
  const nextXp = xpRequiredForLevel(character.level);
  const xpPct = Math.min(100, Math.round((character.currentXp / nextXp) * 100));
  const claimableCount = quests.filter((q) => q.status === QuestStatus.COMPLETED).length;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090b14]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          {/* Brand + Character Mini HUD */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600/25 text-violet-300 ring-1 ring-violet-500/50">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-display text-base font-extrabold tracking-wide text-white">
                STUDY<span className="text-cyan-400">VERSE</span>
              </span>
            </Link>

            <div className="hidden h-6 w-px bg-white/10 md:block" />

            <div className="hidden items-center gap-3 md:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 text-[11px] font-extrabold text-slate-950">
                C.{character.level}
              </div>
              <div className="w-36">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-200">
                    {character.displayName}
                    {userRole === 'ADMIN' && (
                      <span className="rounded bg-rose-500/25 px-1.5 py-0.5 text-[9px] font-extrabold text-rose-200 ring-1 ring-rose-400/40">
                        QUẢN TRỊ
                      </span>
                    )}
                  </span>
                  <span className="font-mono-num text-violet-300">
                    {character.currentXp}/{nextXp} KN
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
                    style={{ width: `${xpPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Primary Game Navigation */}
          <nav className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href === '/dashboard' && pathname === '/hub');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-violet-600/25 text-white ring-1 ring-violet-400/50'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                  {item.href === '/quests' && claimableCount > 0 && (
                    <span className="ml-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-slate-950">
                      {claimableCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Resources + AURA Trigger */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 rounded-xl border border-amber-400/25 bg-amber-400/10 px-2.5 py-1.5 text-xs font-bold text-amber-300" title="Điểm tích lũy">
              <Coins className="h-3.5 w-3.5" />
              <span className="font-mono-num">{character.gold}</span>
            </div>
            <div className="hidden items-center gap-1 rounded-xl border border-orange-400/20 bg-orange-400/10 px-2.5 py-1.5 text-xs font-semibold text-orange-300 sm:flex" title="Chuỗi ngày học liên tiếp">
              <Flame className="h-3.5 w-3.5" />
              <span className="font-mono-num">{character.streakDays} ngày</span>
            </div>
            <button
              type="button"
              onClick={() => openAura()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400/15 px-3 py-1.5 text-xs font-bold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-400/25"
            >
              <Bot className="h-4 w-4" />
              <span>Trợ lý AI</span>
            </button>
            <button
              type="button"
              onClick={() => {
                logout();
                router.push('/login');
              }}
              title="Đăng xuất / Đổi tài khoản"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Đăng xuất"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Nav Bar */}
        <div className="flex items-center justify-start gap-1 overflow-x-auto border-t border-white/5 px-2 py-1.5 sm:justify-around xl:hidden">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href === '/dashboard' && pathname === '/hub');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex shrink-0 flex-col items-center gap-0.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-[10px] font-semibold ${
                  active ? 'text-cyan-300' : 'text-slate-400'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </header>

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
