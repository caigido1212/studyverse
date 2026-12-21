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
import { LandingAuthActions } from '@/features/auth/LandingAuthActions';
import { NodeStatus } from '@studyverse/shared';

const PILLARS = [
  {
    icon: Compass,
    title: 'Bản đồ Kiến thức Đa Khối',
    desc: 'Hệ thống hóa chương trình từ Lớp 6 đến Lớp 12 theo từng phân khu môn học, theo dõi mức độ nắm vững kiến thức thực tế.',
    color: 'text-cyan-300',
  },
  {
    icon: BookOpen,
    title: 'Bài giảng Chuẩn hóa GDPT 2018',
    desc: 'Lý thuyết cô đọng, hiển thị công thức Toán học chuẩn KaTeX cùng hệ thống câu hỏi củng cố ngay trong bài.',
    color: 'text-violet-300',
  },
  {
    icon: Swords,
    title: 'Đánh giá Định kỳ & Ôn tập Liên tục',
    desc: 'Luyện tập theo 4 kỳ kiểm tra (Giữa kỳ I → Cuối kỳ II), tích lũy Huy hiệu thành tích và chế độ ôn tập liên tục không giới hạn.',
    color: 'text-rose-300',
  },
  {
    icon: Bot,
    title: 'Trợ lý Học tập AI Gợi mở',
    desc: 'Đang phát triển cho Giai đoạn 2: phân tích lỗ hổng kiến thức, gợi mở tư duy từng bước và bảo mật đáp án khi đang thi.',
    color: 'text-amber-300',
    comingSoon: true,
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
          <LandingAuthActions variant="header" />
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
              Nền tảng Học tập Tương tác dành cho Học sinh Phổ thông (Chương trình GDPT 2018)
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
              Học tập có lộ trình rõ ràng,{' '}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
                tương tác và đo lường năng lực thực chất.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              <strong className="text-white">STUDYVERSE</strong> kết hợp phương pháp sư phạm chuẩn
              hóa với hệ thống bản đồ kiến thức trực quan, bài đánh giá 4 học kỳ, huy hiệu thành
              tích và cộng đồng trao đổi học thuật dành cho học sinh THPT Việt Nam.
            </p>

            <LandingAuthActions variant="hero" />
          </div>
        </section>

        {/* 4 Core Pillars */}
        <section className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                Phương pháp Học tập Cốt lõi
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Học lý thuyết • Thực hành • Đánh giá • Tiến bộ
              </h2>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="arcane-panel rounded-2xl p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                      <Icon className={`h-5 w-5 ${item.color}`} />
                    </div>
                    {'comingSoon' in item && item.comingSoon && (
                      <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-200 ring-1 ring-amber-400/40">
                        Sắp ra mắt
                      </span>
                    )}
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
                Cấu trúc Phân khu Học thuật
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Phân khu Kiến thức theo Môn học & Khối lớp (Lớp 6 – 12)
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
                        {unlocked ? 'ĐANG MỞ' : 'SẮP RA MẮT'}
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
