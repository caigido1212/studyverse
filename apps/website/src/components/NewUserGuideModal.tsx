'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Compass,
  Lightbulb,
  ListChecks,
  Menu,
  SkipForward,
  Sparkles,
  Swords,
  Target,
  TrendingUp,
  Users,
  Wand2,
  X,
} from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';

interface GuideStep {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: typeof Compass;
}

const GUIDE_STEPS: GuideStep[] = [
  {
    id: 'interface',
    badge: 'Bước 1 / 4 • Làm quen Giao diện',
    title: 'Cách điều hướng & tương tác nhanh trên STUDYVERSE',
    subtitle: 'Hiểu rõ bố cục thanh ngang tinh gọn, Menu 3 gạch và các chỉ số học tập cá nhân.',
    icon: Menu,
  },
  {
    id: 'practice',
    badge: 'Bước 2 / 4 • Hướng dẫn Tự học & Làm bài',
    title: 'Quy trình 3 bước làm chủ mỗi bài giảng & 10 câu luyện tập',
    subtitle: 'Kết hợp đọc lý thuyết chuẩn KaTeX, tự nháp ví dụ và luyện tập phân hóa 4 Dễ · 4 Trung bình · 2 Khó.',
    icon: BookOpen,
  },
  {
    id: 'assessment',
    badge: 'Bước 3 / 4 • Đánh giá & Khắc phục Lỗ hổng',
    title: 'Chinh phục 4 Kỳ Đánh giá Định kỳ & Săn Huy hiệu',
    subtitle: 'Biết chính xác điểm yếu kiến thức sau mỗi kỳ kiểm tra để ôn đúng trọng tâm.',
    icon: Swords,
  },
  {
    id: 'roadmap',
    badge: 'Bước 4 / 4 • Định hướng Lâu dài',
    title: 'Chiến lược tự học bền vững suốt 3 năm THPT (Lớp 10 → 12)',
    subtitle: 'Duy trì nhịp tự học khoa học hằng ngày, hằng tuần và đồng hành cùng Cộng đồng học thuật.',
    icon: TrendingUp,
  },
];

export function NewUserGuideModal() {
  const router = useRouter();
  const { character, guideOpen, closeGuide, completeGuide } = useGameStore();
  const [stepIndex, setStepIndex] = useState(0);

  if (!guideOpen) return null;

  const step = GUIDE_STEPS[stepIndex];
  const StepIcon = step.icon;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === GUIDE_STEPS.length - 1;

  const handleSkip = () => {
    setStepIndex(0);
    closeGuide();
  };

  const handleFinish = (targetPath?: string) => {
    setStepIndex(0);
    completeGuide();
    if (targetPath) {
      router.push(targetPath);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Hướng dẫn sử dụng STUDYVERSE cho người mới"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        onClick={handleSkip}
      />

      {/* Modal Container */}
      <div className="arcane-panel arcane-glow relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-cyan-400/35 bg-[#0c1122] shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-slate-950/60 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-300">
                Cẩm nang Tân thủ • Xin chào {character.displayName}
              </div>
              <div className="text-xs text-slate-400">
                Khối {character.gradeLevel} • Bạn có thể bỏ qua và xem lại bất cứ lúc nào trong Menu 3 gạch (☰)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <SkipForward className="h-3.5 w-3.5" />
              Bỏ qua
            </button>
            <button
              type="button"
              onClick={handleSkip}
              aria-label="Đóng hướng dẫn"
              className="rounded-xl border border-white/10 bg-white/5 p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Stepper Progress Bar */}
        <div className="grid grid-cols-4 gap-2 border-b border-white/5 bg-slate-950/40 px-5 py-3 sm:px-6">
          {GUIDE_STEPS.map((s, idx) => {
            const active = idx === stepIndex;
            const passed = idx < stepIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStepIndex(idx)}
                className="group text-left"
              >
                <div
                  className={`h-1.5 w-full rounded-full transition ${
                    active
                      ? 'bg-gradient-to-r from-violet-500 to-cyan-400'
                      : passed
                        ? 'bg-emerald-400/70'
                        : 'bg-slate-800 group-hover:bg-slate-700'
                  }`}
                />
                <div
                  className={`mt-1.5 truncate text-[10px] font-bold ${
                    active ? 'text-cyan-300' : passed ? 'text-emerald-300' : 'text-slate-500'
                  }`}
                >
                  {idx + 1}. {idx === 0 ? 'Giao diện' : idx === 1 ? 'Làm bài' : idx === 2 ? 'Đánh giá' : 'Định hướng'}
                </div>
              </button>
            );
          })}
        </div>

        {/* Step Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          <div className="mb-4 flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-600/20 text-cyan-300 ring-1 ring-cyan-400/35">
              <StepIcon className="h-5 w-5" />
            </div>
            <div>
              <span className="inline-block rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-bold text-violet-200 ring-1 ring-violet-400/30">
                {step.badge}
              </span>
              <h2 className="mt-1.5 font-display text-lg font-extrabold text-white sm:text-xl">
                {step.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">{step.subtitle}</p>
            </div>
          </div>

          {/* STEP 1: INTERFACE & NAVIGATION */}
          {stepIndex === 0 && (
            <div className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-cyan-400/25 bg-cyan-950/20 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-cyan-200">
                    <Compass className="h-4 w-4" />
                    Thanh ngang 4 mục cốt lõi
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300">
                    <li>• <strong className="text-white">Tổng quan:</strong> Xem cấp độ, điểm tích lũy, chuỗi ngày học và huy hiệu.</li>
                    <li>• <strong className="text-white">Bản đồ:</strong> Chọn khối lớp (6–12) & phân khu môn học đang mở.</li>
                    <li>• <strong className="text-white">Bài giảng:</strong> Đọc đủ 10 bài/khối (HK1–HK2) và làm bài luyện tập.</li>
                    <li>• <strong className="text-white">Đánh giá:</strong> Thi 4 kỳ định kỳ, nâng cao và ôn tập liên tục.</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-violet-400/25 bg-violet-950/20 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-violet-200">
                    <Menu className="h-4 w-4" />
                    Menu 3 gạch (☰) cạnh logo
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Bấm nút <strong className="text-white">☰</strong> ở góc trên bên trái cạnh logo <strong className="text-cyan-300">STUDYVERSE</strong> để mở nhanh các công cụ mở rộng:
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-slate-300">
                    <li>• <strong className="text-white">Tự sinh đề:</strong> Tạo đề trắc nghiệm tham số ngẫu nhiên mới.</li>
                    <li>• <strong className="text-white">Nhiệm vụ:</strong> Nhận điểm thưởng & chọn Nhiệm vụ liên chuyên đề.</li>
                    <li>• <strong className="text-white">Cộng đồng & Góp ý:</strong> Chia sẻ kiến thức, xem BXH Huy hiệu.</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  <Bot className="h-4 w-4" />
                  Góc phải trên cùng: Giao diện Sáng/Tối & Trợ lý AI (Sắp ra mắt)
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Bạn có thể chuyển nhanh chế độ <strong className="text-white">Sáng / Tối</strong> ngay góc phải. Tính năng <strong className="text-amber-200">Trợ lý Học tập AI</strong> đang được hoàn thiện cho Giai đoạn 2 (Coming Soon); trong lúc này, mọi bài tập đều đã có sẵn nút <strong>Xem gợi ý</strong> và <strong>Lời giải chi tiết</strong>.
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: HOW TO STUDY & PRACTICE */}
          {stepIndex === 1 && (
            <div className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/20 text-xs font-extrabold text-violet-200">
                    1
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">Đọc Lý thuyết & Ví dụ</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Mỗi khối Toán 10, 11, 12 có đủ <strong className="text-cyan-200">10 bài giảng HK1–HK2</strong>. Hãy tự nháp <strong className="text-white">3 ví dụ minh họa</strong> trước khi bấm <em>“Xem lời giải từng bước”</em>.
                  </p>
                </div>

                <div className="rounded-2xl border border-cyan-400/30 bg-cyan-950/20 p-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 text-xs font-extrabold text-cyan-200">
                    2
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">Luyện 10 câu phân hóa</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Chuyển sang tab <strong className="text-cyan-200">Luyện tập</strong> ngay trong bài gồm đúng:
                    <span className="mt-1.5 flex flex-wrap gap-1">
                      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-200">4 Dễ</span>
                      <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-200">4 Trung bình</span>
                      <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-200">2 Khó</span>
                    </span>
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 text-xs font-extrabold text-emerald-200">
                    3
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">Gợi ý & Chấm điểm ngay</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Bấm <strong className="text-amber-200">Xem gợi ý</strong> nếu vướng hướng làm. Đạt từ <strong className="text-emerald-300">7/10 câu đúng</strong> sẽ hoàn thành bài giảng và xem bảng điểm theo từng mức độ.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-violet-400/25 bg-violet-950/20 p-4">
                <Wand2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" />
                <div className="text-xs leading-relaxed text-slate-200">
                  <strong className="text-white">Mẹo luyện sâu không trùng đề:</strong> Sau khi làm xong 10 câu trong bài, bạn có thể bấm nút <strong>“Tự sinh thêm đề”</strong> để thuật toán tạo bộ đề tham số ngẫu nhiên mới hoàn toàn kèm lời giải chi tiết.
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: ASSESSMENT & WEAKNESS REPORT */}
          {stepIndex === 2 && (
            <div className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-rose-200">
                    <Target className="h-4 w-4" />
                    Cấu trúc Phòng Đánh giá (/battle)
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300">
                    <li>• <strong className="text-white">4 Kỳ Đánh giá Định kỳ:</strong> Giữa kỳ I, Cuối kỳ I, Giữa kỳ II, Cuối kỳ II theo sát năm học.</li>
                    <li>• <strong className="text-white">Chuyên đề Nâng cao:</strong> Bài kiểm tra phân hóa cho học sinh muốn thử sức sâu hơn.</li>
                    <li>• <strong className="text-white">Ôn tập Liên tục:</strong> Giải câu hỏi theo chặng tăng dần độ khó không giới hạn.</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-amber-400/25 bg-amber-950/15 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-amber-200">
                    <Award className="h-4 w-4" />
                    Chiến thuật & Phần thưởng
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-300">
                    <li>• <strong className="text-white">3 phương thức làm bài:</strong> <em>Giải chuẩn</em>, <em>Giải nâng cao</em> (tăng hiệu suất khi tập trung cao) và <em>Phân tích an toàn</em>.</li>
                    <li>• <strong className="text-white">Học cụ hỗ trợ:</strong> Dùng Thẻ Hồi phục, Thẻ Bảo toàn hoặc Thẻ Gợi ý Chuyên sâu đúng thời điểm.</li>
                    <li>• <strong className="text-white">Huy hiệu Thành tích:</strong> Mỗi kỳ thi hoàn thành mở khóa Huy hiệu ghi nhận trên BXH.</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-950/20 p-4">
                <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                <div className="text-xs leading-relaxed text-slate-200">
                  <strong className="text-emerald-200">Không phạt điểm khi làm chưa đạt:</strong> Nếu chưa vượt qua kỳ đánh giá, bạn <strong>không bị trừ điểm kinh nghiệm</strong>; hệ thống sẽ tự tạo <strong>Báo cáo Lỗ hổng Kiến thức</strong> chỉ rõ chuyên đề cần ôn lại ngay.
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: LONG-TERM LEARNING ROADMAP */}
          {stepIndex === 3 && (
            <div className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-emerald-400/25 bg-emerald-950/15 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                    <CalendarCheck className="h-4 w-4" />
                    Hằng ngày (15–20 phút)
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Học trọn <strong className="text-white">1 bài giảng</strong> hoặc làm <strong className="text-white">1 bộ 10 câu luyện tập</strong> để duy trì chuỗi ngày học và hoàn thành Nhiệm vụ hằng ngày.
                  </p>
                </div>

                <div className="rounded-2xl border border-cyan-400/25 bg-cyan-950/15 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                    <ListChecks className="h-4 w-4" />
                    Trước mỗi kỳ kiểm tra
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Mở <strong className="text-white">Đề cương HK1–HK2</strong>, chạy <strong className="text-white">Tự sinh đề</strong> theo chuyên đề yếu rồi thi thử đúng <strong className="text-white">Kỳ Đánh giá Định kỳ</strong> tương ứng.
                  </p>
                </div>

                <div className="rounded-2xl border border-violet-400/25 bg-violet-950/15 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-violet-300">
                    <Users className="h-4 w-4" />
                    Lộ trình 3 năm THPT
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Ôn xuyên suốt <strong className="text-white">Lớp 10 → 11 → 12</strong> bằng chế độ <strong className="text-white">Ôn tập Liên tục</strong>, chia sẻ mẹo giải tại <strong className="text-white">Cộng đồng</strong> và leo BXH Huy hiệu theo Tuần/Tháng/Học kỳ.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-xs leading-relaxed text-slate-300">
                <strong className="text-white">Gợi ý bước đầu tiên ngay bây giờ:</strong> Vào <strong className="text-cyan-300">Bản đồ Kiến thức</strong> chọn khối <strong>Toán {character.gradeLevel}</strong> → mở <strong>Bài 1</strong> → đọc lý thuyết và thử sức 10 câu luyện tập phân hóa!
              </div>
            </div>
          )}
        </div>

        {/* Bottom Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-slate-950/60 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            {!isFirst ? (
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200 transition hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
                Quay lại
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSkip}
                className="text-xs font-semibold text-slate-400 underline-offset-4 hover:text-white hover:underline"
              >
                Bỏ qua hướng dẫn này
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isLast ? (
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.min(GUIDE_STEPS.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-xs font-extrabold text-white shadow-lg transition hover:brightness-110"
              >
                Tiếp theo ({stepIndex + 2}/{GUIDE_STEPS.length})
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleFinish()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-200 transition hover:bg-white/10"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Hoàn tất
                </button>
                <button
                  type="button"
                  onClick={() => handleFinish('/world')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-xs font-extrabold text-white shadow-lg transition hover:brightness-110"
                >
                  Khám phá Bản đồ ngay
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
