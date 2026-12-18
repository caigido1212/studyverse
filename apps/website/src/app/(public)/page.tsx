import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Compass,
  Shield,
  Sparkles,
  Swords,
  Trophy,
} from 'lucide-react';
import { WORLD_REALMS } from '@/lib/sampleWorld';
import { NodeStatus } from '@studyverse/shared';

const PILLARS = [
  {
    icon: Compass,
    title: 'Explore — Khám phá Aetheria',
    desc: 'Bản đồ 2D tương tác kết nối các vùng đất tri thức. Mở khóa khu vực theo năng lực thực tế thay vì chỉ bấm xem bài.',
    color: 'text-cyan-300',
  },
  {
    icon: BookOpen,
    title: 'Learn — Codex Tri Thức',
    desc: 'Lý thuyết ngắn gọn chuẩn GDPT 2018, công thức KaTeX sắc nét và Micro-Checkpoints tích hợp trực tiếp vào hành trình.',
    color: 'text-violet-300',
  },
  {
    icon: Swords,
    title: 'Play — Tactical Boss Battle',
    desc: 'Đấu trí theo lượt với Strike, Overdrive, Guard Scan, thanh Focus và cơ chế phá Khiên Hỗn Loạn — không phải trắc nghiệm bọc skin.',
    color: 'text-rose-300',
  },
  {
    icon: Bot,
    title: 'Evolve — Đồng hành cùng AURA',
    desc: 'AI Tutor Socratic phân tích lỗ hổng kiến thức sau mỗi trận đấu, gợi mở tư duy và tuyệt đối không tiết lộ đáp án khi đang thi.',
    color: 'text-amber-300',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Top Bar */}
      <header className="border-b border-white/10 bg-[#090b14]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600/25 text-violet-300 ring-1 ring-violet-500/50">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="font-display text-lg font-bold tracking-wide text-white">
              STUDY<span className="text-cyan-400">VERSE</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/world"
              className="hidden text-sm font-medium text-slate-300 hover:text-white md:inline-block"
            >
              Bản đồ
            </Link>
            <Link
              href="/dashboard"
              className="hidden text-sm font-medium text-slate-300 hover:text-white sm:inline-block"
            >
              Dashboard
            </Link>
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
        </div>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-14 md:pt-20">
        <section className="relative overflow-hidden rounded-3xl border border-violet-400/25 bg-gradient-to-br from-[#141935] via-[#0e1226] to-[#0a0d1c] p-8 md:p-14 arcane-glow">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-200">
              <Shield className="h-3.5 w-3.5" />
              Web RPG Học tập cho Học sinh THPT (Lớp 10 – 12) • Prototype từ Blueprint
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
              Học tập không phải là làm bài tập.{' '}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
                Đó là một cuộc phiêu lưu RPG.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              Bước vào thế giới <strong className="text-white">Aetheria</strong> trong vai{' '}
              <em>Arcane Scholar</em>. Mỗi định lý hiểu được trở thành kỹ năng chiến đấu, mỗi chương
              học là một vùng đất cần thanh tẩy, và mỗi Boss bị hạ gục là minh chứng cho mức độ làm
              chủ kiến thức của bạn.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-600/30 transition hover:brightness-110"
              >
                Đăng nhập & Vào Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/battle"
                className="inline-flex items-center gap-2 rounded-2xl border border-rose-400/40 bg-rose-500/15 px-5 py-3.5 text-sm font-bold text-rose-200 transition hover:bg-rose-500/25"
              >
                <Swords className="h-4 w-4" />
                Chơi thử Boss Battle ngay
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                <Compass className="h-4 w-4 text-cyan-300" />
                Mở Dashboard Demo
              </Link>
            </div>
          </div>
        </section>

        {/* 4 Core Pillars */}
        <section className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                Core Gameplay Philosophy
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Learn • Play • Explore • Evolve
              </h2>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="arcane-panel rounded-2xl p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                    <Icon className={`h-5 w-5 ${item.color}`} />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Preview of Realms */}
        <section className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-violet-300">
                Thế giới Aetheria (Data-Driven Realms)
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Các Vùng đất Tri thức sẵn sàng mở rộng đa khối & đa SGK
              </h2>
            </div>
            <Link
              href="/world"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
            >
              Mở Bản đồ tương tác
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {WORLD_REALMS.map((realm) => {
              const unlocked = realm.status === NodeStatus.UNLOCKED;
              return (
                <div
                  key={realm.slug}
                  className={`arcane-panel flex flex-col justify-between rounded-2xl p-4 transition ${
                    unlocked ? 'hover:border-cyan-400/40' : 'opacity-70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: realm.accentHex }}
                      />
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          unlocked
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-slate-700/70 text-slate-400'
                        }`}
                      >
                        {unlocked ? 'ĐÃ MỞ KHÓA' : 'PHONG ẤN'}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-white">
                      {realm.realmName}
                    </h3>
                    <p className="text-xs font-semibold text-cyan-300">{realm.subjectName}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{realm.tagline}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3 text-[11px] text-slate-400">
                    <Trophy className="h-3.5 w-3.5 text-amber-400" />
                    <span className="truncate">{realm.bossName}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
