import { DemoBattleQuestion } from '@/lib/sampleWorld';
import {
  MathBranch,
  ProceduralTemplateFn,
  buildChoiceOptions,
  formatFractionLatex,
  formatSignedTerm,
  gcd,
  makeQuestion,
  pickOne,
  randInt,
  randNonZero,
  shuffle,
} from './helpers';

export interface TrueFalseStatement {
  id: 'a' | 'b' | 'c' | 'd';
  text: string;
  formula?: string;
  isTrue: boolean;
  explanation: string;
}

export interface TrueFalseQuestion {
  id: string;
  topicTag: string;
  branch: MathBranch;
  stem: string;
  formula?: string;
  statements: [
    TrueFalseStatement,
    TrueFalseStatement,
    TrueFalseStatement,
    TrueFalseStatement,
  ];
}

export interface ShortAnswerQuestion {
  id: string;
  topicTag: string;
  branch: MathBranch;
  difficulty: number;
  prompt: string;
  formula?: string;
  answer: number;
  tolerance?: number;
  unit?: string;
  hint: string;
  explanation: string;
}

export interface ThptFullExam {
  examCode: string;
  part1: DemoBattleQuestion[];
  part2: TrueFalseQuestion[];
  part3: ShortAnswerQuestion[];
}

// ==================== PHẦN I: 12 DẠNG TRẮC NGHIỆM 4 LỰA CHỌN CHUẨN ĐỀ THI THPT ====================

export const THPT_PART1_GENERATORS: ProceduralTemplateFn[] = [
  // 1. Oxyz: Viết PT mặt phẳng đi qua điểm A và có VTPT n (Đề 18 Câu 1)
  () => {
    const x0 = randInt(-3, 3);
    const y0 = randInt(-3, 3);
    const z0 = randInt(-3, 4);
    const A = randNonZero(-3, 3);
    const B = randNonZero(-3, 3);
    const C = randNonZero(-3, 3);
    const D = -(A * x0 + B * y0 + C * z0);
    const plane = (a: number, b: number, c: number, d: number) =>
      `${formatSignedTerm(a, 'x', true)}${formatSignedTerm(b, 'y')}${formatSignedTerm(c, 'z')}${formatSignedTerm(d)} = 0`;
    const correct = plane(A, B, C, D);
    const { options, correctOptionId } = buildChoiceOptions(
      correct,
      [
        plane(A, B, C, -D === D ? D + 2 : -D),
        plane(A, -B, C, D),
        plane(A, B, -C, D === 0 ? 3 : -D),
      ],
      true,
    );
    return makeQuestion(
      {
        lessonId: 'math12_l9',
        branch: 'GEOMETRY',
        topicTag: 'pt_mat_phang_oxyz',
        difficulty: 1,
        prompt: `Trong không gian Oxyz, phương trình mặt phẳng (P) đi qua điểm A(${x0}; ${y0}; ${z0}) và có một vectơ pháp tuyến n = (${A}; ${B}; ${C}) là:`,
        options,
        correctOptionId,
        hint: 'Áp dụng công thức A(x - x₀) + B(y - y₀) + C(z - z₀) = 0.',
        explanation: `(P): ${A}(x - (${x0})) + ${B}(y - (${y0})) + ${C}(z - (${z0})) = 0 ⇔ ${correct}.`,
      },
      'thpt_p1_plane',
    );
  },

  // 2. Oxyz: Điểm thuộc đường thẳng chính tắc (Đề 18 Câu 2, Đề 15.2 Câu 8)
  () => {
    const x0 = randNonZero(-4, 4);
    const y0 = randNonZero(-4, 4);
    const z0 = randNonZero(-4, 4);
    const u1 = randNonZero(-3, 3);
    const u2 = randNonZero(-3, 3);
    const u3 = randNonZero(-3, 3);
    const t = pickOne([0, 1, -1] as const);
    const px = x0 + u1 * t;
    const py = y0 + u2 * t;
    const pz = z0 + u3 * t;
    const correct = `P(${px}; ${py}; ${pz})`;
    const { options, correctOptionId } = buildChoiceOptions(correct, [
      `M(${-x0}; ${-y0}; ${-z0})`,
      `Q(${u1}; ${u2}; ${u3})`,
      `N(${px + 1}; ${py}; ${pz - 1})`,
    ]);
    return makeQuestion(
      {
        lessonId: 'math12_l10',
        branch: 'GEOMETRY',
        topicTag: 'diem_thuoc_dt_oxyz',
        difficulty: 1,
        prompt: 'Trong không gian Oxyz, đường thẳng d dưới đây đi qua điểm nào?',
        formula: `d:\\; \\frac{x ${formatSignedTerm(-x0)}}{${u1}} = \\frac{y ${formatSignedTerm(-y0)}}{${u2}} = \\frac{z ${formatSignedTerm(-z0)}}{${u3}}`,
        options,
        correctOptionId,
        hint: 'Thay tọa độ từng điểm vào phương trình chính tắc để kiểm tra 3 tỉ số bằng nhau.',
        explanation: `Thay P(${px}; ${py}; ${pz}) vào d cho cả 3 tỉ số đều bằng ${t}.`,
      },
      'thpt_p1_linept',
    );
  },

  // 3. Oxyz: Mặt phẳng song song với mặt phẳng (P) cho trước (Đề 9.1 Câu 10)
  () => {
    const A = randInt(1, 3);
    const B = randNonZero(-3, 3);
    const C = randNonZero(-3, 3);
    const D0 = randInt(1, 5);
    const mx = randInt(-2, 3);
    const my = randInt(-3, 3);
    const mz = randInt(-2, 3);
    let D = -(A * mx + B * my + C * mz);
    if (D === D0) D += 1;
    const plane = (a: number, b: number, c: number, d: number) =>
      `${formatSignedTerm(a, 'x', true)}${formatSignedTerm(b, 'y')}${formatSignedTerm(c, 'z')}${formatSignedTerm(d)} = 0`;
    const basePlane = plane(A, B, C, D0);
    const correct = plane(A, B, C, -(A * mx + B * my + C * mz));
    const { options, correctOptionId } = buildChoiceOptions(
      correct,
      [
        plane(A, B, C, A * mx + B * my + C * mz || 5),
        plane(A, -B, C, -(A * mx + B * my + C * mz)),
        plane(A, B, -C, D0 + 2),
      ],
      true,
    );
    return makeQuestion(
      {
        lessonId: 'math12_l9',
        branch: 'GEOMETRY',
        topicTag: 'mp_song_song_oxyz',
        difficulty: 2,
        prompt: `Trong không gian Oxyz, mặt phẳng đi qua M(${mx}; ${my}; ${mz}) và song song với mặt phẳng (P) có phương trình là:`,
        formula: `(P):\\; ${basePlane}`,
        options,
        correctOptionId,
        hint: 'Mặt phẳng song song (P) có cùng VTPT (A; B; C), thay tọa độ M để tìm hệ số tự do D.',
        explanation: `Mặt phẳng có dạng ${formatSignedTerm(A, 'x', true)}${formatSignedTerm(B, 'y')}${formatSignedTerm(C, 'z')} + d = 0. Thay M(${mx}; ${my}; ${mz}) ⇒ d = ${-(A * mx + B * my + C * mz)}.`,
      },
      'thpt_p1_parplane',
    );
  },

  // 4. Oxyz: Tìm m để mặt cầu có bán kính R (Đề 15.2 Câu 12)
  () => {
    const a = randInt(1, 3);
    const b = randNonZero(-3, 3);
    const c = randNonZero(-2, 2);
    const R = randInt(3, 5);
    const sumSq = a * a + b * b + c * c;
    // d = 2m - 1 => R^2 = sumSq - (2m - 1) => 2m = sumSq + 1 - R^2
    const targetSum = sumSq + 1 - R * R;
    const isEven = targetSum % 2 === 0;
    const offset = isEven ? -1 : -2;
    const mAns = (sumSq - offset - R * R) / 2;
    const expr = `x^2 + y^2 + z^2${formatSignedTerm(-2 * a, 'x')}${formatSignedTerm(-2 * b, 'y')}${formatSignedTerm(-2 * c, 'z')} + 2m ${formatSignedTerm(offset)} = 0`;
    const { options, correctOptionId } = buildChoiceOptions(`m = ${mAns}`, [
      `m = ${mAns + 1}`,
      `m = ${mAns - 1}`,
      `m = ${-mAns === mAns ? mAns + 2 : -mAns}`,
    ]);
    return makeQuestion(
      {
        lessonId: 'math12_l10',
        branch: 'GEOMETRY',
        topicTag: 'ban_kinh_mat_cau_tham_so',
        difficulty: 2,
        prompt: `Trong không gian Oxyz, tìm giá trị tham số m để mặt cầu (S) dưới đây có bán kính R = ${R}:`,
        formula: `(S):\\; ${expr}`,
        options,
        correctOptionId,
        hint: 'Tâm I(a; b; c), giải phương trình R² = a² + b² + c² - d.',
        explanation: `Tâm I(${a}; ${b}; ${c}). Ta có ${R}² = ${sumSq} - (2m ${offset}) ⇔ 2m = ${sumSq - offset - R * R} ⇔ m = ${mAns}.`,
      },
      'thpt_p1_sphm',
    );
  },

  // 5. Giải tích 12: Đường tiệm cận xiên y = ax + b + c/(x + d) (Đề 9.1 Câu 3, Đề 9.2 Câu 5)
  () => {
    const a = pickOne([2, -2, 3, -1, 1] as const);
    const b = randNonZero(-4, 4);
    const c = randNonZero(-5, 5);
    const d = randNonZero(-3, 3);
    const tcx = `y = ${formatSignedTerm(a, 'x', true)}${formatSignedTerm(b)}`;
    const { options, correctOptionId } = buildChoiceOptions(
      tcx,
      [
        `y = ${formatSignedTerm(a, 'x', true)}${formatSignedTerm(-b)}`,
        `y = ${formatSignedTerm(-a, 'x', true)}${formatSignedTerm(b)}`,
        `x = ${-d}`,
      ],
      true,
    );
    return makeQuestion(
      {
        lessonId: 'math12_l1',
        branch: 'ALGEBRA',
        topicTag: 'tiem_can_xien',
        difficulty: 1,
        prompt: 'Đường tiệm cận xiên của đồ thị hàm số sau có phương trình là:',
        formula: `y = ${formatSignedTerm(a, 'x', true)}${formatSignedTerm(b)} ${c > 0 ? '+' : '-'} \\frac{${Math.abs(c)}}{x ${formatSignedTerm(d)}}`,
        options,
        correctOptionId,
        hint: 'Khi x → ±∞, phần phân thức tiến về 0 nên tiệm cận xiên chính là phần đa thức bậc nhất.',
        explanation: `Vì lim(x → ±∞) [${c}/(x ${formatSignedTerm(d)})] = 0 nên tiệm cận xiên là ${tcx}.`,
      },
      'thpt_p1_tcx',
    );
  },

  // 6. Cấp số nhân lùi vô hạn S = u1 / (1 - q) (Đề 18 Câu 4)
  () => {
    const u1 = randInt(1, 6);
    const qPair = pickOne([
      { label: '\\frac{1}{2}', num: 1, den: 2 },
      { label: '-\\frac{1}{2}', num: -1, den: 2 },
      { label: '\\frac{1}{3}', num: 1, den: 3 },
      { label: '-\\frac{1}{3}', num: -1, den: 3 },
      { label: '\\frac{1}{4}', num: 1, den: 4 },
    ] as const);
    // S = u1 / (1 - num/den) = (u1 * den) / (den - num)
    const correct = formatFractionLatex(u1 * qPair.den, qPair.den - qPair.num);
    const { options, correctOptionId } = buildChoiceOptions(
      correct,
      [
        formatFractionLatex(u1 * qPair.den, qPair.den + qPair.num),
        formatFractionLatex(u1, qPair.den),
        String(u1 * qPair.den),
      ],
      true,
    );
    return makeQuestion(
      {
        lessonId: 'math11_l3',
        branch: 'ALGEBRA',
        topicTag: 'csn_lui_vo_han',
        difficulty: 1,
        prompt: `Tính tổng S của cấp số nhân lùi vô hạn có số hạng đầu u₁ = ${u1} và công bội q:`,
        formula: `q = ${qPair.label},\\quad S = \\frac{u_1}{1 - q}`,
        options,
        correctOptionId,
        hint: 'Thay u₁ và q vào công thức tổng cấp số nhân lùi vô hạn S = u₁ / (1 - q).',
        explanation: `S = ${u1} / (1 - (${qPair.num}/${qPair.den})) = ${correct}.`,
      },
      'thpt_p1_infgp',
    );
  },

  // 7. Bất phương trình mũ cơ số < 1 (Đề 18 Câu 5, Đề 15.1 Câu 6)
  () => {
    const shift = randInt(1, 5);
    const rhsExp = randInt(1, 3);
    // (1/2)^(x + shift) < (1/2)^rhsExp  <=>  x + shift > rhsExp  <=>  x > rhsExp - shift
    const bound = rhsExp - shift;
    const { options, correctOptionId } = buildChoiceOptions(
      `(${bound}; +\\infty)`,
      [
        `(-\\infty; ${bound})`,
        `[${bound}; +\\infty)`,
        `(${bound + shift}; +\\infty)`,
      ],
      true,
    );
    return makeQuestion(
      {
        lessonId: 'math11_l7',
        branch: 'ALGEBRA',
        topicTag: 'bpt_mu_co_so_nho_hon_1',
        difficulty: 2,
        prompt: 'Tập nghiệm của bất phương trình mũ cơ số nhỏ hơn 1 sau là:',
        formula: `\\left(\\frac{1}{2}\\right)^{x + ${shift}} < \\left(\\frac{1}{2}\\right)^{${rhsExp}}`,
        options,
        correctOptionId,
        hint: 'Chú ý cơ số 1/2 ∈ (0; 1) nên khi bỏ cơ số phải ĐỔI CHIỀU bất đẳng thức!',
        explanation: `Vì 0 < 1/2 < 1 nên x + ${shift} > ${rhsExp} ⇔ x > ${bound} → S = (${bound}; +∞).`,
      },
      'thpt_p1_expbpt',
    );
  },

  // 8. Bất phương trình lôgarit cơ số 0,5 (Đề 9.1 Câu 6)
  () => {
    const shift = randInt(2, 8);
    const k = pickOne([1, 2, 3] as const);
    // log_{0.5}(x - shift) + k > 0  <=>  log_{0.5}(x - shift) > -k  <=>  0 < x - shift < 2^k
    const upper = shift + 2 ** k;
    const { options, correctOptionId } = buildChoiceOptions(
      `(${shift}; ${upper})`,
      [
        `[${shift}; ${upper}]`,
        `(${upper}; +\\infty)`,
        `(-\\infty; ${upper})`,
      ],
      true,
    );
    return makeQuestion(
      {
        lessonId: 'math11_l7',
        branch: 'ALGEBRA',
        topicTag: 'bpt_log_co_so_nho_hon_1',
        difficulty: 2,
        prompt: 'Tìm tập nghiệm của bất phương trình lôgarit sau:',
        formula: `\\log_{0,5}(x - ${shift}) + ${k} > 0`,
        options,
        correctOptionId,
        hint: `Đặt ĐK x > ${shift}. Đổi chiều khi bỏ cơ số 0,5: x - ${shift} < (0,5)^(-${k}) = ${2 ** k}.`,
        explanation: `ĐK x > ${shift}. BPT ⇔ log₀,₅(x - ${shift}) > -${k} ⇔ x - ${shift} < ${2 ** k} ⇔ x < ${upper} → S = (${shift}; ${upper}).`,
      },
      'thpt_p1_logbpt',
    );
  },

  // 9. Nguyên hàm lượng giác / hàm mũ cơ bản (Đề 18 Câu 11, Đề 15.1 Câu 1, Đề 9.2 Câu 9)
  () => {
    const k = randInt(2, 6);
    const mode = pickOne(['sin', 'cos', 'exp'] as const);
    if (mode === 'sin') {
      const { options, correctOptionId } = buildChoiceOptions(
        `-${k}\\cos x + C`,
        [`${k}\\cos x + C`, `-\\cos x + C`, `${k}\\sin x + C`],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math12_l6',
          branch: 'ALGEBRA',
          topicTag: 'nguyen_ham_luong_giac',
          difficulty: 1,
          prompt: 'Họ tất cả các nguyên hàm của hàm số lượng giác sau là:',
          formula: `f(x) = ${k}\\sin x`,
          options,
          correctOptionId,
          hint: 'Nhớ ∫sin x dx = -cos x + C (có dấu trừ!).',
          explanation: `∫${k}sin x dx = -${k}cos x + C.`,
        },
        'thpt_p1_primsin',
      );
    }
    if (mode === 'cos') {
      const c = randInt(1, 5);
      const { options, correctOptionId } = buildChoiceOptions(
        `\\sin x + ${c}x + C`,
        [`-\\sin x + ${c}x + C`, `\\cos x + ${c}x + C`, `\\sin x + C`],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math12_l6',
          branch: 'ALGEBRA',
          topicTag: 'nguyen_ham_luong_giac',
          difficulty: 1,
          prompt: 'Họ tất cả các nguyên hàm của hàm số sau là:',
          formula: `f(x) = \\cos x + ${c}`,
          options,
          correctOptionId,
          hint: 'Nhớ ∫cos x dx = sin x + C và ∫c dx = cx.',
          explanation: `∫(cos x + ${c})dx = sin x + ${c}x + C.`,
        },
        'thpt_p1_primcos',
      );
    }
    const base = pickOne([3, 5, 7] as const);
    const { options, correctOptionId } = buildChoiceOptions(
      `\\frac{${base}^x}{\\ln ${base}} + C`,
      [`${base}^x \\ln ${base} + C`, `${base}^x + C`, `\\frac{${base}^{x+1}}{x+1} + C`],
      true,
    );
    return makeQuestion(
      {
        lessonId: 'math12_l6',
        branch: 'ALGEBRA',
        topicTag: 'nguyen_ham_mu',
        difficulty: 1,
        prompt: 'Họ nguyên hàm của hàm số mũ sau là:',
        formula: `f(x) = ${base}^x`,
        options,
        correctOptionId,
        hint: 'Công thức chuẩn: ∫a^x dx = a^x / ln(a) + C.',
        explanation: `Theo bảng nguyên hàm cơ bản: ∫${base}^x dx = ${base}^x / ln(${base}) + C.`,
      },
      'thpt_p1_primexp',
    );
  },

  // 10. Thể tích vật thể có thiết diện tam giác đều (Đề 15.1 Câu 2)
  () => {
    const b = pickOne([1, 2, 3] as const);
    // V = ∫_0^b (√3 / 4) x^2 dx = (√3 * b^3) / 12
    const num = b * b * b;
    const g = gcd(num, 12);
    const sn = num / g;
    const sd = 12 / g;
    const correct =
      sd === 1
        ? `${sn === 1 ? '' : sn}\\sqrt{3}`
        : `\\frac{${sn === 1 ? '' : sn}\\sqrt{3}}{${sd}}`;
    const { options, correctOptionId } = buildChoiceOptions(
      correct,
      [
        `\\frac{${sn === 1 ? '' : sn}\\sqrt{3}\\pi}{${sd}}`,
        `\\frac{${num}}{4}`,
        `\\frac{${num}\\pi}{3}`,
      ],
      true,
    );
    return makeQuestion(
      {
        lessonId: 'math12_l7',
        branch: 'ALGEBRA',
        topicTag: 'the_tich_thiet_dien',
        difficulty: 2,
        prompt: `Tính thể tích V của vật thể giới hạn bởi hai mặt phẳng x = 0 và x = ${b}, biết thiết diện cắt bởi mặt phẳng vuông góc trục Ox tại hoành độ x (0 ≤ x ≤ ${b}) là tam giác đều cạnh x:`,
        formula: `V = \\int_0^{${b}} S(x)\\,dx,\\quad S(x) = \\frac{\\sqrt{3}}{4}x^2`,
        options,
        correctOptionId,
        hint: 'Vật thể thiết diện KHÔNG nhân π; tính trực tiếp ∫₀^b (√3/4)x² dx.',
        explanation: `V = (√3/4) · [x³/3] từ 0 đến ${b} = (${num}√3)/12 = ${correct}.`,
      },
      'thpt_p1_slice',
    );
  },

  // 11. Thống kê ghép nhóm 12: Khoảng tứ phân vị ΔQ = Q3 - Q1 (Đề 18 Câu 12)
  () => {
    const f1 = randInt(15, 25);
    const f2 = randInt(30, 40);
    const f3 = randInt(30, 42);
    const f4 = randInt(12, 20);
    const f5 = randInt(5, 12);
    const n = f1 + f2 + f3 + f4 + f5;
    // Q1 nằm ở [20; 40) vì f1 < n/4 < f1+f2
    const q1Pos = n / 4;
    const q3Pos = (3 * n) / 4;
    const Q1 = 20 + ((q1Pos - f1) / f2) * 20;
    const cf2 = f1 + f2;
    const Q3 =
      q3Pos <= cf2 + f3
        ? 40 + ((q3Pos - cf2) / f3) * 20
        : 60 + ((q3Pos - cf2 - f3) / f4) * 20;
    const iqr = Number((Q3 - Q1).toFixed(1));
    const { options, correctOptionId } = buildChoiceOptions(String(iqr), [
      String(Number((iqr + 6.4).toFixed(1))),
      String(Number(Math.max(5, iqr - 5.8).toFixed(1))),
      String(Number(Q3.toFixed(1))),
    ]);
    return makeQuestion(
      {
        lessonId: 'math12_l5',
        branch: 'PROB_STATS',
        topicTag: 'khoang_tu_phan_vi',
        difficulty: 2,
        prompt: `Thống kê điểm thi của ${n} học sinh theo 5 nhóm: [0;20): ${f1} HS | [20;40): ${f2} HS | [40;60): ${f3} HS | [60;80): ${f4} HS | [80;100): ${f5} HS. Khoảng tứ phân vị ΔQ = Q₃ - Q₁ (làm tròn hàng phần mười) bằng:`,
        options,
        correctOptionId,
        hint: `Tính n/4 = ${q1Pos.toFixed(2)} để tìm Q₁, tính 3n/4 = ${q3Pos.toFixed(2)} để tìm Q₃, rồi lấy Q₃ - Q₁.`,
        explanation: `Q₁ ≈ ${Q1.toFixed(2)}, Q₃ ≈ ${Q3.toFixed(2)} ⇒ ΔQ = Q₃ - Q₁ ≈ ${iqr}.`,
      },
      'thpt_p1_iqr',
    );
  },

  // 12. Oxyz: VTCP cùng phương & Tọa độ vectơ i, j, k (Đề 9.1 Câu 9, Đề 15.1 Câu 11)
  () => {
    const u1 = randNonZero(-4, 4);
    const u2 = randNonZero(-4, 4);
    const u3 = randNonZero(-4, 4);
    const k = pickOne([-2, -3, 2, 3] as const);
    const correct = `(${k * u1}; ${k * u2}; ${k * u3})`;
    const { options, correctOptionId } = buildChoiceOptions(correct, [
      `(${k * u1}; ${-k * u2}; ${k * u3})`,
      `(${u1}; ${-u2}; ${u3})`,
      `(${k * u1}; ${k * u2}; ${-k * u3})`,
    ]);
    return makeQuestion(
      {
        lessonId: 'math12_l10',
        branch: 'GEOMETRY',
        topicTag: 'vtcp_cung_phuong',
        difficulty: 1,
        prompt: 'Trong không gian Oxyz, vectơ nào sau đây là một vectơ chỉ phương của đường thẳng d?',
        formula: `d:\\; \\frac{x - 1}{${u1}} = \\frac{y + 2}{${u2}} = \\frac{z - 3}{${u3}}`,
        options,
        correctOptionId,
        hint: 'Mọi vectơ k·u (k ≠ 0) cùng phương với mẫu số (u₁; u₂; u₃) đều là vectơ chỉ phương của d.',
        explanation: `Đường thẳng có VTCP u = (${u1}; ${u2}; ${u3}), nhân với k = ${k} được (${k * u1}; ${k * u2}; ${k * u3}).`,
      },
      'thpt_p1_collinear',
    );
  },
];

// ==================== PHẦN II: 4 CÂU ĐÚNG / SAI (MỖI CÂU 4 Ý a, b, c, d) ====================

function genPart2TrigFunc(): TrueFalseQuestion {
  // Theo Đề 18 Câu 1 & Đề 15.2 Câu 13: f(x) = sin(kx) + kx trên [0; π]
  const k = pickOne([2, 4] as const);
  const fPi = k;
  const cFalse = pickOne([true, false] as const);
  const dTrue = pickOne([true, false] as const);
  return {
    id: `thpt_p2_trig_${Date.now()}_${randInt(10, 99)}`,
    topicTag: 'ham_so_luong_giac_ds',
    branch: 'ALGEBRA',
    stem: 'Cho hàm số lượng giác sau trên đoạn [0; π]:',
    formula: `f(x) = \\sin(${k}x) + ${k}x`,
    statements: [
      {
        id: 'a',
        text: `Giá trị tại hai đầu mút là f(0) = 0 và f(π) = ${fPi}π.`,
        isTrue: true,
        explanation: `f(0) = sin(0) + 0 = 0; f(π) = sin(${k}π) + ${k}π = ${fPi}π → Đúng.`,
      },
      {
        id: 'b',
        text: `Đạo hàm của hàm số đã cho là f'(x) = ${k}cos(${k}x) + ${k}.`,
        isTrue: true,
        explanation: `(sin(${k}x) + ${k}x)' = ${k}cos(${k}x) + ${k} → Đúng.`,
      },
      {
        id: 'c',
        text: cFalse
          ? `Phương trình f'(x) = 0 có nghiệm trên đoạn [0; π] là x = 0 và x = π.`
          : `Hàm số f(x) luôn đồng biến trên đoạn [0; π] vì f'(x) ≥ 0 với mọi x ∈ ℝ.`,
        isTrue: !cFalse,
        explanation: cFalse
          ? `f'(x) = 0 ⇔ cos(${k}x) = -1, tại x = 0 thì cos(0) = 1 ≠ -1 → Sai.`
          : `Vì cos(${k}x) ≥ -1 nên f'(x) = ${k}(cos(${k}x) + 1) ≥ 0 ∀x ∈ ℝ (bằng 0 tại hữu hạn điểm) → Đúng.`,
      },
      {
        id: 'd',
        text: dTrue
          ? `Giá trị lớn nhất của hàm số f(x) trên đoạn [0; π] bằng ${fPi}π.`
          : `Giá trị lớn nhất của hàm số f(x) trên đoạn [0; π] bằng ${fPi / 2}π.`,
        isTrue: dTrue,
        explanation: `Vì hàm đồng biến trên [0; π] nên max f(x) = f(π) = ${fPi}π → ${dTrue ? 'Đúng' : 'Sai'}.`,
      },
    ],
  };
}

function genPart2MotionIntegral(): TrueFalseQuestion {
  // Theo Đề 15.2 Câu 14: Ô tô nhanh dần đều v1(t) = at trong t1 giây, sau đó phanh gấp gia tốc -b đến dừng
  const a = pickOne([2, 3, 4] as const);
  const t1 = pickOne([8, 10, 12] as const);
  const vBrake = a * t1; // m/s
  const decel = pickOne([4, 6, 8] as const);
  const tStop = Number((vBrake / decel).toFixed(2));
  const s1 = (a * t1 * t1) / 2;
  const s2 = Number(((vBrake * tStop) / 2).toFixed(2));
  const sTotal = Number((s1 + s2).toFixed(2));
  const cRight = pickOne([true, false] as const);
  const dRight = pickOne([true, false] as const);

  return {
    id: `thpt_p2_motion_${Date.now()}_${randInt(10, 99)}`,
    topicTag: 'ung_dung_tich_phan_chuyen_dong',
    branch: 'ALGEBRA',
    stem: `Một ô tô bắt đầu chuyển động nhanh dần đều từ trạng thái đứng yên với vận tốc v₁(t) = ${a}t (m/s). Sau khi đi được ${t1} giây, ô tô gặp chướng ngại vật và phanh gấp, chuyển động chậm dần đều với gia tốc a = -${decel} (m/s²) cho đến khi dừng hẳn.`,
    statements: [
      {
        id: 'a',
        text: `Quãng đường ô tô đi được trong giai đoạn nhanh dần đều là ${s1} m.`,
        isTrue: true,
        explanation: `S₁ = ∫₀^${t1} ${a}t dt = ${a / 2}·${t1}² = ${s1} m → Đúng.`,
      },
      {
        id: 'b',
        text: `Vận tốc của ô tô ngay tại thời điểm bắt đầu đạp phanh là ${vBrake} m/s.`,
        isTrue: true,
        explanation: `v₁(${t1}) = ${a} × ${t1} = ${vBrake} m/s → Đúng.`,
      },
      {
        id: 'c',
        text: `Thời gian từ lúc đạp phanh đến khi xe dừng hẳn là ${cRight ? tStop : Number((tStop + 1.5).toFixed(2))} giây.`,
        isTrue: cRight,
        explanation: `v₂(t) = -${decel}t + ${vBrake} = 0 ⇔ t = ${vBrake}/${decel} = ${tStop} giây → ${cRight ? 'Đúng' : 'Sai'}.`,
      },
      {
        id: 'd',
        text: `Tổng quãng đường ô tô đi được từ lúc xuất phát đến khi dừng hẳn là ${dRight ? sTotal : Number((sTotal - 12).toFixed(2))} m.`,
        isTrue: dRight,
        explanation: `S₂ = ∫₀^${tStop} (-${decel}t + ${vBrake})dt = ${s2} m ⇒ S_tổng = ${s1} + ${s2} = ${sTotal} m → ${dRight ? 'Đúng' : 'Sai'}.`,
      },
    ],
  };
}

function genPart2BayesMedical(): TrueFalseQuestion {
  // Theo Đề 18 Câu 3 & Đề 9.1 Câu 15: Xác suất toàn phần & Công thức Bayes chẩn đoán bệnh
  const pPct = pickOne([2, 4, 5, 10] as const);
  const sensPct = pickOne([95, 98, 99] as const);
  const specPct = pickOne([95, 96, 98] as const);
  const pA = pPct / 100;
  const pNotA = Number((1 - pA).toFixed(2));
  const pBgivenA = sensPct / 100;
  const pBgivenNotA = Number(((100 - specPct) / 100).toFixed(2));
  const pB = Number((pA * pBgivenA + pNotA * pBgivenNotA).toFixed(4));
  const pAgivenB = Number(((pA * pBgivenA) / pB).toFixed(3));
  const bTrue = pickOne([true, false] as const);
  const dTrue = pickOne([true, false] as const);

  return {
    id: `thpt_p2_bayes_${Date.now()}_${randInt(10, 99)}`,
    topicTag: 'xac_suat_bayes_thuc_te',
    branch: 'PROB_STATS',
    stem: `Một căn bệnh X có ${pPct}% dân số mắc phải. Với người bị bệnh, xét nghiệm cho kết quả dương tính đúng ${sensPct}%; với người không mắc bệnh, xét nghiệm chẩn đoán đúng (âm tính) ${specPct}%. Chọn ngẫu nhiên một người đi kiểm tra bệnh X.`,
    statements: [
      {
        id: 'a',
        text: `Xác suất để người đó mắc bệnh khi chưa kiểm tra là ${pA}.`,
        isTrue: true,
        explanation: `Theo giả thiết P(A) = ${pPct}% = ${pA} → Đúng.`,
      },
      {
        id: 'b',
        text: `Xác suất người không mắc bệnh nhưng nhận kết quả dương tính là ${bTrue ? pBgivenNotA : pBgivenA}.`,
        isTrue: bTrue,
        explanation: `P(B | Ā) = 1 - ${specPct}% = ${pBgivenNotA} → ${bTrue ? 'Đúng' : 'Sai'}.`,
      },
      {
        id: 'c',
        text: `Xác suất để người được chọn có kết quả xét nghiệm dương tính là ${pB}.`,
        isTrue: true,
        explanation: `P(B) = ${pA}·${pBgivenA} + ${pNotA}·${pBgivenNotA} = ${pB} → Đúng.`,
      },
      {
        id: 'd',
        text: `Biết kết quả xét nghiệm là dương tính, xác suất người đó thực sự mắc bệnh (làm tròn 3 chữ số thập phân) là ${dTrue ? pAgivenB : Number(Math.min(0.99, pAgivenB + 0.15).toFixed(3))}.`,
        isTrue: dTrue,
        explanation: `Theo công thức Bayes: P(A | B) = (${pA}·${pBgivenA}) / ${pB} ≈ ${pAgivenB} → ${dTrue ? 'Đúng' : 'Sai'}.`,
      },
    ],
  };
}

function genPart2DroneOxyz(): TrueFalseQuestion {
  // Theo Đề 9.1 Câu 14: Hai drone bay từ O(0;0;0) -> A(x1; -y1; z1) và B(-x2; y2; z2)
  const east1 = pickOne([30, 40, 50] as const);
  const south1 = pickOne([40, 60] as const);
  const h1 = pickOne([30, 50] as const);
  const west2 = pickOne([20, 30] as const);
  const north2 = pickOne([30, 40] as const);
  const h2 = pickOne([20, 30] as const);
  // A(east1, -south1, h1), B(-west2, north2, h2)
  const dx = -west2 - east1;
  const dy = north2 + south1;
  const dz = h2 - h1;
  const distAB = Number(Math.sqrt(dx * dx + dy * dy + dz * dz).toFixed(2));
  const distOA = Number(Math.sqrt(east1 ** 2 + south1 ** 2 + h1 ** 2).toFixed(2));
  const distOB = Number(Math.sqrt(west2 ** 2 + north2 ** 2 + h2 ** 2).toFixed(2));
  // Đối xứng A' qua (Oxy) là (east1, -south1, -h1) => min(MA + MB) = A'B
  const minSum = Number(Math.sqrt(dx * dx + dy * dy + (h2 + h1) ** 2).toFixed(2));
  const bTrue = pickOne([true, false] as const);

  return {
    id: `thpt_p2_drone_${Date.now()}_${randInt(10, 99)}`,
    topicTag: 'hinh_hoc_oxyz_drone',
    branch: 'GEOMETRY',
    stem: `Hai drone cùng xuất phát tại gốc O(0;0;0) trên mặt đất (Oxy), Ox hướng Đông, Oy hướng Bắc, Oz hướng lên. Drone 1 bay tới vị trí cách O về phía Đông ${east1}m, phía Nam ${south1}m, cao ${h1}m. Drone 2 bay tới vị trí cách O về phía Tây ${west2}m, phía Bắc ${north2}m, cao ${h2}m. (Làm tròn đến hàng phần trăm):`,
    statements: [
      {
        id: 'a',
        text: `Khoảng cách giữa hai chiếc drone tại thời điểm đang xét là ${distAB} m.`,
        isTrue: true,
        explanation: `A(${east1}; -${south1}; ${h1}), B(-${west2}; ${north2}; ${h2}) ⇒ AB = √(${dx}² + ${dy}² + ${dz}²) ≈ ${distAB} m → Đúng.`,
      },
      {
        id: 'b',
        text: `Drone thứ nhất cách điểm xuất phát O một khoảng bằng ${bTrue ? distOA : Number((distOA + 2.4).toFixed(2))} m.`,
        isTrue: bTrue,
        explanation: `OA = √(${east1}² + (-${south1})² + ${h1}²) ≈ ${distOA} m → ${bTrue ? 'Đúng' : 'Sai'}.`,
      },
      {
        id: 'c',
        text: `Tổng khoảng cách nhỏ nhất từ một điểm M trên mặt đất (Oxy) tới hai drone bằng ${minSum} m.`,
        isTrue: true,
        explanation: `Lấy A'(${east1}; -${south1}; -${h1}) đối xứng A qua (Oxy) ⇒ min(MA + MB) = A'B = √(${dx}² + ${dy}² + ${h1 + h2}²) ≈ ${minSum} m → Đúng.`,
      },
      {
        id: 'd',
        text: `Drone thứ hai cách điểm xuất phát O một khoảng bằng ${distOB} m.`,
        isTrue: true,
        explanation: `OB = √((-${west2})² + ${north2}² + ${h2}²) ≈ ${distOB} m → Đúng.`,
      },
    ],
  };
}

function genPart2RationalFunc(): TrueFalseQuestion {
  // Theo Đề 9.1 Câu 16: y = x - a + k^2 / (x + b)
  const b = pickOne([1, 2, 3] as const);
  const k = pickOne([2, 3, 4] as const);
  const a = randInt(1, 3);
  const x1 = -b - k;
  const x2 = -b + k;
  const yCD = x1 - a - k;
  const yCT = x2 - a + k;
  return {
    id: `thpt_p2_rat_${Date.now()}_${randInt(10, 99)}`,
    topicTag: 'ham_phan_thuc_ds',
    branch: 'ALGEBRA',
    stem: 'Cho hàm số phân thức bậc hai trên bậc nhất sau:',
    formula: `y = x - ${a} + \\frac{${k * k}}{x + ${b}}`,
    statements: [
      {
        id: 'a',
        text: `Tập xác định của hàm số là D = ℝ \\ {-${b}}.`,
        isTrue: true,
        explanation: `Mẫu thức x + ${b} ≠ 0 ⇔ x ≠ -${b} → Đúng.`,
      },
      {
        id: 'b',
        text: `Đạo hàm của hàm số là y' = 1 - ${k * k}/(x + ${b})² với mọi x ≠ -${b}.`,
        isTrue: true,
        explanation: `(x - ${a} + ${k * k}/(x + ${b}))' = 1 - ${k * k}/(x + ${b})² → Đúng.`,
      },
      {
        id: 'c',
        text: `Hàm số đồng biến trên các khoảng (-∞; ${x1}) và (${x2}; +∞).`,
        isTrue: true,
        explanation: `y' = 0 ⇔ (x + ${b})² = ${k * k} ⇔ x = ${x1} hoặc x = ${x2}; y' > 0 ngoài hai nghiệm → Đúng.`,
      },
      {
        id: 'd',
        text: `Giá trị cực đại của hàm số lớn hơn giá trị cực tiểu của hàm số.`,
        isTrue: false,
        explanation: `y_CĐ = f(${x1}) = ${yCD} < y_CT = f(${x2}) = ${yCT} → Sai (đặc trưng của hàm phân thức có tiệm cận đứng!).`,
      },
    ],
  };
}

const THPT_PART2_POOL = [
  genPart2TrigFunc,
  genPart2MotionIntegral,
  genPart2BayesMedical,
  genPart2DroneOxyz,
  genPart2RationalFunc,
];

// ==================== PHẦN III: 6 CÂU TRẢ LỜI NGẮN (ĐIỀN SỐ CHUẨN ĐỀ THI THPT) ====================

const THPT_PART3_POOL: (() => ShortAnswerQuestion)[] = [
  // 1. Hình lập phương cạnh a: d(A, (A'BD)) = a√3 / 3 (Đề 18 Phần III Câu 1)
  () => {
    const a = pickOne([3, 4, 5, 6, 8, 9, 12] as const);
    const ans = Number(((a * Math.sqrt(3)) / 3).toFixed(1));
    return {
      id: `thpt_p3_cube_${Date.now()}_${randInt(10, 99)}`,
      topicTag: 'khoang_cach_lap_phuong',
      branch: 'GEOMETRY',
      difficulty: 2,
      prompt: `Cho hình lập phương ABCD.A'B'C'D' có cạnh bằng ${a}. Khoảng cách từ điểm A tới mặt phẳng (A'BD) bằng bao nhiêu? (Làm tròn kết quả đến hàng phần mười).`,
      answer: ans,
      tolerance: 0.1,
      hint: 'Trong hình lập phương cạnh a, d(A, (A\'BD)) = a√3 / 3 (chứng minh bằng thể tích tứ diện A.A\'BD hoặc hệ thức lượng).',
      explanation: `Áp dụng công thức nhanh / thể tích tứ diện vuông: 1/d² = 1/a² + 1/a² + 1/a² = 3/a² ⇒ d = ${a}√3 / 3 ≈ ${ans}.`,
    };
  },

  // 2. Đánh số trang sách có N trang (Đề 18 Phần III Câu 2)
  () => {
    const pages = randInt(125, 480);
    const digits = 9 + 90 * 2 + (pages - 99) * 3;
    return {
      id: `thpt_p3_pages_${Date.now()}_${randInt(10, 99)}`,
      topicTag: 'to_hop_danh_so_trang',
      branch: 'PROB_STATS',
      difficulty: 1,
      prompt: `Một cuốn tiểu thuyết có ${pages} trang (đánh số từ trang 1 đến trang ${pages}). Hỏi cần dùng tổng cộng bao nhiêu lượt chữ số để đánh số trang cho cuốn sách đó?`,
      answer: digits,
      tolerance: 0,
      unit: 'chữ số',
      hint: 'Tách 3 nhóm: 1–9 (1 chữ số), 10–99 (2 chữ số), 100–N (3 chữ số).',
      explanation: `Từ 1–9 có 9 chữ số; 10–99 có 90×2 = 180 chữ số; 100–${pages} có ${pages - 99}×3 = ${(pages - 99) * 3} chữ số ⇒ Tổng = ${digits}.`,
    };
  },

  // 3. Quy hoạch tuyến tính: Cửa hàng điện lạnh tối ưu lợi nhuận (Đề 15.1 Phần III Câu 18)
  () => {
    const cap = pickOne([100, 120, 150] as const);
    // Giá máy 2 chiều = 20tr, 1 chiều = 10tr; vốn tối đa = 10 * (cap + 20)
    const xOpt = 20;
    const yOpt = cap - xOpt;
    const capitalBil = Number(((20 * xOpt + 10 * yOpt) / 1000).toFixed(2));
    const ans = xOpt * xOpt + yOpt * yOpt;
    return {
      id: `thpt_p3_lp_${Date.now()}_${randInt(10, 99)}`,
      topicTag: 'quy_hoach_tuyen_tinh',
      branch: 'ALGEBRA',
      difficulty: 3,
      prompt: `Một cửa hàng điện lạnh nhập x máy điều hòa 2 chiều (giá 20 triệu/máy, lãi 3,5 triệu/máy) và y máy 1 chiều (giá 10 triệu/máy, lãi 2 triệu/máy) với tổng vốn không quá ${capitalBil} tỉ đồng và tổng số máy không quá ${cap} chiếc. Tìm x² + y² để lợi nhuận đạt lớn nhất.`,
      answer: ans,
      tolerance: 0,
      hint: `Giải giao điểm của x + y = ${cap} và 20x + 10y = ${capitalBil * 1000}, rồi kiểm tra lợi nhuận F = 3,5x + 2y tại các đỉnh miền nghiệm.`,
      explanation: `Giao điểm hai biên là x = ${xOpt}, y = ${yOpt} cho lợi nhuận lớn nhất F = ${3.5 * xOpt + 2 * yOpt} triệu đồng ⇒ x² + y² = ${xOpt}² + ${yOpt}² = ${ans}.`,
    };
  },

  // 4. Vệ tinh Beidou/Galileo Oxyz: Cực trị MA + MB trên mặt cầu Trái Đất (Đề 18 Phần III Câu 4 & Bộ đề 1, 2)
  () => {
    const R = 6.4;
    const d = pickOne([25, 30, 36, 40] as const);
    // M0 = (R/√2, R/√2, 0) => T_min = 2 * sqrt(R^2 - sqrt(2)*R*d + d^2)
    const tMin = 2 * Math.sqrt(R * R - Math.SQRT2 * R * d + d * d);
    const ans = Number(tMin.toFixed(1));
    return {
      id: `thpt_p3_sat_${Date.now()}_${randInt(10, 99)}`,
      topicTag: 'cuc_tri_mat_cau_oxyz',
      branch: 'GEOMETRY',
      difficulty: 3,
      prompt: `Coi Trái Đất là khối cầu tâm O(0;0;0) bán kính R = ${R} (nghìn km) trong hệ trục Oxyz. Hai vệ tinh ở tọa độ A(${d}; 0; 0) và B(0; ${d}; 0). Xét điểm M thuộc bề mặt Trái Đất. Tìm giá trị nhỏ nhất của T = MA + MB (đơn vị nghìn km, làm tròn hàng phần chục).`,
      answer: ans,
      tolerance: 0.1,
      unit: 'nghìn km',
      hint: 'Theo tính đối xứng trên mặt phẳng (Oxy), M tối ưu nằm trên tia phân giác góc AOB thuộc đường tròn lớn: M₀(R/√2; R/√2; 0).',
      explanation: `T_min = 2·M₀A = 2√(${R}² - ${R}√2·${d} + ${d}²) ≈ ${ans} (nghìn km).`,
    };
  },

  // 5. Xác suất trò chơi luân phiên vô hạn (Đề 18 Phần III Câu 6 & Bộ đề 1, 2)
  () => {
    const scenario = pickOne([
      { N: 20, k1: 4, k2: 5 },
      { N: 25, k1: 6, k2: 5 },
      { N: 30, k1: 5, k2: 6 },
      { N: 24, k1: 4, k2: 6 },
    ] as const);
    const c1 = Math.floor(scenario.N / scenario.k1);
    const c2 = Math.floor(scenario.N / scenario.k2);
    // p1 = c1/N, q1 = (N-c1)/N; p2 = c2/N, q2 = (N-c2)/N
    // P(Bình thắng) = q1*p2 / (1 - q1*q2) = (N-c1)*c2 / (N^2 - (N-c1)*(N-c2))
    const num = (scenario.N - c1) * c2;
    const den = scenario.N * scenario.N - (scenario.N - c1) * (scenario.N - c2);
    const g = gcd(num, den);
    const a = num / g;
    const b = den / g;
    const ans = a - b;
    return {
      id: `thpt_p3_game_${Date.now()}_${randInt(10, 99)}`,
      topicTag: 'xac_suat_luan_phien_vo_han',
      branch: 'PROB_STATS',
      difficulty: 3,
      prompt: `Một hộp có ${scenario.N} thẻ đánh số từ 1 đến ${scenario.N}. An và Bình lần lượt rút ngẫu nhiên 1 thẻ rồi trả lại hộp (An chơi trước). An thắng nếu rút được số chia hết cho ${scenario.k1}, Bình thắng nếu rút được số chia hết cho ${scenario.k2}. Xác suất để Bình thắng là phân số tối giản a/b. Tính a - b:`,
      answer: ans,
      tolerance: 0,
      hint: 'Dùng cấp số nhân lùi vô hạn: P(Bình thắng) = [(1 - p₁)p₂] / [1 - (1 - p₁)(1 - p₂)].',
      explanation: `p₁ = ${c1}/${scenario.N}, p₂ = ${c2}/${scenario.N} ⇒ P = ${a}/${b} ⇒ a - b = ${a} - ${b} = ${ans}.`,
    };
  },

  // 6. Máy bay & Ra đa — Đạo hàm hàm hợp (Đề 15.1 Phần III Câu 22)
  () => {
    const h = pickOne([6, 8, 10, 12] as const);
    const s = h + pickOne([4, 6, 8] as const);
    const ds = pickOne([420, 480, 546, 600] as const);
    const x = Math.sqrt(s * s - h * h);
    const v = Math.round((s * ds) / x);
    return {
      id: `thpt_p3_radar_${Date.now()}_${randInt(10, 99)}`,
      topicTag: 'dao_ham_ham_hop_radar',
      branch: 'ALGEBRA',
      difficulty: 3,
      prompt: `Một máy bay bay ngang ở độ cao không đổi ${h} km so với mặt đất. Khi máy bay cách trạm ra đa mặt đất đúng ${s} km, ra đa đo được khoảng cách từ máy bay đến ra đa đang tăng với tốc độ ${ds} km/h. Tính vận tốc thực của máy bay (km/h, làm tròn đến hàng đơn vị).`,
      answer: v,
      tolerance: 1,
      unit: 'km/h',
      hint: 'Từ s²(t) = x²(t) + h², lấy đạo hàm hai vế theo t: s·s\' = x·x\' ⇒ v = (s·s\') / √(s² - h²).',
      explanation: `x = √(${s}² - ${h}²) ≈ ${x.toFixed(2)} km ⇒ v = (${s} × ${ds}) / ${x.toFixed(2)} ≈ ${v} km/h.`,
    };
  },
];

export function generateThptFullExam(): ThptFullExam {
  // Phần I: 12 câu (1 câu từ mỗi dạng trong 12 dạng chuẩn đề thi THPT)
  const part1 = shuffle(THPT_PART1_GENERATORS).map((fn, idx) => fn(idx));
  // Phần II: 4 câu Đúng/Sai (chọn 4 dạng khác nhau từ 5 dạng thực tế)
  const part2 = shuffle(THPT_PART2_POOL)
    .slice(0, 4)
    .map((fn) => fn());
  // Phần III: 6 câu Trả lời ngắn (đủ 6 dạng)
  const part3 = THPT_PART3_POOL.map((fn) => fn());

  return {
    examCode: `THPT-2026-${randInt(101, 999)}`,
    part1,
    part2,
    part3,
  };
}

export function scoreTrueFalseQuestion(correctCount: number): number {
  if (correctCount === 4) return 1.0;
  if (correctCount === 3) return 0.5;
  if (correctCount === 2) return 0.25;
  if (correctCount === 1) return 0.1;
  return 0;
}

export function parseVietnameseNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s+/g, '').replace(',', '.');
  if (!cleaned) return null;
  const val = Number(cleaned);
  return Number.isFinite(val) ? val : null;
}
