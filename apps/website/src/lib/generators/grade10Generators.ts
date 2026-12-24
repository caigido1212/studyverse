import {
  ProceduralTemplateFn,
  buildChoiceOptions,
  formatFractionLatex,
  formatSignedTerm,
  makeQuestion,
  pickOne,
  randInt,
  randNonZero,
} from './helpers';

const PYTHAGOREAN_TRIPLES: readonly [number, number, number][] = [
  [3, 4, 5],
  [4, 3, 5],
  [5, 12, 13],
  [12, 5, 13],
  [6, 8, 10],
  [8, 6, 10],
  [8, 15, 17],
  [9, 12, 15],
];

export const GRADE_10_GENERATORS: Record<string, ProceduralTemplateFn[]> = {
  // ==================== BÀI 1: MỆNH ĐỀ LOGIC (ĐẠI SỐ) ====================
  math10_l1: [
    () => {
      const k = randInt(1, 9);
      const op = pickOne(['>', '\\ge', '<', '\\le'] as const);
      const negOp = op === '>' ? '\\le' : op === '\\ge' ? '<' : op === '<' ? '\\ge' : '>';
      const quant = pickOne(['\\forall', '\\exists'] as const);
      const negQuant = quant === '\\forall' ? '\\exists' : '\\forall';
      const correct = `${negQuant} x \\in \\mathbb{R},\\; x^2 + ${k} ${negOp} 0`;
      const { options, correctOptionId } = buildChoiceOptions(
        correct,
        [
          `${quant} x \\in \\mathbb{R},\\; x^2 + ${k} ${negOp} 0`,
          `${negQuant} x \\in \\mathbb{R},\\; x^2 + ${k} ${op} 0`,
          `${negQuant} x \\in \\mathbb{R},\\; x^2 - ${k} ${negOp} 0`,
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math10_l1',
          branch: 'ALGEBRA',
          topicTag: 'phu_dinh_luong_tu',
          difficulty: 1,
          prompt: 'Tìm mệnh đề phủ định của mệnh đề P dưới đây:',
          formula: `P:\\; ${quant} x \\in \\mathbb{R},\\; x^2 + ${k} ${op} 0`,
          options,
          correctOptionId,
          hint: 'Đổi lượng từ ∀ ↔ ∃ và phủ định chính xác dấu bất đẳng thức (> ↔ ≤, ≥ ↔ <).',
          explanation: `Phủ định của ${quant} là ${negQuant}, phủ định của ${op} là ${negOp}.`,
        },
        'm10l1_neg',
      );
    },
    () => {
      const a = randInt(2, 6);
      const b = a * randInt(2, 5);
      const correct = `"n chia hết cho ${b}" là điều kiện đủ để "n chia hết cho ${a}"`;
      const { options, correctOptionId } = buildChoiceOptions(correct, [
        `"n chia hết cho ${b}" là điều kiện cần để "n chia hết cho ${a}"`,
        `"n chia hết cho ${a}" là điều kiện đủ để "n chia hết cho ${b}"`,
        `"n chia hết cho ${b}" là điều kiện cần và đủ để "n chia hết cho ${a}"`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l1',
          branch: 'ALGEBRA',
          topicTag: 'dieu_kien_can_du',
          difficulty: 2,
          prompt: `Xét định lý đúng (với n ∈ ℤ): "Nếu n chia hết cho ${b} thì n chia hết cho ${a}". Phát biểu nào sau đây đúng?`,
          options,
          correctOptionId,
          hint: 'Với P ⇒ Q đúng: P là điều kiện ĐỦ để có Q, còn Q là điều kiện CẦN để có P.',
          explanation: `Vì ${b} chia hết cho ${a} nên P ⇒ Q đúng (nhưng Q ⇒ P sai). Do đó P là điều kiện đủ để có Q.`,
        },
        'm10l1_cond',
      );
    },
    () => {
      const r = randInt(2, 7);
      const c = r * r;
      const correct = `Mệnh đề đúng, vì tồn tại x = ${r} (hoặc x = -${r}) thuộc ℤ thỏa mãn.`;
      const { options, correctOptionId } = buildChoiceOptions(correct, [
        `Mệnh đề sai, vì không có số nguyên nào bình phương bằng ${c}.`,
        `Đây không phải là mệnh đề toán học vì chứa biến x.`,
        `Mệnh đề đúng với mọi số nguyên x ∈ ℤ.`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l1',
          branch: 'ALGEBRA',
          topicTag: 'xet_tinh_dung_sai',
          difficulty: 1,
          prompt: 'Nhận xét nào đúng về tính đúng sai của mệnh đề sau?',
          formula: `Q:\\; \\exists x \\in \\mathbb{Z},\\; x^2 - ${c} = 0`,
          options,
          correctOptionId,
          hint: `Giải phương trình x² = ${c} xem có nghiệm nguyên hay không.`,
          explanation: `Ta có x² - ${c} = 0 ⇔ x = ±${r} ∈ ℤ, nên tồn tại ít nhất một số nguyên thỏa mãn → mệnh đề Q đúng.`,
        },
        'm10l1_exist',
      );
    },
  ],

  // ==================== BÀI 2: TẬP HỢP (ĐẠI SỐ) ====================
  math10_l2: [
    () => {
      const a = randInt(-6, -1);
      const b = randInt(0, 3);
      const c = randInt(5, 8);
      const d = randInt(9, 13);
      const { options, correctOptionId } = buildChoiceOptions(
        `(${b}; ${c})`,
        [`[${b}; ${c}]`, `[${a}; ${d}]`, `(${b}; ${c}]`],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math10_l2',
          branch: 'ALGEBRA',
          topicTag: 'giao_tap_hop',
          difficulty: 1,
          prompt: 'Xác định tập hợp giao A ∩ B của hai nửa khoảng:',
          formula: `A = [${a}; ${c}),\\quad B = (${b}; ${d}]`,
          options,
          correctOptionId,
          hint: `Lấy phần chung giữa hai đầu mút ${b} và ${c}, kiểm tra ngoặc tròn/vuông.`,
          explanation: `Vì ${a} < ${b} < ${c} < ${d} và ${b} ∉ B, ${c} ∉ A nên A ∩ B = (${b}; ${c}).`,
        },
        'm10l2_inter',
      );
    },
    () => {
      const a = randInt(-5, -1);
      const b = randInt(0, 3);
      const c = randInt(5, 8);
      const d = randInt(9, 12);
      const { options, correctOptionId } = buildChoiceOptions(
        `[${a}; ${b}]`,
        [`[${a}; ${b})`, `(${b}; ${c}]`, `[${c}; ${d}]`],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math10_l2',
          branch: 'ALGEBRA',
          topicTag: 'hieu_tap_hop',
          difficulty: 2,
          prompt: 'Xác định hiệu hai tập hợp A \\ B với:',
          formula: `A = [${a}; ${c}],\\quad B = (${b}; ${d}]`,
          options,
          correctOptionId,
          hint: 'A \\ B gồm các phần tử thuộc A nhưng KHÔNG thuộc B (chú ý phần tử b không thuộc B).',
          explanation: `Loại bỏ khoảng (${b}; ${d}] khỏi [${a}; ${c}], vì ${b} ∉ B nên ${b} vẫn còn lại → A \\ B = [${a}; ${b}].`,
        },
        'm10l2_diff',
      );
    },
    () => {
      const total = randInt(32, 45);
      const both = randInt(6, 14);
      const onlyA = randInt(8, 15);
      const onlyB = total - both - onlyA;
      const nA = onlyA + both;
      const nB = onlyB + both;
      const { options, correctOptionId } = buildChoiceOptions(`${both} học sinh`, [
        `${both + 3} học sinh`,
        `${Math.max(1, both - 2)} học sinh`,
        `${nA + nB - total + 4} học sinh`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l2',
          branch: 'ALGEBRA',
          topicTag: 'bieu_do_ven',
          difficulty: 3,
          prompt: `Một lớp có ${total} học sinh đều đăng ký ít nhất một trong hai CLB Toán hoặc Tin. Biết có ${nA} em đăng ký CLB Toán và ${nB} em đăng ký CLB Tin. Hỏi có bao nhiêu em đăng ký cả hai CLB?`,
          options,
          correctOptionId,
          hint: 'Áp dụng công thức cộng lực lượng: |A ∪ B| = |A| + |B| - |A ∩ B|.',
          explanation: `Số học sinh đăng ký cả hai CLB là |A ∩ B| = ${nA} + ${nB} - ${total} = ${both} học sinh.`,
        },
        'm10l2_venn',
      );
    },
  ],

  // ==================== BÀI 3: HÀM SỐ BẬC HAI & PARABOL (ĐẠI SỐ) ====================
  math10_l3: [
    () => {
      const a = pickOne([1, 2, -1, -2] as const);
      const h = randNonZero(-4, 5);
      const k = randInt(-6, 6);
      const b = -2 * a * h;
      const c = a * h * h + k;
      const expr = `${formatSignedTerm(a, 'x^2', true)}${formatSignedTerm(b, 'x')}${formatSignedTerm(c)}`;
      const { options, correctOptionId } = buildChoiceOptions(`I(${h}; ${k})`, [
        `I(${-h}; ${k})`,
        `I(${h}; ${k + 2})`,
        `I(${2 * h}; ${-k})`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l3',
          branch: 'ALGEBRA',
          topicTag: 'dinh_parabol',
          difficulty: 1,
          prompt: 'Tìm tọa độ đỉnh I của đồ thị hàm số bậc hai:',
          formula: `y = ${expr}`,
          options,
          correctOptionId,
          hint: 'Hoành độ đỉnh x_I = -b/(2a), sau đó thay vào hàm số tính y_I.',
          explanation: `x_I = -(${b})/(2·${a}) = ${h}, thay vào được y_I = ${k} → I(${h}; ${k}).`,
        },
        'm10l3_vertex',
      );
    },
    () => {
      const h = randNonZero(-4, 5);
      const k = randInt(-5, 5);
      const isUp = pickOne([true, false] as const);
      const a = isUp ? randInt(1, 3) : -randInt(1, 3);
      const b = -2 * a * h;
      const c = a * h * h + k;
      const expr = `${formatSignedTerm(a, 'x^2', true)}${formatSignedTerm(b, 'x')}${formatSignedTerm(c)}`;
      const correct = isUp ? `(${h}; +\\infty)` : `(-\\infty; ${h})`;
      const { options, correctOptionId } = buildChoiceOptions(
        correct,
        [
          isUp ? `(-\\infty; ${h})` : `(${h}; +\\infty)`,
          `(${-h}; +\\infty)`,
          `(-\\infty; ${k})`,
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math10_l3',
          branch: 'ALGEBRA',
          topicTag: 'don_dieu_parabol',
          difficulty: 2,
          prompt: 'Hàm số bậc hai sau đồng biến trên khoảng nào?',
          formula: `y = ${expr}`,
          options,
          correctOptionId,
          hint: 'Tìm trục đối xứng x = -b/(2a). Nếu a > 0 hàm đồng biến bên phải đỉnh; nếu a < 0 hàm đồng biến bên trái đỉnh.',
          explanation: `Đỉnh có x_I = ${h} và hệ số a = ${a} ${isUp ? '> 0 nên đồng biến trên (' + h + '; +∞)' : '< 0 nên đồng biến trên (-∞; ' + h + ')'}.`,
        },
        'm10l3_mono',
      );
    },
    () => {
      const P = randInt(6, 15) * 4; // chu vi hình chữ nhật chia hết cho 4
      const side = P / 4;
      const maxArea = side * side;
      const { options, correctOptionId } = buildChoiceOptions(`${maxArea} m²`, [
        `${maxArea - side} m²`,
        `${maxArea + 2 * side} m²`,
        `${(P / 2) * (P / 2)} m²`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l3',
          branch: 'ALGEBRA',
          topicTag: 'toi_uu_parabol',
          difficulty: 3,
          prompt: `Một mảnh vườn hình chữ nhật có chu vi cố định bằng ${P} m. Diện tích lớn nhất có thể của mảnh vườn là bao nhiêu?`,
          options,
          correctOptionId,
          hint: `Gọi một cạnh là x, cạnh kia là ${P / 2} - x. Tìm GTLN của hàm bậc hai S(x) = x(${P / 2} - x).`,
          explanation: `S(x) = -x² + ${P / 2}x đạt cực đại tại x = ${side} m → S_max = ${side}² = ${maxArea} m².`,
        },
        'm10l3_opt',
      );
    },
  ],

  // ==================== BÀI 4: HỆ PHƯƠNG TRÌNH BẬC NHẤT 3 ẨN (ĐẠI SỐ) ====================
  math10_l4: [
    () => {
      const x = randInt(1, 4);
      const y = randInt(-2, 4);
      const z = randInt(1, 5);
      const r1 = x + y + z;
      const r2 = 2 * x - y + z;
      const r3 = x + 2 * y - z;
      const { options, correctOptionId } = buildChoiceOptions(`(${x}; ${y}; ${z})`, [
        `(${x + 1}; ${y}; ${z - 1})`,
        `(${x}; ${y + 1}; ${z})`,
        `(${y}; ${x}; ${z})`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l4',
          branch: 'ALGEBRA',
          topicTag: 'he_ba_an_gauss',
          difficulty: 2,
          prompt: 'Nghiệm (x; y; z) của hệ phương trình bậc nhất ba ẩn sau là:',
          formula: `\\begin{cases} x + y + z = ${r1} \\\\ 2x - y + z = ${r2} \\\\ x + 2y - z = ${r3} \\end{cases}`,
          options,
          correctOptionId,
          hint: 'Khử ẩn x từ phương trình (2) và (3) bằng phương pháp Gauss hoặc cộng (1) với (3) để khử z.',
          explanation: `Cộng (1) và (3): 2x + 3y = ${r1 + r3}; trừ (2) cho (1): x - 2y = ${r2 - r1}. Giải ra x = ${x}, y = ${y}, z = ${z}.`,
        },
        'm10l4_sys',
      );
    },
    () => {
      const x = randInt(1, 5);
      const y = randInt(1, 5);
      const z = randInt(1, 5);
      const sum = x + y + z;
      const d1 = x + y;
      const d2 = y + z;
      const d3 = z + x;
      const { options, correctOptionId } = buildChoiceOptions(String(sum), [
        String(sum + 2),
        String(Math.max(1, sum - 2)),
        String(d1 + d2 + d3),
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l4',
          branch: 'ALGEBRA',
          topicTag: 'tong_nghiem_he_3_an',
          difficulty: 1,
          prompt: 'Cho hệ phương trình đối xứng dưới đây. Tính tổng S = x + y + z:',
          formula: `\\begin{cases} x + y = ${d1} \\\\ y + z = ${d2} \\\\ z + x = ${d3} \\end{cases}`,
          options,
          correctOptionId,
          hint: 'Cộng vế theo vế cả ba phương trình để thu được 2(x + y + z).',
          explanation: `Cộng 3 phương trình: 2(x + y + z) = ${d1} + ${d2} + ${d3} = ${2 * sum} ⇒ x + y + z = ${sum}.`,
        },
        'm10l4_sym',
      );
    },
    () => {
      const z = randInt(2, 6);
      const b = randInt(1, 4);
      const y = randInt(1, 5);
      const r2 = y + b * z;
      const x = randInt(1, 4);
      const r1 = x + 2 * y - z;
      const { options, correctOptionId } = buildChoiceOptions(`x = ${x}`, [
        `x = ${x + 2}`,
        `x = ${x - 1}`,
        `x = ${y + z}`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l4',
          branch: 'ALGEBRA',
          topicTag: 'he_tam_giac_gauss',
          difficulty: 2,
          prompt: 'Hệ phương trình đã được đưa về dạng tam giác (Gauss). Tìm giá trị của x:',
          formula: `\\begin{cases} x + 2y - z = ${r1} \\\\ y + ${b}z = ${r2} \\\\ 2z = ${2 * z} \\end{cases}`,
          options,
          correctOptionId,
          hint: 'Giải ngược từ phương trình cuối tìm z, thay lên tìm y rồi tìm x.',
          explanation: `Từ (3) ⇒ z = ${z}. Thay vào (2) ⇒ y = ${r2} - ${b}·${z} = ${y}. Thay vào (1) ⇒ x = ${r1} - 2(${y}) + ${z} = ${x}.`,
        },
        'm10l4_tri',
      );
    },
  ],

  // ==================== BÀI 5: LƯỢNG GIÁC 0°-180°, VECTƠ & TÍCH VÔ HƯỚNG (HÌNH HỌC) ====================
  math10_l5: [
    () => {
      const x1 = randNonZero(-5, 6);
      const y1 = randNonZero(-5, 6);
      const x2 = randNonZero(-5, 6);
      const y2 = randNonZero(-5, 6);
      const dot = x1 * x2 + y1 * y2;
      const { options, correctOptionId } = buildChoiceOptions(String(dot), [
        String(dot + 3),
        String(dot - 4),
        String(x1 * y2 - y1 * x2),
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l5',
          branch: 'GEOMETRY',
          topicTag: 'tich_vo_huong_oxy',
          difficulty: 1,
          prompt: 'Trong mặt phẳng tọa độ Oxy, tính tích vô hướng của hai vectơ:',
          formula: `\\vec{a} = (${x1}; ${y1}),\\quad \\vec{b} = (${x2}; ${y2}) \\implies \\vec{a}\\cdot\\vec{b} = ?`,
          options,
          correctOptionId,
          hint: 'Áp dụng công thức tích vô hướng theo tọa độ: a·b = x₁x₂ + y₁y₂.',
          explanation: `a·b = (${x1})(${x2}) + (${y1})(${y2}) = ${x1 * x2} + (${y1 * y2}) = ${dot}.`,
        },
        'm10l5_dot',
      );
    },
    () => {
      const [dx, dy, len] = pickOne(PYTHAGOREAN_TRIPLES);
      const ax = randInt(-3, 4);
      const ay = randInt(-3, 4);
      const sx = pickOne([1, -1] as const);
      const sy = pickOne([1, -1] as const);
      const bx = ax + sx * dx;
      const by = ay + sy * dy;
      const { options, correctOptionId } = buildChoiceOptions(String(len), [
        String(dx + dy),
        String(len + 2),
        String(Math.max(1, len - 2)),
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l5',
          branch: 'GEOMETRY',
          topicTag: 'do_dai_vecto',
          difficulty: 1,
          prompt: `Trong mặt phẳng Oxy, cho A(${ax}; ${ay}) và B(${bx}; ${by}). Tính độ dài đoạn thẳng AB:`,
          formula: `|\\overrightarrow{AB}| = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}`,
          options,
          correctOptionId,
          hint: 'Tính tọa độ vectơ AB = (x_B - x_A; y_B - y_A) rồi tính căn bậc hai tổng bình phương.',
          explanation: `AB = (${bx - ax}; ${by - ay}) ⇒ |AB| = √(${dx}² + ${dy}²) = √${len * len} = ${len}.`,
        },
        'm10l5_len',
      );
    },
    () => {
      const a = randNonZero(-4, 5);
      const mAns = randNonZero(-5, 5);
      const b = randNonZero(-3, 4);
      const k = -a * mAns; // muốn u = (a; b) vuông góc v = (m; k/b) -> dùng u = (a; b), v = (b*t; -a*t)
      void k;
      const t = pickOne([1, 2, -1] as const);
      const ux = a;
      const uy = b;
      const vx = -b * t;
      const vyAns = a * t;
      const { options, correctOptionId } = buildChoiceOptions(`m = ${vyAns}`, [
        `m = ${-vyAns}`,
        `m = ${vyAns + 2}`,
        `m = ${vx}`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l5',
          branch: 'GEOMETRY',
          topicTag: 'vecto_vuong_goc',
          difficulty: 2,
          prompt: 'Tìm giá trị tham số m để hai vectơ sau vuông góc với nhau:',
          formula: `\\vec{u} = (${ux}; ${uy}),\\quad \\vec{v} = (${vx}; m)`,
          options,
          correctOptionId,
          hint: 'Hai vectơ vuông góc khi và chỉ khi tích vô hướng u · v = 0.',
          explanation: `u ⊥ v ⇔ (${ux})(${vx}) + (${uy})m = 0 ⇔ ${uy}m = ${-ux * vx} ⇔ m = ${vyAns}.`,
        },
        'm10l5_perp',
      );
    },
  ],

  // ==================== BÀI 6: DẤU TAM THỨC BẬC HAI & BPT (ĐẠI SỐ) ====================
  math10_l6: [
    () => {
      const r1 = randInt(-4, 1);
      const r2 = r1 + randInt(2, 5);
      const b = -(r1 + r2);
      const c = r1 * r2;
      const expr = `x^2${formatSignedTerm(b, 'x')}${formatSignedTerm(c)}`;
      const { options, correctOptionId } = buildChoiceOptions(
        `(${r1}; ${r2})`,
        [
          `(-\\infty; ${r1}) \\cup (${r2}; +\\infty)`,
          `[${r1}; ${r2}]`,
          `(${-r2}; ${-r1})`,
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math10_l6',
          branch: 'ALGEBRA',
          topicTag: 'bpt_bac_hai',
          difficulty: 1,
          prompt: 'Tập nghiệm của bất phương trình bậc hai sau là:',
          formula: `${expr} < 0`,
          options,
          correctOptionId,
          hint: 'Tìm hai nghiệm của tam thức rồi áp dụng quy tắc "Trong trái, ngoài cùng" với a = 1 > 0.',
          explanation: `Tam thức có hai nghiệm x₁ = ${r1}, x₂ = ${r2} và a = 1 > 0 nên f(x) < 0 trên khoảng (${r1}; ${r2}).`,
        },
        'm10l6_bpt',
      );
    },
    () => {
      const k = randInt(1, 5);
      const mBound = k * k;
      const { options, correctOptionId } = buildChoiceOptions(
        `m > ${mBound}`,
        [`m \\ge ${mBound}`, `m < ${mBound}`, `m > ${2 * k}`],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math10_l6',
          branch: 'ALGEBRA',
          topicTag: 'tam_thuc_luon_duong',
          difficulty: 3,
          prompt: 'Tìm tất cả các giá trị tham số m để tam thức bậc hai sau luôn dương với mọi x ∈ ℝ:',
          formula: `f(x) = x^2 - ${2 * k}x + m > 0\\; (\\forall x \\in \\mathbb{R})`,
          options,
          correctOptionId,
          hint: 'Tam thức a = 1 > 0 luôn dương với mọi x ∈ ℝ khi và chỉ khi Δ\' < 0.',
          explanation: `Vì a = 1 > 0 nên f(x) > 0 ∀x ∈ ℝ ⇔ Δ' = (-${k})² - m < 0 ⇔ ${mBound} - m < 0 ⇔ m > ${mBound}.`,
        },
        'm10l6_pos',
      );
    },
    () => {
      const r = randInt(4, 7);
      const b = randInt(1, 3);
      const c = r * r - b * r;
      const expr = `${b === 1 ? '' : b}x${formatSignedTerm(c)}`;
      const { options, correctOptionId } = buildChoiceOptions(`x = ${r}`, [
        `x = ${r} \\text{ hoặc } x = ${b - r}`,
        `x = ${r + 1}`,
        '\\text{Vô nghiệm}',
      ], true);
      return makeQuestion(
        {
          lessonId: 'math10_l6',
          branch: 'ALGEBRA',
          topicTag: 'pt_chua_can',
          difficulty: 2,
          prompt: 'Nghiệm của phương trình chứa căn sau là:',
          formula: `\\sqrt{${expr}} = x`,
          options,
          correctOptionId,
          hint: 'Đặt điều kiện x ≥ 0 rồi bình phương hai vế, nhớ loại nghiệm âm.',
          explanation: `Điều kiện x ≥ 0. Bình phương: x² - ${b}x - (${c}) = 0 ⇔ (x - ${r})(x + ${r - b}) = 0. Đối chiếu x ≥ 0 nhận x = ${r}.`,
        },
        'm10l6_sqrt',
      );
    },
  ],

  // ==================== BÀI 7: ĐẠI SỐ TỔ HỢP & NHỊ THỨC NEWTON (XÁC SUẤT – TK) ====================
  math10_l7: [
    () => {
      const n = randInt(6, 12);
      const ans = (n * (n - 1)) / 2;
      const { options, correctOptionId } = buildChoiceOptions(`${ans} cách`, [
        `${n * (n - 1)} cách`,
        `${ans + n} cách`,
        `${Math.max(3, ans - 5)} cách`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l7',
          branch: 'PROB_STATS',
          topicTag: 'to_hop',
          difficulty: 1,
          prompt: `Có bao nhiêu cách chọn một nhóm trực nhật gồm 2 học sinh từ một tổ có ${n} học sinh?`,
          formula: `C_{${n}}^2`,
          options,
          correctOptionId,
          hint: 'Chọn không phân biệt thứ tự dùng tổ hợp C(n, 2) = n(n - 1)/2.',
          explanation: `C(${n}, 2) = ${n} × ${n - 1} / 2 = ${ans} cách.`,
        },
        'm10l7_comb',
      );
    },
    () => {
      const n = randInt(5, 9);
      const ans = n * (n - 1) * (n - 2);
      const { options, correctOptionId } = buildChoiceOptions(`${ans} cách`, [
        `${ans / 6} cách`,
        `${n * (n - 1)} cách`,
        `${ans + 12} cách`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l7',
          branch: 'PROB_STATS',
          topicTag: 'chinh_hop',
          difficulty: 2,
          prompt: `Từ ${n} ứng viên, có bao nhiêu cách bầu ra 1 lớp trưởng, 1 lớp phó và 1 bí thư (mỗi người giữ tối đa 1 chức vụ)?`,
          formula: `A_{${n}}^3`,
          options,
          correctOptionId,
          hint: 'Các chức vụ khác nhau nên có phân biệt thứ tự → dùng chỉnh hợp A(n, 3).',
          explanation: `A(${n}, 3) = ${n} × ${n - 1} × ${n - 2} = ${ans} cách.`,
        },
        'm10l7_perm',
      );
    },
    () => {
      const a = randInt(2, 4);
      const n = 4;
      // Hệ số của x^2 trong (x + a)^4 là C(4,2) * a^2 = 6 * a^2
      const coef = 6 * a * a;
      const { options, correctOptionId } = buildChoiceOptions(String(coef), [
        String(4 * a * a),
        String(6 * a),
        String(4 * a * a * a),
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l7',
          branch: 'PROB_STATS',
          topicTag: 'nhi_thuc_newton',
          difficulty: 2,
          prompt: 'Tìm hệ số của x² trong khai triển Nhị thức Newton sau:',
          formula: `(x + ${a})^{${n}}`,
          options,
          correctOptionId,
          hint: 'Số hạng tổng quát là C(4, k) · x^(4-k) · a^k. Chọn k = 2.',
          explanation: `Với k = 2, hệ số của x² là C(4, 2) · ${a}² = 6 × ${a * a} = ${coef}.`,
        },
        'm10l7_newton',
      );
    },
  ],

  // ==================== BÀI 8: ĐƯỜNG THẲNG & ĐƯỜNG TRÒN OXY (HÌNH HỌC) ====================
  math10_l8: [
    () => {
      const A = randNonZero(-5, 6);
      const B = randNonZero(-5, 6);
      const C = randInt(-9, 9);
      const lineExpr = `${formatSignedTerm(A, 'x', true)}${formatSignedTerm(B, 'y')}${formatSignedTerm(C)} = 0`;
      const { options, correctOptionId } = buildChoiceOptions(`\\vec{n} = (${A}; ${B})`, [
        `\\vec{n} = (${-B}; ${A})`,
        `\\vec{n} = (${A}; ${-B})`,
        `\\vec{n} = (${B}; ${C})`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math10_l8',
          branch: 'GEOMETRY',
          topicTag: 'vtpt_duong_thang_oxy',
          difficulty: 1,
          prompt: 'Trong mặt phẳng Oxy, một vectơ pháp tuyến của đường thẳng Δ dưới đây là:',
          formula: `\\Delta:\\; ${lineExpr}`,
          options,
          correctOptionId,
          hint: 'Đường thẳng Ax + By + C = 0 có một vectơ pháp tuyến là n = (A; B).',
          explanation: `Các hệ số của x và y lần lượt là ${A} và ${B}, nên vectơ pháp tuyến là n = (${A}; ${B}).`,
        },
        'm10l8_normal',
      );
    },
    () => {
      const [A, B, denom] = pickOne(PYTHAGOREAN_TRIPLES);
      const x0 = randInt(-3, 4);
      const y0 = randInt(-3, 4);
      const k = randInt(1, 4);
      const C = k * denom - (A * x0 + B * y0);
      const lineExpr = `${formatSignedTerm(A, 'x', true)}${formatSignedTerm(B, 'y')}${formatSignedTerm(C)} = 0`;
      const { options, correctOptionId } = buildChoiceOptions(String(k), [
        String(k + 1),
        String(Math.max(1, k - 1)),
        String(k * denom),
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l8',
          branch: 'GEOMETRY',
          topicTag: 'khoang_cach_diem_dt_oxy',
          difficulty: 2,
          prompt: `Trong mặt phẳng Oxy, tính khoảng cách từ điểm M(${x0}; ${y0}) đến đường thẳng Δ:`,
          formula: `\\Delta:\\; ${lineExpr}`,
          options,
          correctOptionId,
          hint: 'Dùng công thức d(M, Δ) = |Ax₀ + By₀ + C| / √(A² + B²).',
          explanation: `d(M, Δ) = |${A}(${x0}) + ${B}(${y0}) + (${C})| / √(${A}² + ${B}²) = ${k * denom} / ${denom} = ${k}.`,
        },
        'm10l8_dist',
      );
    },
    () => {
      const a = randNonZero(-5, 6);
      const b = randNonZero(-5, 6);
      const R = randInt(2, 7);
      const c = a * a + b * b - R * R;
      const expr = `x^2 + y^2${formatSignedTerm(-2 * a, 'x')}${formatSignedTerm(-2 * b, 'y')}${formatSignedTerm(c)} = 0`;
      const { options, correctOptionId } = buildChoiceOptions(`I(${a}; ${b}),\\; R = ${R}`, [
        `I(${-a}; ${-b}),\\; R = ${R}`,
        `I(${a}; ${b}),\\; R = ${R * R}`,
        `I(${2 * a}; ${2 * b}),\\; R = ${R}`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math10_l8',
          branch: 'GEOMETRY',
          topicTag: 'tam_ban_kinh_duong_tron',
          difficulty: 2,
          prompt: 'Tìm tọa độ tâm I và bán kính R của đường tròn (C) trong mặt phẳng Oxy:',
          formula: `(C):\\; ${expr}`,
          options,
          correctOptionId,
          hint: 'Chia hệ số của x, y cho -2 để tìm tọa độ tâm (a; b), sau đó tính R = √(a² + b² - c).',
          explanation: `Tâm I(${a}; ${b}) và bán kính R = √(${a}² + ${b}² - (${c})) = √${R * R} = ${R}.`,
        },
        'm10l8_circle',
      );
    },
  ],

  // ==================== BÀI 9: BA ĐƯỜNG CONIC (HÌNH HỌC) ====================
  math10_l9: [
    () => {
      const [b, c, a] = pickOne([
        [3, 4, 5],
        [4, 3, 5],
        [5, 12, 13],
        [6, 8, 10],
        [8, 6, 10],
      ] as const);
      const { options, correctOptionId } = buildChoiceOptions(String(2 * c), [
        String(c),
        String(2 * a),
        String(2 * b),
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l9',
          branch: 'GEOMETRY',
          topicTag: 'elip_tieu_cu',
          difficulty: 1,
          prompt: 'Trong mặt phẳng Oxy, tính tiêu cự 2c của đường Elip (E):',
          formula: `(E):\\; \\frac{x^2}{${a * a}} + \\frac{y^2}{${b * b}} = 1`,
          options,
          correctOptionId,
          hint: 'Với Elip: c = √(a² - b²), tiêu cự bằng 2c.',
          explanation: `Ta có a² = ${a * a}, b² = ${b * b} ⇒ c = √(${a * a} - ${b * b}) = ${c} ⇒ tiêu cự 2c = ${2 * c}.`,
        },
        'm10l9_elip',
      );
    },
    () => {
      const [a, b, c] = pickOne([
        [3, 4, 5],
        [4, 3, 5],
        [5, 12, 13],
        [6, 8, 10],
      ] as const);
      const { options, correctOptionId } = buildChoiceOptions(`F_1(-${c}; 0),\\; F_2(${c}; 0)`, [
        `F_1(-${a}; 0),\\; F_2(${a}; 0)`,
        `F_1(0; -${c}),\\; F_2(0; ${c})`,
        `F_1(-${b}; 0),\\; F_2(${b}; 0)`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math10_l9',
          branch: 'GEOMETRY',
          topicTag: 'hypebol_tieu_diem',
          difficulty: 2,
          prompt: 'Xác định tọa độ hai tiêu điểm của Hypebol (H) trong mặt phẳng Oxy:',
          formula: `(H):\\; \\frac{x^2}{${a * a}} - \\frac{y^2}{${b * b}} = 1`,
          options,
          correctOptionId,
          hint: 'Với Hypebol: c² = a² + b², hai tiêu điểm nằm trên trục Ox là (±c; 0).',
          explanation: `c = √(${a * a} + ${b * b}) = ${c} ⇒ F₁(-${c}; 0), F₂(${c}; 0).`,
        },
        'm10l9_hyp',
      );
    },
    () => {
      const halfP = randInt(1, 6);
      const twoP = 4 * halfP;
      const { options, correctOptionId } = buildChoiceOptions(`F(${halfP}; 0)`, [
        `F(${2 * halfP}; 0)`,
        `F(-${halfP}; 0)`,
        `F(0; ${halfP})`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math10_l9',
          branch: 'GEOMETRY',
          topicTag: 'parabol_chinh_tac',
          difficulty: 1,
          prompt: 'Tìm tọa độ tiêu điểm F của Parabol chính tắc (P):',
          formula: `(P):\\; y^2 = ${twoP}x`,
          options,
          correctOptionId,
          hint: 'Parabol chính tắc y² = 2px có tiêu điểm F(p/2; 0).',
          explanation: `Ta có 2p = ${twoP} ⇒ p = ${2 * halfP} ⇒ p/2 = ${halfP} ⇒ F(${halfP}; 0).`,
        },
        'm10l9_para',
      );
    },
  ],

  // ==================== BÀI 10: THỐNG KÊ & XÁC SUẤT CỔ ĐIỂN (XÁC SUẤT – TK) ====================
  math10_l10: [
    () => {
      const base = randInt(4, 12);
      const vals = [base, base + 2, base + 4, base + 6, base + 8];
      const mean = base + 4;
      const { options, correctOptionId } = buildChoiceOptions(String(mean), [
        String(mean + 1),
        String(mean - 2),
        String(base + 8),
      ]);
      return makeQuestion(
        {
          lessonId: 'math10_l10',
          branch: 'PROB_STATS',
          topicTag: 'so_trung_binh',
          difficulty: 1,
          prompt: `Tính số trung bình cộng của mẫu số liệu sau: ${vals.join('; ')}.`,
          options,
          correctOptionId,
          hint: 'Cộng tất cả 5 giá trị rồi chia cho 5.',
          explanation: `x̄ = (${vals.join(' + ')}) / 5 = ${mean * 5} / 5 = ${mean}.`,
        },
        'm10l10_mean',
      );
    },
    () => {
      const red = randInt(3, 7);
      const blue = randInt(4, 8);
      const total = red + blue;
      const correct = formatFractionLatex(red, total);
      const { options, correctOptionId } = buildChoiceOptions(
        correct,
        [
          formatFractionLatex(blue, total),
          formatFractionLatex(red, blue),
          formatFractionLatex(1, total),
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math10_l10',
          branch: 'PROB_STATS',
          topicTag: 'xac_suat_co_dien',
          difficulty: 1,
          prompt: `Một hộp có ${red} bi đỏ và ${blue} bi xanh. Lấy ngẫu nhiên 1 viên bi. Tính xác suất lấy được bi đỏ:`,
          options,
          correctOptionId,
          hint: 'P(A) = n(A) / n(Ω) = (số bi đỏ) / (tổng số bi).',
          explanation: `n(Ω) = ${total}, n(A) = ${red} ⇒ P(A) = ${red}/${total}.`,
        },
        'm10l10_prob1',
      );
    },
    () => {
      const red = randInt(3, 6);
      const blue = randInt(3, 6);
      const total = red + blue;
      const fav = (red * (red - 1)) / 2;
      const omega = (total * (total - 1)) / 2;
      const correct = formatFractionLatex(fav, omega);
      const { options, correctOptionId } = buildChoiceOptions(
        correct,
        [
          formatFractionLatex(red, total),
          formatFractionLatex(red * blue, omega),
          formatFractionLatex((blue * (blue - 1)) / 2, omega),
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math10_l10',
          branch: 'PROB_STATS',
          topicTag: 'xac_suat_chon_2',
          difficulty: 2,
          prompt: `Một hộp có ${red} bi đỏ và ${blue} bi xanh. Lấy ngẫu nhiên đồng thời 2 viên bi. Tính xác suất để cả 2 viên đều màu đỏ:`,
          options,
          correctOptionId,
          hint: 'Tính n(Ω) = C(tổng, 2) và n(A) = C(đỏ, 2).',
          explanation: `n(A) = C(${red}, 2) = ${fav}, n(Ω) = C(${total}, 2) = ${omega} ⇒ P(A) = ${fav}/${omega}.`,
        },
        'm10l10_prob2',
      );
    },
  ],
};
