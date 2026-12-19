'use client';

import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Coins,
  Download,
  Eye,
  Globe,
  HelpCircle,
  Moon,
  Palette,
  RotateCcw,
  Settings,
  Shield,
  ShoppingBag,
  Sparkles,
  Sun,
  Target,
  Type,
} from 'lucide-react';
import { FontSizeMode, LanguageMode, ThemeMode, useSettingsStore } from '@/stores/settingsStore';
import { useGameStore } from '@/stores/gameStore';

const THEME_OPTIONS: {
  id: ThemeMode;
  title: string;
  desc: string;
  swatch: string;
  icon: typeof Moon;
}[] = [
  {
    id: 'dark',
    title: 'Tối Dịu mắt',
    desc: 'Phù hợp học buổi tối, giảm chói màn hình.',
    swatch: 'bg-[#0b0f1c] border-violet-400/50',
    icon: Moon,
  },
  {
    id: 'light',
    title: 'Sáng Học thuật',
    desc: 'Nền trắng rõ nét, lý tưởng ban ngày & trình chiếu.',
    swatch: 'bg-white border-slate-300',
    icon: Sun,
  },
  {
    id: 'soft',
    title: 'Sáng Kem (Paper)',
    desc: 'Tông giấy kem ấm, hạn chế mỏi mắt khi đọc lâu.',
    swatch: 'bg-[#f7f3ea] border-amber-300',
    icon: BookOpen,
  },
];

const FONT_SIZE_OPTIONS: { id: FontSizeMode; label: string; sample: string }[] = [
  { id: 'small', label: 'Gọn', sample: 'Aa' },
  { id: 'normal', label: 'Tiêu chuẩn', sample: 'Aa' },
  { id: 'large', label: 'Lớn dễ đọc', sample: 'Aa' },
];

export function SettingsView() {
  const {
    theme,
    fontSize,
    language,
    reduceMotion,
    focusMode,
    dailyGoalMinutes,
    setTheme,
    setFontSize,
    setLanguage,
    setReduceMotion,
    setFocusMode,
    setDailyGoalMinutes,
    resetDefaults,
  } = useSettingsStore();

  const {
    character,
    inventory,
    completedLessonIds,
    earnedBadges,
    setupCharacter,
    buyItem,
    openGuide,
  } = useGameStore();

  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const flashNotice = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(null), 2600);
  };

  const handleGradeSwitch = (gradeLevel: 10 | 11 | 12) => {
    setupCharacter({
      displayName: character.displayName,
      avatarId: character.avatarId,
      gradeLevel,
      textbookSlug: character.textbookSlug,
    });
    flashNotice(`Đã chuyển chương trình mặc định sang Lớp ${gradeLevel}.`);
  };

  const handleTextbookSwitch = (textbookSlug: 'kntt' | 'ctst' | 'cd') => {
    setupCharacter({
      displayName: character.displayName,
      avatarId: character.avatarId,
      gradeLevel: character.gradeLevel,
      textbookSlug,
    });
    flashNotice('Đã cập nhật bộ Sách giáo khoa.');
  };

  const handleExportProgress = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      platform: 'STUDYVERSE',
      profile: {
        displayName: character.displayName,
        gradeLevel: character.gradeLevel,
        textbookSlug: character.textbookSlug,
        level: character.level,
        totalXp: character.totalXp,
        gold: character.gold,
      },
      completedLessonIds,
      earnedBadgesCount: earnedBadges.length,
      settings: { theme, fontSize, language, reduceMotion, focusMode, dailyGoalMinutes },
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `studyverse-backup-lop${character.gradeLevel}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flashNotice('Đã tải xuống tệp sao lưu tiến độ học tập (.json).');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <section className="arcane-panel rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600/20 text-cyan-300 ring-1 ring-cyan-400/35">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-white">
                Cài đặt & Tùy chỉnh Trải nghiệm
              </h1>
              <p className="text-xs text-slate-400">
                Tùy biến giao diện sáng/tối, cỡ chữ, chế độ tập trung, khối lớp và tiện ích tự học theo thói quen của bạn.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              resetDefaults();
              flashNotice('Đã khôi phục toàn bộ cài đặt giao diện về mặc định.');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Khôi phục mặc định
          </button>
        </div>

        {savedNotice && (
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{savedNotice}</span>
          </div>
        )}
      </section>

      {/* 1. GIAO DIỆN & HIỂN THỊ */}
      <section className="arcane-panel rounded-3xl p-6">
        <div className="mb-4 flex items-center gap-2">
          <Palette className="h-5 w-5 text-cyan-300" />
          <h2 className="font-display text-lg font-extrabold text-white">
            1. Giao diện & Hiển thị
          </h2>
        </div>

        {/* Theme Picker */}
        <div>
          <div className="mb-2 text-xs font-bold text-slate-300">Chế độ màu nền</div>
          <div className="grid gap-3 sm:grid-cols-3">
            {THEME_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/15 ring-1 ring-cyan-400/40'
                      : 'border-white/10 bg-slate-950/60 hover:border-white/25'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div className={`h-7 w-12 rounded-lg border-2 ${opt.swatch}`} />
                    <Icon className={`h-4 w-4 ${active ? 'text-cyan-300' : 'text-slate-400'}`} />
                  </div>
                  <div className="mt-3 text-sm font-extrabold text-white">{opt.title}</div>
                  <div className="mt-0.5 text-xs text-slate-400">{opt.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Font Size + Language */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
              <Type className="h-4 w-4 text-violet-300" />
              Cỡ chữ đọc bài giảng & đề thi
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {FONT_SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFontSize(opt.id)}
                  className={`rounded-xl border py-2 text-xs font-bold transition ${
                    fontSize === opt.id
                      ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
              <Globe className="h-4 w-4 text-cyan-300" />
              Ngôn ngữ nhãn điều hướng
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'vi', label: 'Tiếng Việt' },
                  { id: 'bilingual', label: 'Song ngữ VI – EN' },
                ] as { id: LanguageMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  className={`rounded-xl border py-2 text-xs font-bold transition ${
                    language === opt.id
                      ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Toggle switches: Focus Mode & Reduce Motion */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setFocusMode(!focusMode)}
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-left transition hover:border-white/25"
          >
            <div className="flex items-start gap-2.5">
              <Eye className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
              <div>
                <div className="text-xs font-bold text-white">Chế độ Tập trung (Tối giản)</div>
                <div className="mt-0.5 text-[11px] text-slate-400">
                  Ẩn bớt chỉ số phụ trên thanh ngang khi học bài.
                </div>
              </div>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
                focusMode ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-slate-400'
              }`}
            >
              {focusMode ? 'ĐANG BẬT' : 'TẮT'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setReduceMotion(!reduceMotion)}
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-left transition hover:border-white/25"
          >
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
              <div>
                <div className="text-xs font-bold text-white">Giảm hiệu ứng & độ bóng</div>
                <div className="mt-0.5 text-[11px] text-slate-400">
                  Giúp trang chạy mượt hơn trên máy cấu hình thấp.
                </div>
              </div>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold ${
                reduceMotion ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-slate-400'
              }`}
            >
              {reduceMotion ? 'ĐANG BẬT' : 'TẮT'}
            </span>
          </button>
        </div>
      </section>

      {/* 2. MỤC TIÊU HỌC TẬP & CHƯƠNG TRÌNH */}
      <section className="arcane-panel rounded-3xl p-6">
        <div className="mb-4 flex items-center gap-2">
          <Target className="h-5 w-5 text-emerald-300" />
          <h2 className="font-display text-lg font-extrabold text-white">
            2. Mục tiêu Tự học & Chương trình đang theo
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="text-xs font-bold text-slate-300">Mục tiêu mỗi ngày</div>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              {([15, 30, 45, 60] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setDailyGoalMinutes(m)}
                  className={`rounded-xl py-1.5 text-xs font-bold ${
                    dailyGoalMinutes === m
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {m} phút
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="text-xs font-bold text-slate-300">Khối lớp mặc định</div>
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {([10, 11, 12] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleGradeSwitch(g)}
                  className={`rounded-xl py-2 text-xs font-bold ${
                    character.gradeLevel === g
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Lớp {g}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <div className="text-xs font-bold text-slate-300">Bộ Sách giáo khoa</div>
            <div className="mt-2.5 space-y-1.5">
              {(
                [
                  { slug: 'kntt', label: 'Kết nối tri thức' },
                  { slug: 'ctst', label: 'Chân trời sáng tạo' },
                  { slug: 'cd', label: 'Cánh diều' },
                ] as const
              ).map((tb) => (
                <button
                  key={tb.slug}
                  type="button"
                  onClick={() => handleTextbookSwitch(tb.slug)}
                  className={`w-full rounded-xl px-3 py-1.5 text-left text-xs font-bold ${
                    character.textbookSlug === tb.slug
                      ? 'bg-violet-600 text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ĐỔI HỌC CỤ HỖ TRỢ (Chuyển từ trang chính vào đây để trang chính gọn nhẹ) */}
      <section className="arcane-panel rounded-3xl p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-amber-300" />
            <h2 className="font-display text-lg font-extrabold text-white">
              3. Học cụ Hỗ trợ Đánh giá
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-300">
            <Coins className="h-3.5 w-3.5" />
            Hiện có: {character.gold} điểm tích lũy
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {inventory.map((item) => (
            <div
              key={item.code}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/60 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-sm font-bold text-white">
                    <Shield className="h-4 w-4 text-cyan-300" />
                    {item.name}
                  </span>
                  <span className="font-mono-num rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-cyan-200">
                    x{item.quantity}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.description}</p>
              </div>
              <button
                type="button"
                onClick={() => buyItem(item.code)}
                disabled={character.gold < item.priceGold}
                className="mt-3 w-full rounded-xl border border-amber-400/40 bg-amber-400/15 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-400/25 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Đổi thêm • {item.priceGold} điểm
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HỖ TRỢ & SAO LƯU DỮ LIỆU */}
      <section className="arcane-panel rounded-3xl p-6">
        <h2 className="font-display text-lg font-extrabold text-white">
          4. Tiện ích & Sao lưu Tiến độ
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openGuide}
            className="inline-flex items-center gap-2 rounded-xl border border-violet-400/35 bg-violet-500/15 px-4 py-2.5 text-xs font-bold text-violet-200 hover:bg-violet-500/25"
          >
            <HelpCircle className="h-4 w-4" />
            Mở lại Hướng dẫn Tân thủ (4 bước)
          </button>
          <button
            type="button"
            onClick={handleExportProgress}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-4 py-2.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25"
          >
            <Download className="h-4 w-4" />
            Xuất bản sao lưu tiến độ (.json)
          </button>
        </div>
      </section>
    </div>
  );
}
