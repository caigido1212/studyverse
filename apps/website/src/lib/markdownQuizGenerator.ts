import { QuestionType } from '@studyverse/shared';
import { DemoBattleQuestion } from '@/lib/sampleWorld';
import { STUDY_LESSONS, StudyLessonDoc } from '@/lib/markdownLessons';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildChoiceOptions(
  correctValue: string,
  distractors: string[],
  asFormula = false,
): { options: DemoBattleQuestion['options']; correctOptionId: string } {
  const uniqueDistractors = Array.from(new Set(distractors.filter((d) => d !== correctValue))).slice(
    0,
    3,
  );
  while (uniqueDistractors.length < 3) {
    uniqueDistractors.push(`${correctValue} + ${uniqueDistractors.length + 1}`);
  }

  const labels = ['A', 'B', 'C', 'D'] as const;
  const ids = ['a', 'b', 'c', 'd'] as const;
  const combined = shuffle([
    { val: correctValue, ok: true },
    ...uniqueDistractors.map((d) => ({ val: d, ok: false })),
  ]);

  let correctOptionId = 'a';
  const options = combined.map((entry, idx) => {
    if (entry.ok) correctOptionId = ids[idx];
    return {
      id: ids[idx],
      label: labels[idx],
      text: asFormula ? '' : entry.val,
      formula: asFormula ? entry.val : undefined,
    };
  });

  return { options, correctOptionId };
}

// ==================== PROCEDURAL MATH GENERATORS (TOÁN 10, 11, 12) ====================

function generateMath10Procedural(idx: number): DemoBattleQuestion {
  const template = idx % 4;
  const uid = `proc10_${Date.now()}_${idx}_${randInt(10, 99)}`;

  if (template === 0) {
    // Đỉnh Parabol y = x^2 - 2hx + (h^2 + k) -> I(h; k)
    const h = randInt(-4, 5) || 2;
    const k = randInt(-5, 6);
    const b = -2 * h;
    const c = h * h + k;
    const bStr = b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`;
    const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
    const correct = `I(${h}; ${k})`;
    const { options, correctOptionId } = buildChoiceOptions(correct, [
      `I(${-h}; ${k})`,
      `I(${h}; ${k + 2})`,
      `I(${2 * h}; ${c})`,
    ]);
    return {
      id: uid,
      topicTag: 'dinh_parabol',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 2,
      prompt: 'Tìm tọa độ đỉnh I của đồ thị hàm số bậc hai sau:',
      formula: `y = x^2 ${bStr} ${cStr}`,
      options,
      correctOptionId,
      hint: 'Hoành độ đỉnh là x = -b / (2a), sau đó thay x vào phương trình hàm số để tìm tung độ.',
      explanation: `Ta có x_I = -(${b})/2 = ${h} và y_I = (${h})² + (${b})(${h}) + (${c}) = ${k} → I(${h}; ${k}).`,
    };
  }

  if (template === 1) {
    // Tích vô hướng hai vectơ Oxy
    const x1 = randInt(-4, 5) || 2;
    const y1 = randInt(-4, 5) || -3;
    const x2 = randInt(-4, 5) || 3;
    const y2 = randInt(-4, 5) || 1;
    const dot = x1 * x2 + y1 * y2;
    const { options, correctOptionId } = buildChoiceOptions(String(dot), [
      String(dot + 4),
      String(dot - 3),
      String(x1 * y2 + y1 * x2),
    ]);
    return {
      id: uid,
      topicTag: 'tich_vo_huong',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 1,
      prompt: 'Tính tích vô hướng của hai vectơ trong mặt phẳng tọa độ Oxy:',
      formula: `\\vec{a} = (${x1}; ${y1}), \\quad \\vec{b} = (${x2}; ${y2}) \\implies \\vec{a} \\cdot \\vec{b} = \\text{?}`,
      options,
      correctOptionId,
      hint: 'Áp dụng công thức tích vô hướng: x₁·x₂ + y₁·y₂.',
      explanation: `a · b = (${x1})(${x2}) + (${y1})(${y2}) = ${x1 * x2} + (${y1 * y2}) = ${dot}.`,
    };
  }

  if (template === 2) {
    // Giao hai khoảng/đoạn [a; c) ∩ (b; d] = (b; c) với a < b < c < d
    const a = randInt(-5, -1);
    const b = randInt(0, 2);
    const c = randInt(4, 6);
    const d = randInt(7, 10);
    const { options, correctOptionId } = buildChoiceOptions(
      `(${b}; ${c})`,
      [`[${b}; ${c}]`, `[${a}; ${d}]`, `(${b}; ${c}]`],
      true,
    );
    return {
      id: uid,
      topicTag: 'giao_tap_hop',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 2,
      prompt: 'Xác định tập hợp giao của hai nửa khoảng dưới đây:',
      formula: `A = [${a}; ${c}), \\quad B = (${b}; ${d}] \\implies A \\cap B = \\text{?}`,
      options,
      correctOptionId,
      hint: `Phần chung nằm giữa ${b} và ${c}; kiểm tra xem hai đầu mút có thuộc cả hai tập hay không.`,
      explanation: `Vì ${a} < ${b} < ${c} < ${d} và ${b} ∉ B, ${c} ∉ A nên A ∩ B = (${b}; ${c}).`,
    };
  }

  // Tổ hợp C(n, 2)
  const n = randInt(5, 11);
  const ans = (n * (n - 1)) / 2;
  const { options, correctOptionId } = buildChoiceOptions(`${ans} cách`, [
    `${n * (n - 1)} cách`,
    `${ans + n} cách`,
    `${Math.max(3, ans - 4)} cách`,
  ]);
  return {
    id: uid,
    topicTag: 'to_hop',
    type: QuestionType.SINGLE_CHOICE,
    difficulty: 2,
    prompt: `Có bao nhiêu cách chọn một nhóm gồm 2 học sinh từ tập thể có ${n} học sinh?`,
    formula: `C_{${n}}^2`,
    options,
    correctOptionId,
    hint: `Áp dụng công thức tổ hợp C(${n}, 2) = ${n}(${n}-1) / 2.`,
    explanation: `Chọn 2 học sinh không phân biệt thứ tự có C(${n}, 2) = ${n} × ${n - 1} / 2 = ${ans} cách.`,
  };
}

function generateMath11Procedural(idx: number): DemoBattleQuestion {
  const template = idx % 4;
  const uid = `proc11_${Date.now()}_${idx}_${randInt(10, 99)}`;

  if (template === 0) {
    // Cấp số cộng u_n = u1 + (n-1)d
    const u1 = randInt(1, 8);
    const d = randInt(2, 6);
    const n = randInt(5, 9);
    const un = u1 + (n - 1) * d;
    const { options, correctOptionId } = buildChoiceOptions(String(un), [
      String(un + d),
      String(un - d),
      String(u1 + n * d + 1),
    ]);
    return {
      id: uid,
      topicTag: 'cap_so_cong',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 1,
      prompt: `Cho cấp số cộng (uₙ) có u₁ = ${u1} và công sai d = ${d}. Tính giá trị số hạng u_${n}:`,
      formula: `u_n = u_1 + (n - 1)d`,
      options,
      correctOptionId,
      hint: `Thay n = ${n} vào công thức u_${n} = u₁ + ${n - 1}d.`,
      explanation: `u_${n} = ${u1} + ${n - 1} × ${d} = ${un}.`,
    };
  }

  if (template === 1) {
    // Giới hạn phân thức lim (a*c*n + b) / (c*n + d) = a
    const ratio = randInt(2, 6);
    const c = randInt(1, 4);
    const a = ratio * c;
    const b = randInt(1, 9);
    const d = randInt(1, 9);
    const { options, correctOptionId } = buildChoiceOptions(String(ratio), [
      String(ratio + 1),
      String(a),
      String(Math.max(1, ratio - 1)),
    ]);
    return {
      id: uid,
      topicTag: 'gioi_han_day_so',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 2,
      prompt: 'Tính giới hạn của dãy số sau khi n tiến ra dương vô cực:',
      formula: `\\lim_{n \\to +\\infty} \\frac{${a}n + ${b}}{${c}n + ${d}}`,
      options,
      correctOptionId,
      hint: 'Chia cả tử và mẫu cho bậc cao nhất của n là n.',
      explanation: `Giới hạn bằng tỉ số hệ số bậc cao nhất: ${a} / ${c} = ${ratio}.`,
    };
  }

  if (template === 2) {
    // Logarit cơ số 2: log2(2^p) + log3(3^q) = p + q
    const p = randInt(2, 5);
    const q = randInt(1, 3);
    const val = p + q;
    const { options, correctOptionId } = buildChoiceOptions(String(val), [
      String(val + 1),
      String(Math.max(1, val - 1)),
      String(p * q),
    ]);
    return {
      id: uid,
      topicTag: 'logarit',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 2,
      prompt: 'Tính giá trị của biểu thức logarit sau:',
      formula: `\\log_2(${2 ** p}) + \\log_3(${3 ** q})`,
      options,
      correctOptionId,
      hint: `Biểu diễn ${2 ** p} = 2^${p} và ${3 ** q} = 3^${q}.`,
      explanation: `log₂(2^${p}) + log₃(3^${q}) = ${p} + ${q} = ${val}.`,
    };
  }

  // Đạo hàm f(x) = a x^2 + b x + c tại x0
  const a = randInt(1, 4);
  const b = randInt(-5, 6) || 3;
  const x0 = randInt(1, 4);
  const deriv = 2 * a * x0 + b;
  const bStr = b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`;
  const { options, correctOptionId } = buildChoiceOptions(String(deriv), [
    String(deriv + 2),
    String(deriv - 2),
    String(a * x0 * x0 + b * x0),
  ]);
  return {
    id: uid,
    topicTag: 'dao_ham_11',
    type: QuestionType.SINGLE_CHOICE,
    difficulty: 2,
    prompt: `Tính giá trị đạo hàm f'(${x0}) của hàm số sau:`,
    formula: `f(x) = ${a === 1 ? '' : a}x^2 ${bStr} + 1`,
    options,
    correctOptionId,
    hint: `Tính f'(x) = ${2 * a}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)} rồi thay x = ${x0}.`,
    explanation: `f'(x) = ${2 * a}x + (${b}) → f'(${x0}) = ${2 * a}(${x0}) + (${b}) = ${deriv}.`,
  };
}

function generateMath12Procedural(idx: number): DemoBattleQuestion {
  const template = idx % 4;
  const uid = `proc12_${Date.now()}_${idx}_${randInt(10, 99)}`;

  if (template === 0) {
    // Tích phân ∫_0^k 3 a x^2 dx = a * k^3
    const a = randInt(1, 3);
    const k = randInt(2, 3);
    const val = a * k * k * k;
    const { options, correctOptionId } = buildChoiceOptions(String(val), [
      String(val + 4),
      String(Math.max(2, val - 3)),
      String(3 * a * k * k),
    ]);
    return {
      id: uid,
      topicTag: 'tich_phan',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 2,
      prompt: 'Tính giá trị tích phân xác định sau:',
      formula: `I = \\int_0^{${k}} ${3 * a}x^2\\,dx`,
      options,
      correctOptionId,
      hint: `Một nguyên hàm của ${3 * a}x² là ${a === 1 ? '' : a}x³.`,
      explanation: `I = [${a === 1 ? '' : a}x³] từ 0 đến ${k} = ${a} × ${k}³ = ${val}.`,
    };
  }

  if (template === 1) {
    // Tiệm cận ngang y = (a*c*x + b)/(c*x + d)
    const ratio = randInt(2, 6);
    const c = randInt(1, 3);
    const a = ratio * c;
    const b = randInt(1, 7);
    const d = randInt(1, 7);
    const { options, correctOptionId } = buildChoiceOptions(`y = ${ratio}`, [
      `x = ${ratio}`,
      `y = -${d}`,
      `y = ${ratio + 1}`,
    ]);
    return {
      id: uid,
      topicTag: 'tiem_can',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 1,
      prompt: 'Đường tiệm cận ngang của đồ thị hàm số sau là:',
      formula: `y = \\frac{${a}x - ${b}}{${c}x + ${d}}`,
      options,
      correctOptionId,
      hint: 'Đường tiệm cận ngang của y = (ax + b)/(cx + d) là y = a/c.',
      explanation: `lim(x → ±∞) (${a}x - ${b})/(${c}x + ${d}) = ${a}/${c} = ${ratio} → TCN: y = ${ratio}.`,
    };
  }

  if (template === 2) {
    // Vectơ pháp tuyến mặt phẳng Oxyz
    const A = randInt(1, 5);
    const B = randInt(-5, -1);
    const C = randInt(1, 5);
    const D = randInt(1, 9);
    const correct = `(${A}; ${B}; ${C})`;
    const { options, correctOptionId } = buildChoiceOptions(correct, [
      `(${A}; ${-B}; ${C})`,
      `(${A}; ${B}; -${D})`,
      `(${B}; ${C}; -${D})`,
    ]);
    return {
      id: uid,
      topicTag: 'hinh_hoc_oxyz',
      type: QuestionType.SINGLE_CHOICE,
      difficulty: 1,
      prompt: 'Trong không gian Oxyz, một vectơ pháp tuyến của mặt phẳng (P) là:',
      formula: `(P): \\; ${A}x ${B}y + ${C}z - ${D} = 0`,
      options,
      correctOptionId,
      hint: 'Mặt phẳng Ax + By + Cz + D = 0 có vectơ pháp tuyến n = (A; B; C).',
      explanation: `Các hệ số của x, y, z lần lượt là ${A}, ${B}, ${C} nên n = (${A}; ${B}; ${C}).`,
    };
  }

  // Xác suất có điều kiện P(A|B) = P(A∩B)/P(B)
  const pB = [0.4, 0.5, 0.6, 0.8][randInt(0, 3)];
  const ans = [0.25, 0.4, 0.5, 0.6][randInt(0, 3)];
  const pAB = Number((pB * ans).toFixed(3));
  const { options, correctOptionId } = buildChoiceOptions(String(ans), [
    String(Number((pB * pAB).toFixed(3))),
    String(Number((ans + 0.15).toFixed(2))),
    String(Number(Math.max(0.1, ans - 0.15).toFixed(2))),
  ]);
  return {
    id: uid,
    topicTag: 'xac_suat_co_dieu_kien',
    type: QuestionType.SINGLE_CHOICE,
    difficulty: 2,
    prompt: `Cho P(A ∩ B) = ${pAB} và P(B) = ${pB}. Tính xác suất có điều kiện P(A | B):`,
    formula: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}',
    options,
    correctOptionId,
    hint: `Lấy P(A ∩ B) = ${pAB} chia cho P(B) = ${pB}.`,
    explanation: `P(A | B) = ${pAB} / ${pB} = ${ans}.`,
  };
}

export function generateExamFromLessons(params: {
  grade: 10 | 11 | 12;
  lessonIds: string[];
  questionCount: number;
  includeProcedural: boolean;
}): DemoBattleQuestion[] {
  const matchedLessons = STUDY_LESSONS.filter(
    (l) =>
      l.grade === params.grade &&
      (params.lessonIds.length === 0 || params.lessonIds.includes(l.id)),
  );

  const staticPool = shuffle(matchedLessons.flatMap((l) => l.exercises));
  const result: DemoBattleQuestion[] = [];

  // Mix procedural (fresh numbers every click) + curated static exercises
  const proceduralQuota = params.includeProcedural
    ? Math.ceil(params.questionCount * 0.5)
    : 0;

  for (let i = 0; i < proceduralQuota; i += 1) {
    if (params.grade === 10) result.push(generateMath10Procedural(i));
    else if (params.grade === 11) result.push(generateMath11Procedural(i));
    else result.push(generateMath12Procedural(i));
  }

  for (const q of staticPool) {
    if (result.length >= params.questionCount) break;
    result.push({ ...q, id: `${q.id}_gen_${result.length}` });
  }

  // If still short (e.g. 15 questions from 1 lesson), fill with more procedural items
  let extra = proceduralQuota;
  while (result.length < params.questionCount) {
    if (params.grade === 10) result.push(generateMath10Procedural(extra));
    else if (params.grade === 11) result.push(generateMath11Procedural(extra));
    else result.push(generateMath12Procedural(extra));
    extra += 1;
  }

  return shuffle(result).slice(0, params.questionCount);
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
      explanation: explain?.trim() || `Đáp án chính xác theo tài liệu Markdown là phương án ${ansLetter.toUpperCase()}.`,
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
      const otherDefs = definitions
        .filter((d) => d.term !== item.term)
        .map((d) => d.def);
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
      explanation: 'Đây là công thức trọng tâm được trích xuất trực tiếp từ khối công thức $$...$$ của tài liệu.',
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
