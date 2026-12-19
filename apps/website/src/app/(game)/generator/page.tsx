import { Suspense } from 'react';
import { MarkdownExamGeneratorView } from '@/features/generator/MarkdownExamGeneratorView';

export default function GeneratorPage() {
  return (
    <Suspense
      fallback={
        <div className="arcane-panel rounded-3xl p-8 text-center text-sm text-slate-300">
          Đang tải Công cụ Tự sinh Đề Markdown...
        </div>
      }
    >
      <MarkdownExamGeneratorView />
    </Suspense>
  );
}
