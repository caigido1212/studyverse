'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, BookOpen, Shield, Sparkles, Swords, Wand2 } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';

const AVATAR_PRESETS = [
  { id: 'scholar_arcane', name: 'Định hướng Đại số & Logic', desc: 'Tập trung tư duy suy luận & biến đổi biểu thức', icon: Wand2, accent: 'text-violet-300' },
  { id: 'scholar_knight', name: 'Định hướng Ôn thi Vững chắc', desc: 'Chú trọng nắm chắc kiến thức nền tảng', icon: Shield, accent: 'text-cyan-300' },
  { id: 'scholar_blade', name: 'Định hướng Giải nhanh Trắc nghiệm', desc: 'Tối ưu tốc độ và độ chính xác theo mạch', icon: Swords, accent: 'text-rose-300' },
  { id: 'scholar_sage', name: 'Định hướng Nghiên cứu Lý thuyết', desc: 'Đào sâu định lý, chứng minh và ứng dụng', icon: BookOpen, accent: 'text-amber-300' },
] as const;

const TEXTBOOKS = [
  { slug: 'kntt' as const, label: 'Kết nối tri thức với cuộc sống' },
  { slug: 'ctst' as const, label: 'Chân trời sáng tạo' },
  { slug: 'cd' as const, label: 'Cánh diều' },
];

export function OnboardingView() {
  const router = useRouter();
  const { userEmail, hasCharacter, character, setupCharacter } = useGameStore();
  const [displayName, setDisplayName] = useState(hasCharacter ? character.displayName : '');
  const [avatarId, setAvatarId] = useState<string>(character.avatarId || AVATAR_PRESETS[0].id);
  const [gradeLevel, setGradeLevel] = useState<10 | 11 | 12>(character.gradeLevel);
  const [textbookSlug, setTextbookSlug] = useState<'kntt' | 'ctst' | 'cd'>(character.textbookSlug);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDisplayName(hasCharacter ? character.displayName : '');
    setAvatarId(character.avatarId || AVATAR_PRESETS[0].id);
    setGradeLevel(character.gradeLevel);
    setTextbookSlug(character.textbookSlug);
  }, [hasCharacter, character.displayName, character.avatarId, character.gradeLevel, character.textbookSlug]);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (displayName.trim().length < 2) {
      setError('Vui lòng nhập tên nhân vật (tối thiểu 2 ký tự).');
      return;
    }

    setError(null);
    setupCharacter({
      displayName: displayName.trim(),
      avatarId,
      gradeLevel,
      textbookSlug,
    });
    router.push('/dashboard');
  };

  return (
    <div className="mx-auto max-w-3xl">
      <form onSubmit={handleConfirm} className="arcane-panel arcane-glow rounded-3xl p-6 sm:p-8">
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-3 py-1 text-xs font-bold text-violet-200 ring-1 ring-violet-400/35">
              <Sparkles className="h-3.5 w-3.5" />
              Thiết lập Hồ sơ Học tập
            </span>
            {userEmail && (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                Tài khoản: <strong className="text-cyan-300">{userEmail}</strong>
              </span>
            )}
          </div>
          <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
            {hasCharacter ? 'Cập nhật Hồ sơ Học tập' : 'Thiết lập Hồ sơ Học sinh'}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            {hasCharacter
              ? 'Điều chỉnh họ tên hiển thị, định hướng học tập, khối lớp hoặc bộ sách giáo khoa.'
              : 'Hồ sơ mới khởi đầu ở Cấp 1 (100 Độ bền • 20 Chỉ số Tư duy • 100 điểm tích lũy).'}
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-300">
              1. Họ tên hiển thị <span className="text-rose-400">*</span>
            </label>
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Nhập họ tên của bạn (VD: Nguyễn Gia Huy, Trần Thảo Vy...)"
              className="w-full rounded-xl border border-white/15 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-300">
              2. Chọn Định hướng Học tập
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              {AVATAR_PRESETS.map((preset) => {
                const Icon = preset.icon;
                const active = avatarId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setAvatarId(preset.id)}
                    className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? 'border-cyan-400 bg-cyan-500/15 text-white'
                        : 'border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      <Icon className={`h-5 w-5 ${preset.accent}`} />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{preset.name}</div>
                      <div className="text-xs text-slate-400">{preset.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-300">
                3. Khối lớp THPT
              </label>
              <div className="grid grid-cols-3 gap-2">
                {([10, 11, 12] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGradeLevel(g)}
                    className={`rounded-xl border py-2.5 text-sm font-bold transition ${
                      gradeLevel === g
                        ? 'border-violet-400 bg-violet-600/30 text-white'
                        : 'border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    Lớp {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-300">
                4. Bộ Sách giáo khoa
              </label>
              <select
                value={textbookSlug}
                onChange={(e) => setTextbookSlug(e.target.value as 'kntt' | 'ctst' | 'cd')}
                className="w-full rounded-xl border border-white/15 bg-slate-950/85 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                {TEXTBOOKS.map((tb) => (
                  <option key={tb.slug} value={tb.slug}>
                    {tb.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110"
        >
          {hasCharacter ? 'Lưu thay đổi & Quay lại Tổng quan' : 'Hoàn tất & Vào Trung tâm Học tập'}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
