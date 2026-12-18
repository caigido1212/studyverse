'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Lock, Mail, ShieldCheck, Sparkles, UserPlus } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';

interface AuthFormProps {
  mode: 'login' | 'register';
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { loginAccount, registerAccount, restoreSessionFromCookie } = useGameStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [checkingCookie, setCheckingCookie] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isLogin = mode === 'login';

  // Nếu đã có cookie phiên hợp lệ -> tự động vào thẳng Dashboard (không bắt đăng nhập lại)
  useEffect(() => {
    const checkExistingSession = () => {
      const restored = restoreSessionFromCookie();
      if (restored) {
        const { hasCharacter } = useGameStore.getState();
        router.replace(hasCharacter ? '/dashboard' : '/onboarding');
        return;
      }
      setCheckingCookie(false);
    };

    if (useGameStore.persist.hasHydrated()) {
      checkExistingSession();
      return;
    }

    const unsub = useGameStore.persist.onFinishHydration(() => {
      checkExistingSession();
    });
    return () => unsub();
  }, [restoreSessionFromCookie, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLogin && password !== confirmPassword) {
      setError('Mật khẩu nhập lại chưa khớp.');
      return;
    }

    const result = isLogin
      ? loginAccount(email, password, rememberMe)
      : registerAccount(email, password, rememberMe);

    if (!result.ok) {
      setError(result.error ?? 'Không thể xác thực tài khoản.');
      return;
    }

    setError(null);
    router.push(result.needsOnboarding ? '/onboarding' : '/dashboard');
  };

  if (checkingCookie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 text-slate-300">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/25 text-violet-300 ring-1 ring-violet-400/40">
          <Sparkles className="h-6 w-6 animate-pulse" />
        </div>
        <p className="text-sm font-medium">Đang kiểm tra phiên đăng nhập...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <Link href="/" className="mb-8 flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/25 text-violet-300 ring-1 ring-violet-500/50">
          <Sparkles className="h-5 w-5" />
        </div>
        <span className="font-display text-xl font-extrabold tracking-wide text-white">
          STUDY<span className="text-cyan-400">VERSE</span>
        </span>
      </Link>

      <div className="arcane-panel arcane-glow w-full max-w-md rounded-3xl p-7 sm:p-8">
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-bold text-cyan-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            Cổng vào Thế giới Aetheria
          </span>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-white">
            {isLogin ? 'Đăng nhập Học giả' : 'Tạo tài khoản Học giả mới'}
          </h1>
          <p className="mt-1.5 text-xs text-slate-400">
            {isLogin
              ? 'Nhập email và mật khẩu tài khoản của bạn để tiếp tục hành trình.'
              : 'Tài khoản mới bắt đầu từ Level 1 — bạn sẽ tự đặt tên nhân vật ở bước tiếp theo.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">Email</label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ban@email.com"
                autoComplete="email"
                className="w-full rounded-xl border border-white/15 bg-slate-950/75 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">Mật khẩu</label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 6 ký tự"
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                className="w-full rounded-xl border border-white/15 bg-slate-950/75 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                Nhập lại mật khẩu
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Nhập lại mật khẩu"
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-white/15 bg-slate-950/75 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>
          )}

          <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-300 select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-slate-950 accent-cyan-400"
            />
            <span>Ghi nhớ đăng nhập (lưu Cookie 30 ngày)</span>
          </label>

          {error && (
            <div className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110"
          >
            {isLogin ? (
              <>
                Đăng nhập
                <ArrowRight className="h-4 w-4" />
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" />
                Tạo tài khoản & Đặt tên Nhân vật
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-slate-400">
          {isLogin ? (
            <>
              Chưa có tài khoản?{' '}
              <Link href="/register" className="font-bold text-cyan-300 hover:underline">
                Đăng ký ngay
              </Link>
            </>
          ) : (
            <>
              Đã có tài khoản?{' '}
              <Link href="/login" className="font-bold text-cyan-300 hover:underline">
                Đăng nhập
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
