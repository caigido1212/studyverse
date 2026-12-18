'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Lock, Mail, ShieldCheck, Sparkles, UserPlus } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';

interface AuthFormProps {
  mode: 'login' | 'register';
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { loginDemo, registerDemo } = useGameStore();
  const [email, setEmail] = useState(mode === 'login' ? 'scholar@studyverse.vn' : '');
  const [password, setPassword] = useState(mode === 'login' ? '••••••••' : '');
  const [error, setError] = useState<string | null>(null);

  const isLogin = mode === 'login';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Mật khẩu cần tối thiểu 6 ký tự.');
      return;
    }
    setError(null);

    if (isLogin) {
      loginDemo(email);
      router.push('/dashboard');
    } else {
      registerDemo(email);
      router.push('/onboarding');
    }
  };

  const handleQuickDemo = () => {
    loginDemo('scholar@studyverse.vn');
    router.push('/dashboard');
  };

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
            {isLogin ? 'Đăng nhập Học giả' : 'Tạo tài khoản Học giả'}
          </h1>
          <p className="mt-1.5 text-xs text-slate-400">
            {isLogin
              ? 'Tiếp tục hành trình chinh phục tri thức và Boss Battle.'
              : 'Khởi tạo tài khoản mới và tạo nhân vật Arcane Scholar của riêng bạn.'}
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
                placeholder="hocsinh@studyverse.vn"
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
                className="w-full rounded-xl border border-white/15 bg-slate-950/75 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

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
                Vào Dashboard
                <ArrowRight className="h-4 w-4" />
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" />
                Đăng ký & Tạo Nhân vật
              </>
            )}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-[11px] text-slate-500">
          <div className="h-px flex-1 bg-white/10" />
          <span>HOẶC DÙNG NHANH DEMO</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <button
          type="button"
          onClick={handleQuickDemo}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-cyan-400/35 bg-cyan-400/10 py-2.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/20"
        >
          <Sparkles className="h-4 w-4" />
          Đăng nhập nhanh tài khoản mẫu (Minh Khoa • Lv.2)
        </button>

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
