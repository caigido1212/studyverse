import fs from 'node:fs';
import path from 'node:path';
import { STUDY_LESSONS } from '@/lib/markdownLessons';

export interface GradeSyllabusDoc {
  grade: 10 | 11 | 12;
  fileName: string;
  title: string;
  content: string;
}

function buildFallbackSyllabusFromLessons(grade: 10 | 11 | 12): GradeSyllabusDoc {
  const lessons = STUDY_LESSONS.filter((l) => l.grade === grade);
  const hk1 = lessons.filter((l) => (l.semester ?? (l.lessonNumber <= 5 ? 1 : 2)) === 1);
  const hk2 = lessons.filter((l) => (l.semester ?? (l.lessonNumber <= 5 ? 1 : 2)) === 2);

  const renderGroup = (title: string, items: typeof lessons) => {
    const blocks = items.map(
      (l) =>
        `### Bài ${l.lessonNumber}. ${l.title}\n*${l.chapterTitle}*\n\n` +
        l.objectives.map((o) => `- ${o}`).join('\n') +
        `\n\n${l.markdownContent}`,
    );
    return `## ${title}\n\n${blocks.join('\n\n---\n\n')}`;
  };

  const content = [
    `# HỆ THỐNG KIẾN THỨC TOÁN LỚP ${grade} (TOÀN KHÓA HK1 & HK2)`,
    renderGroup('HỌC KỲ I', hk1),
    renderGroup('HỌC KỲ II', hk2),
  ].join('\n\n---\n\n');

  return {
    grade,
    fileName: `syllabus-math-${grade}.md`,
    title: `Đề cương Tổng hợp Toán Lớp ${grade} (Học kỳ I & Học kỳ II)`,
    content,
  };
}

export function loadGradeSyllabusDocs(): GradeSyllabusDoc[] {
  const candidates = [
    path.resolve(process.cwd(), '../../tai_lieu_markdown'),
    path.resolve(process.cwd(), 'tai_lieu_markdown'),
  ];
  const dir = candidates.find((p) => fs.existsSync(p));

  const grades: (10 | 11 | 12)[] = [10, 11, 12];
  const docs: GradeSyllabusDoc[] = [];

  for (const grade of grades) {
    const filePath = dir ? path.join(dir, `lop${grade}.md`) : null;
    if (filePath && fs.existsSync(filePath)) {
      docs.push({
        grade,
        fileName: `lop${grade}.md`,
        title: `Đề cương Tổng hợp Toán Lớp ${grade} (Học kỳ I & Học kỳ II)`,
        content: fs.readFileSync(filePath, 'utf-8'),
      });
    } else {
      docs.push(buildFallbackSyllabusFromLessons(grade));
    }
  }
  return docs;
}
