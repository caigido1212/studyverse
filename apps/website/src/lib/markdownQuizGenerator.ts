import { QuestionType } from '@studyverse/shared';
import { DemoBattleQuestion } from '@/lib/sampleWorld';
import { STUDY_LESSONS, StudyLessonDoc } from '@/lib/markdownLessons';
import {
  ExamTemplatePreset,
  ProceduralTemplateFn,
  buildChoiceOptions,
  getLessonBranch,
  questionSignature,
  randInt,
  shuffle,
} from '@/lib/generators/helpers';
import { GRADE_10_GENERATORS } from '@/lib/generators/grade10Generators';
import { GRADE_11_GENERATORS } from '@/lib/generators/grade11Generators';
import { GRADE_12_GENERATORS } from '@/lib/generators/grade12Generators';
import {
  THPT_PART1_GENERATORS,
  generateThptFullExam,
  parseVietnameseNumber,
  scoreTrueFalseQuestion,
  type ShortAnswerQuestion,
  type ThptFullExam,
  type TrueFalseQuestion,
  type TrueFalseStatement,
} from '@/lib/generators/thptExamTemplates';

export {
  getBranchLabel,
  getLessonBranch,
  LESSON_BRANCH_MAP,
  questionSignature,
  type ExamTemplatePreset,
  type MathBranch,
} from '@/lib/generators/helpers';

export {
  generateThptFullExam,
  parseVietnameseNumber,
  scoreTrueFalseQuestion,
  type ShortAnswerQuestion,
  type ThptFullExam,
  type TrueFalseQuestion,
  type TrueFalseStatement,
};

// Map extra GDPT 2018 Part-I real-exam templates into their exact lessons too
const EXTRA_LESSON_TEMPLATES: Record<string, ProceduralTemplateFn[]> = {
  math11_l3: [THPT_PART1_GENERATORS[5]], // CSN lùi vô hạn
  math11_l7: [THPT_PART1_GENERATORS[6], THPT_PART1_GENERATORS[7]], // BPT mũ/log cơ số < 1
  math12_l1: [THPT_PART1_GENERATORS[4]], // Tiệm cận xiên
  math12_l5: [THPT_PART1_GENERATORS[10]], // Khoảng tứ phân vị ghép nhóm
  math12_l6: [THPT_PART1_GENERATORS[8]], // Nguyên hàm lượng giác/mũ
  math12_l7: [THPT_PART1_GENERATORS[9]], // Thể tích thiết diện tam giác đều
  math12_l9: [THPT_PART1_GENERATORS[0], THPT_PART1_GENERATORS[2]], // PT mặt phẳng qua điểm & VTPT / song song
  math12_l10: [THPT_PART1_GENERATORS[1], THPT_PART1_GENERATORS[3], THPT_PART1_GENERATORS[11]], // Điểm thuộc đt, mặt cầu tham số, VTCP cùng phương
};

function mergeLessonGenerators(): Record<string, ProceduralTemplateFn[]> {
  const base: Record<string, ProceduralTemplateFn[]> = {
    ...GRADE_10_GENERATORS,
    ...GRADE_11_GENERATORS,
    ...GRADE_12_GENERATORS,
  };
  const merged: Record<string, ProceduralTemplateFn[]> = {};
  for (const [k, list] of Object.entries(base)) {
    merged[k] = [...list, ...(EXTRA_LESSON_TEMPLATES[k] ?? [])];
  }
  return merged;
}

const ALL_LESSON_GENERATORS: Record<string, ProceduralTemplateFn[]> = mergeLessonGenerators();

export interface GenerateExamParams {
  grade: 10 | 11 | 12;
  lessonIds: string[];
  questionCount: number;
  includeProcedural: boolean;
  templatePreset?: ExamTemplatePreset;
  excludeSignatures?: Set<string>;
}

export interface GeneratedExamResult {
  examCode: string;
  questions: DemoBattleQuestion[];
  signatures: string[];
  proceduralCount: number;
  staticCount: number;
  lessonCount: number;
}

function matchesPresetDifficulty(
  difficulty: number,
  preset: ExamTemplatePreset,
): boolean {
  if (preset === 'FOUNDATION') return difficulty <= 2;
  if (preset === 'ADVANCED') return difficulty >= 2;
  return true;
}

function tryGenerateUniqueProcedural(
  templates: ProceduralTemplateFn[],
  examSeen: Set<string>,
  excludeSignatures: Set<string>,
  preferredDifficulty?: number,
): DemoBattleQuestion | null {
  if (templates.length === 0) return null;

  // Pass 1: match preferred difficulty & avoid both examSeen and excludeSignatures
  for (let attempt = 0; attempt < 28; attempt += 1) {
    const fn = templates[Math.floor(Math.random() * templates.length)];
    const candidate = fn(attempt);
    const sig = questionSignature(candidate);
    if (examSeen.has(sig) || excludeSignatures.has(sig)) continue;
    if (preferredDifficulty !== undefined && candidate.difficulty !== preferredDifficulty) {
      if (attempt < 14) continue;
    }
    examSeen.add(sig);
    return candidate;
  }

  // Pass 2: allow previously seen across exams, but NEVER duplicate inside the same exam
  for (let attempt = 0; attempt < 24; attempt += 1) {
    const fn = templates[Math.floor(Math.random() * templates.length)];
    const candidate = fn(attempt);
    const sig = questionSignature(candidate);
    if (examSeen.has(sig)) continue;
    examSeen.add(sig);
    return candidate;
  }

  return null;
}

export function generateStructuredExam(params: GenerateExamParams): GeneratedExamResult {
  const preset: ExamTemplatePreset = params.templatePreset ?? 'STANDARD';
  const excludeSignatures = params.excludeSignatures ?? new Set<string>();

  // STRICT TOPIC ISOLATION: only include lessons from the selected grade & selected lessonIds
  const matchedLessons = STUDY_LESSONS.filter(
    (l) =>
      l.grade === params.grade &&
      (params.lessonIds.length === 0 || params.lessonIds.includes(l.id)),
  );

  const safeLessons =
    matchedLessons.length > 0
      ? matchedLessons
      : STUDY_LESSONS.filter((l) => l.grade === params.grade);

  // Collect ONLY procedural templates belonging to the EXACT matchedLessons
  const lessonTemplates = safeLessons.flatMap((l) => ALL_LESSON_GENERATORS[l.id] ?? []);

  // Collect ONLY static curated questions belonging to the EXACT matchedLessons
  const rawStaticPool = shuffle(
    safeLessons.flatMap((l) =>
      l.exercises.map((q) => ({
        ...q,
        lessonId: l.id,
        branch: getLessonBranch(l.id),
      })),
    ),
  );

  // Build desired difficulty targets for STANDARD preset (40% Dễ, 40% TB, 20% Khó)
  const targetDifficulties: (number | undefined)[] = [];
  if (preset === 'STANDARD') {
    const easyCount = Math.round(params.questionCount * 0.4);
    const hardCount = Math.max(1, Math.round(params.questionCount * 0.2));
    const medCount = Math.max(0, params.questionCount - easyCount - hardCount);
    for (let i = 0; i < easyCount; i += 1) targetDifficulties.push(1);
    for (let i = 0; i < medCount; i += 1) targetDifficulties.push(2);
    for (let i = 0; i < hardCount; i += 1) targetDifficulties.push(3);
  } else if (preset === 'FOUNDATION') {
    const easyCount = Math.ceil(params.questionCount * 0.6);
    for (let i = 0; i < easyCount; i += 1) targetDifficulties.push(1);
    while (targetDifficulties.length < params.questionCount) targetDifficulties.push(2);
  } else if (preset === 'ADVANCED') {
    const hardCount = Math.ceil(params.questionCount * 0.5);
    for (let i = 0; i < hardCount; i += 1) targetDifficulties.push(3);
    while (targetDifficulties.length < params.questionCount) targetDifficulties.push(2);
  } else {
    for (let i = 0; i < params.questionCount; i += 1) targetDifficulties.push(undefined);
  }

  const examSeen = new Set<string>();
  const picked: DemoBattleQuestion[] = [];
  let proceduralCount = 0;
  let staticCount = 0;

  // Target ~65% procedural (fresh randomized numbers) + ~35% curated static when enabled
  const proceduralQuota = params.includeProcedural
    ? Math.min(params.questionCount, Math.ceil(params.questionCount * 0.65))
    : 0;

  // 1. Round-robin across selected lessons so multi-lesson exams stay balanced
  const shuffledLessonIds = shuffle(safeLessons.map((l) => l.id));
  for (let i = 0; i < proceduralQuota; i += 1) {
    const lessonId = shuffledLessonIds[i % shuffledLessonIds.length];
    const templatesForLesson = ALL_LESSON_GENERATORS[lessonId] ?? lessonTemplates;
    const prefDiff = targetDifficulties[i];
    const q = tryGenerateUniqueProcedural(
      templatesForLesson,
      examSeen,
      excludeSignatures,
      prefDiff,
    );
    if (q) {
      picked.push(q);
      proceduralCount += 1;
    }
  }

  // 2. Fill remaining slots with strictly on-topic static questions matching preset & unseen first
  const pickFromStatic = (respectExclude: boolean, respectPreset: boolean) => {
    for (const q of rawStaticPool) {
      if (picked.length >= params.questionCount) break;
      const sig = questionSignature(q);
      if (examSeen.has(sig)) continue;
      if (respectExclude && excludeSignatures.has(sig)) continue;
      if (respectPreset && !matchesPresetDifficulty(q.difficulty, preset)) continue;
      examSeen.add(sig);
      picked.push({
        ...q,
        id: `${q.id}_gen_${Date.now()}_${picked.length}`,
      });
      staticCount += 1;
    }
  };

  pickFromStatic(true, true);
  if (picked.length < params.questionCount) pickFromStatic(true, false);

  // 3. If still short (e.g., 20 questions from 1 single lesson), generate more fresh on-topic procedural variants
  let guard = 0;
  while (picked.length < params.questionCount && params.includeProcedural && guard < 40) {
    guard += 1;
    const q = tryGenerateUniqueProcedural(lessonTemplates, examSeen, excludeSignatures);
    if (!q) break;
    picked.push(q);
    proceduralCount += 1;
  }

  // 4. Final fallback if procedural is disabled and user requested more than unseen static pool
  if (picked.length < params.questionCount) {
    pickFromStatic(false, false);
  }

  const finalQuestions = shuffle(picked).slice(0, params.questionCount);
  const examCode = `MĐ-${params.grade}-${randInt(1000, 9999)}`;

  return {
    examCode,
    questions: finalQuestions,
    signatures: finalQuestions.map((q) => questionSignature(q)),
    proceduralCount,
    staticCount,
    lessonCount: safeLessons.length,
  };
}

export function generateExamFromLessons(params: GenerateExamParams): DemoBattleQuestion[] {
  return generateStructuredExam(params).questions;
}

/**
 * Sinh câu hỏi ĐỘNG vô hạn cho chế độ Ôn tập Liên tục (Endless Mode):
 * - Tăng dần độ khó theo chặng (Wave 1–2: Dễ/TB, Wave 3–4: TB, Wave 5+: Vận dụng & Chuẩn thi THPT)
 * - Hỗ trợ lọc đúng phân môn (Tất cả / Hình học / Đại số / Xác suất – TK)
 * - Chống lặp câu hỏi xuyên suốt phiên ôn tập
 */
export function generateEndlessQuestion(params: {
  grade: 10 | 11 | 12;
  waveNumber: number;
  seenSignatures: Set<string>;
  branchFilter?: 'ALL' | 'ALGEBRA' | 'GEOMETRY' | 'PROB_STATS';
}): DemoBattleQuestion {
  const branch = params.branchFilter ?? 'ALL';
  const gradeLessons = STUDY_LESSONS.filter(
    (l) => l.grade === params.grade && (branch === 'ALL' || getLessonBranch(l.id) === branch),
  );
  const safeLessons =
    gradeLessons.length > 0
      ? gradeLessons
      : STUDY_LESSONS.filter((l) => l.grade === params.grade);

  const templates = safeLessons.flatMap((l) => ALL_LESSON_GENERATORS[l.id] ?? []);
  const targetDiff =
    params.waveNumber <= 2 ? 1 : params.waveNumber <= 4 ? 2 : 3;

  // 75% ưu tiên câu tham số hóa mới toanh (không bao giờ cạn đề)
  if (templates.length > 0 && Math.random() < 0.78) {
    const fresh = tryGenerateUniqueProcedural(
      templates,
      params.seenSignatures,
      params.seenSignatures,
      targetDiff,
    );
    if (fresh) return fresh;
  }

  // 25% xen kẽ câu nền chất lượng cao đúng khối & đúng phân môn chưa từng gặp
  const staticPool = shuffle(safeLessons.flatMap((l) => l.exercises));
  const preferredStatic = staticPool.find(
    (q) => !params.seenSignatures.has(questionSignature(q)) && q.difficulty >= Math.min(2, targetDiff),
  );
  const anyUnseenStatic =
    preferredStatic ?? staticPool.find((q) => !params.seenSignatures.has(questionSignature(q)));

  if (anyUnseenStatic) {
    params.seenSignatures.add(questionSignature(anyUnseenStatic));
    return {
      ...anyUnseenStatic,
      id: `${anyUnseenStatic.id}_endless_${Date.now()}`,
    };
  }

  // Fallback vô hạn: sinh câu tham số hóa mới với bộ số khác
  if (templates.length > 0) {
    const fn = templates[Math.floor(Math.random() * templates.length)];
    const q = fn(params.waveNumber);
    params.seenSignatures.add(questionSignature(q));
    return q;
  }

  return staticPool[0];
}

// ==================== CUSTOM MARKDOWN PARSER -> LESSON + AUTO QUIZ ====================

export interface ParsedMarkdownResult {
  title: string;
  objectives: string[];
  questions: DemoBattleQuestion[];
  markdownContent: string;
}

export const SAMPLE_CUSTOM_MARKDOWN = `# Bất đẳng thức Cô-si (AM-GM) và Ứng dụng
## I. Phát biểu Định lý
- **Bất đẳng thức AM-GM (2 số)**: Với hai số thực không âm $a, b \\ge 0$, trung bình cộng luôn lớn hơn hoặc bằng trung bình nhân.
- **Điều kiện xảy ra dấu bằng**: Dấu bằng xảy ra khi và chỉ khi hai số bằng nhau $a = b$.
- **Hệ quả tìm GTNN**: Khi tích $a \\cdot b = P$ không đổi thì tổng $a + b$ đạt giá trị nhỏ nhất bằng $2\\sqrt{P}$.

$$a + b \\ge 2\\sqrt{ab} \\quad (\\forall a, b \\ge 0)$$

> **Ghi nhớ:** Chỉ áp dụng bất đẳng thức AM-GM cho các biểu thức không âm!

## II. Câu hỏi mẫu chuẩn Markdown (tùy chọn)
Q: Với hai số dương a, b thỏa mãn a · b = 9, giá trị nhỏ nhất của tổng S = a + b bằng bao nhiêu?
A. 3
B. 6
C. 9
D. 18
Answer: B
Explain: Áp dụng AM-GM: a + b ≥ 2√(ab) = 2√9 = 6 (dấu bằng khi a = b = 3).`;

export function parseCustomMarkdownToStudyPack(rawMarkdown: string): ParsedMarkdownResult {
  const normalized = rawMarkdown.replace(/\r\n/g, '\n').trim();
  const lines = normalized.split('\n');

  // 1. Extract Title from first # heading
  const h1 = lines.find((l) => l.trim().startsWith('# '));
  const title = h1 ? h1.trim().slice(2).trim() : 'Bài giảng Markdown tự nhập';

  // 2. Extract Objectives from ## headings
  const objectives = lines
    .filter((l) => l.trim().startsWith('## '))
    .map((l) => `Nắm vững nội dung: ${l.trim().slice(3).trim()}`)
    .slice(0, 4);

  const questions: DemoBattleQuestion[] = [];

  // 3. Parse explicit Q:/A./B./C./D./Answer:/Explain: blocks if author included them
  const qaBlockRegex =
    /Q:\s*(.+)\nA\.\s*(.+)\nB\.\s*(.+)\nC\.\s*(.+)\nD\.\s*(.+)\nAnswer:\s*([A-D])(?:\nExplain:\s*(.+))?/gi;
  let qaMatch = qaBlockRegex.exec(normalized);
  let qaIdx = 0;
  while (qaMatch) {
    qaIdx += 1;
    const [, prompt, optA, optB, optC, optD, ansLetter, explain] = qaMatch;
    questions.push({
      id: `md_qa_${Date.now()}_${qaIdx}`,
      topicTag: 'tai_lieu_markdown',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 2,
      prompt: prompt.trim(),
      options: [
        { id: 'a', label: 'A', text: optA.trim() },
        { id: 'b', label: 'B', text: optB.trim() },
        { id: 'c', label: 'C', text: optC.trim() },
        { id: 'd', label: 'D', text: optD.trim() },
      ],
      correctOptionId: ansLetter.toLowerCase(),
      hint: 'Đọc kỹ phần định lý và ví dụ ngay trong tài liệu Markdown bạn vừa nạp.',
      explanation:
        explain?.trim() ||
        `Đáp án chính xác theo tài liệu Markdown là phương án ${ansLetter.toUpperCase()}.`,
    });
    qaMatch = qaBlockRegex.exec(normalized);
  }

  // 4. Auto-generate definition questions from "- **Term**: Def" or "*   **Term:** Def"
  const defRegex = /^\s*[-*]\s+\*\*([^*]{2,70}?)\s*[:：]?\*\*\s*[:：-]?\s*(.{15,320})$/gm;
  const definitions: { term: string; def: string }[] = [];
  let defMatch = defRegex.exec(normalized);
  while (defMatch) {
    const cleanTerm = defMatch[1].replace(/[:：]+$/, '').trim();
    const cleanDef = defMatch[2].trim();
    if (cleanTerm.length >= 2 && cleanDef.length >= 15) {
      definitions.push({ term: cleanTerm, def: cleanDef });
    }
    defMatch = defRegex.exec(normalized);
  }

  shuffle(definitions)
    .slice(0, 8)
    .forEach((item, idx) => {
      const otherDefs = definitions.filter((d) => d.term !== item.term).map((d) => d.def);
      const fallbackDistractors = [
        'Khái niệm chỉ áp dụng cho các số nguyên âm và không liên quan đến điều kiện xác định.',
        'Quy tắc đảo ngược hoàn toàn kết luận ban đầu mà không cần kiểm tra giả thiết.',
        'Trường hợp ngoại lệ chỉ đúng khi tất cả các hệ số của bài toán đều bằng 0.',
      ];
      const { options, correctOptionId } = buildChoiceOptions(item.def, [
        ...shuffle(otherDefs).slice(0, 3),
        ...fallbackDistractors,
      ]);
      questions.push({
        id: `md_def_${Date.now()}_${idx}`,
        topicTag: 'khai_niem_markdown',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: `Theo tài liệu "${title}", nội dung nào sau đây mô tả đúng về "${item.term}"?`,
        options,
        correctOptionId,
        hint: `Tra cứu mục "${item.term}" trong tài liệu Markdown.`,
        explanation: `Theo tài liệu: ${item.term} — ${item.def}`,
      });
    });

  // 5. Auto-generate formula recognition questions from $$...$$ blocks
  const formulaRegex = /\$\$([\s\S]+?)\$\$/g;
  const formulas: string[] = [];
  let fMatch = formulaRegex.exec(normalized);
  while (fMatch) {
    const f = fMatch[1].trim();
    if (f.length >= 4 && f.length <= 160) formulas.push(f);
    fMatch = formulaRegex.exec(normalized);
  }

  formulas.slice(0, 3).forEach((f, idx) => {
    const { options, correctOptionId } = buildChoiceOptions(
      f,
      [
        ...formulas.filter((_, j) => j !== idx),
        'a^2 + b^2 = 0',
        'x + y = -\\infty',
        'f(x) = 0 \\; \\forall x',
      ],
      true,
    );
    questions.push({
      id: `md_form_${Date.now()}_${idx}`,
      topicTag: 'cong_thuc_markdown',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 2,
      prompt: `Công thức chuẩn nào sau đây được nêu trong tài liệu "${title}"?`,
      options,
      correctOptionId,
      hint: 'Đối chiếu ký hiệu và chiều dấu của biểu thức toán học trong bài.',
      explanation:
        'Đây là công thức trọng tâm được trích xuất trực tiếp từ khối công thức $$...$$ của tài liệu.',
    });
  });

  return {
    title,
    objectives:
      objectives.length > 0
        ? objectives
        : ['Đọc hiểu tài liệu Markdown đã nạp và hoàn thành bộ câu hỏi tự sinh.'],
    questions,
    markdownContent: normalized,
  };
}

export function buildCustomLessonDoc(
  parsed: ParsedMarkdownResult,
  grade: 10 | 11 | 12,
): StudyLessonDoc {
  return {
    id: `custom_md_${Date.now()}`,
    grade,
    chapterTitle: 'Kho Tài liệu Markdown cá nhân',
    lessonNumber: 99,
    title: parsed.title,
    estimatedMins: Math.max(8, Math.ceil(parsed.markdownContent.length / 220)),
    rewardXp: 50,
    rewardGold: 25,
    objectives: parsed.objectives,
    markdownContent: parsed.markdownContent,
    examples: [],
    exercises:
      parsed.questions.length > 0
        ? parsed.questions
        : generateExamFromLessons({
            grade,
            lessonIds: [],
            questionCount: 4,
            includeProcedural: true,
          }),
    isCustom: true,
  };
}
