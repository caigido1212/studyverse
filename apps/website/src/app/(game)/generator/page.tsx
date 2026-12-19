import fs from 'node:fs';
import path from 'node:path';
import { Suspense } from 'react';
import {
  MarkdownExamGeneratorView,
  RepoMarkdownDoc,
} from '@/features/generator/MarkdownExamGeneratorView';

function loadRepoMarkdownDocs(): RepoMarkdownDoc[] {
  const candidates = [
    path.resolve(process.cwd(), '../../tai_lieu_markdown'),
    path.resolve(process.cwd(), 'tai_lieu_markdown'),
  ];
  const dir = candidates.find((p) => fs.existsSync(p));
  if (!dir) return [];

  const grades: (10 | 11 | 12)[] = [10, 11, 12];
  const docs: RepoMarkdownDoc[] = [];

  for (const grade of grades) {
    const filePath = path.join(dir, `lop${grade}.md`);
    if (fs.existsSync(filePath)) {
      docs.push({
        grade,
        fileName: `lop${grade}.md`,
        label: `Tài liệu gốc Toán ${grade} (lop${grade}.md)`,
        content: fs.readFileSync(filePath, 'utf-8'),
      });
    }
  }
  return docs;
}

export default function GeneratorPage() {
  const repoDocs = loadRepoMarkdownDocs();

  return (
    <Suspense
      fallback={
        <div className="arcane-panel rounded-3xl p-8 text-center text-sm text-slate-300">
          Đang tải Hệ thống Tự sinh Đề luyện tập...
        </div>
      }
    >
      <MarkdownExamGeneratorView repoMarkdownDocs={repoDocs} />
    </Suspense>
  );
}
