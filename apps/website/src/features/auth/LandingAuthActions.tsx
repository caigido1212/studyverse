'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Compass, LayoutDashboard } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';

interface LandingAuthActionsProps {
  variant: 'header' | 'hero';
}

export function LandingAuthActions({ variant }: LandingAuthActionsProps) {
  const { isAuthenticated, hasCharacter, character, restoreSessionFromCookie } = useGameStore();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const sync = () => {
      restoreSessionFromCookie();
      setChecked(true);
    };

    if (useGameStore.persist.hasHydrated()) {
      sync();
      return;
    }

    const unsub = useGameStore.persist.onFinishHydration(sync);
    return () => unsub();
  }, [restoreSessionFromCookie]);

  const signedIn = checked && isAuthenticated;
  const targetHref = hasCharacter ? '/dashboard' : '/onboarding';

  if (variant === 'header') {
    if (signedIn) {
      return (
        <div className="flex items-center gap-3">
          <Link
            href="/world"
            className="hidden text-sm font-medium text-slate-300 hover:text-white md:inline-block"
          >
            Bản đồ
          </Link>
          <Link
            href={targetHref}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-sm font-bold text-white transition hover:brightness-110"
          >
            <LayoutDashboard className="h-4 w-4" />
            {hasCharacter ? `Vào Tổng quan (${character.displayName})` : 'Tiếp tục thiết lập Hồ sơ'}
          </Link>
        </div>
      );
    }

    return (
      <div className="flex items-center gap-3">
        <Link
          href="/login"
          className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
        >
          Đăng nhập
        </Link>
        <Link
          href="/register"
          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
        >
          Đăng ký
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  // Hero CTA
  if (signedIn) {
    return (
      <div className="mt-8 flex flex-wrap items-center gap-3.5">
        <Link
          href={targetHref}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/30 transition hover:brightness-110"
        >
          <LayoutDashboard className="h-4 w-4" />
          {hasCharacter
            ? `Tiếp tục học tập — ${character.displayName}`
            : 'Hoàn tất thiết lập Hồ sơ'}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/world"
          className="inline-flex items-center gap-2 rounded-2xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-3.5 text-sm font-bold text-cyan-200 transition hover:bg-cyan-500/25"
        >
          <Compass className="h-4 w-4" />
          Mở Bản đồ Kiến thức
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3.5">
      <Link
        href="/register"
        className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/30 transition hover:brightness-110"
      >
        Đăng ký Tài khoản Học tập
        <ArrowRight className="h-4 w-4" />
      </Link>
      <Link
        href="/login"
        className="inline-flex items-center gap-2 rounded-2xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-3.5 text-sm font-bold text-cyan-200 transition hover:bg-cyan-500/25"
      >
        <Compass className="h-4 w-4" />
        Đăng nhập
      </Link>
    </div>
  );
}
