import { Suspense } from 'react';
import { LessonCodexView } from '@/features/learning/LessonCodexView';
import { loadGradeSyllabusDocs } from '@/lib/loadSyllabusServer';

export default function LearnPage() {
  const syllabusDocs = loadGradeSyllabusDocs();

  return (
    <Suspense
      fallback={
        <div className="arcane-panel rounded-3xl p-8 text-center text-sm text-slate-300">
          Đang tải Kho Tài liệu Bài giảng...
        </div>
      }
    >
      <LessonCodexView syllabusDocs={syllabusDocs} />
    </Suspense>
  );
}
