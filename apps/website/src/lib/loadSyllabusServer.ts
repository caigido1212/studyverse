import fs from 'node:fs';
import path from 'node:path';

export interface GradeSyllabusDoc {
  grade: 10 | 11 | 12;
  fileName: string;
  title: string;
  content: string;
}

export function loadGradeSyllabusDocs(): GradeSyllabusDoc[] {
  const candidates = [
    path.resolve(process.cwd(), '../../tai_lieu_markdown'),
    path.resolve(process.cwd(), 'tai_lieu_markdown'),
  ];
  const dir = candidates.find((p) => fs.existsSync(p));
  if (!dir) return [];

  const grades: (10 | 11 | 12)[] = [10, 11, 12];
  const docs: GradeSyllabusDoc[] = [];

  for (const grade of grades) {
    const filePath = path.join(dir, `lop${grade}.md`);
    if (fs.existsSync(filePath)) {
      docs.push({
        grade,
        fileName: `lop${grade}.md`,
        title: `Đề cương Tổng hợp Toán Lớp ${grade} (Học kỳ I & Học kỳ II)`,
        content: fs.readFileSync(filePath, 'utf-8'),
      });
    }
  }
  return docs;
}
