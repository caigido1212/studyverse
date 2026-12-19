import { Suspense } from 'react';
import { LessonCodexView } from '@/features/learning/LessonCodexView';

export default function LearnPage() {
  return (
    <Suspense
      fallback={
        <div className="arcane-panel rounded-3xl p-8 text-center text-sm text-slate-300">
          Đang tải Kho Tài liệu Bài giảng...
        </div>
      }
    >
      <LessonCodexView />
    </Suspense>
  );
}
