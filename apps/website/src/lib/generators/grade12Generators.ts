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

const PYTHAGOREAN_4D: readonly [number, number, number, number][] = [
  [1, 2, 2, 3],
  [2, -2, 1, 3],
  [2, 3, -6, 7],
  [2, -1, 2, 3],
  [3, 4, 12, 13],
  [2, 6, 9, 11],
];

export const GRADE_12_GENERATORS: Record<string, ProceduralTemplateFn[]> = {
  // ==================== BÀI 1: ĐƠN ĐIỆU, CỰC TRỊ & TIỆM CẬN (GIẢI TÍCH) ====================
  math12_l1: [
    () => {
      const ratio = randInt(2, 7);
      const c = randInt(1, 3);
      const a = ratio * c;
      const b = randInt(1, 7);
      const d = randInt(1, 7);
      const { options, correctOptionId } = buildChoiceOptions(`y = ${ratio}`, [
        `x = ${ratio}`,
        `y = -${d}`,
        `y = ${ratio + 1}`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l1',
          branch: 'ALGEBRA',
          topicTag: 'tiem_can_ngang',
          difficulty: 1,
          prompt: 'Đường tiệm cận ngang của đồ thị hàm số sau là:',
          formula: `y = \\frac{${a}x - ${b}}{${c}x + ${d}}`,
          options,
          correctOptionId,
          hint: 'Tiệm cận ngang của y = (ax + b)/(cx + d) là y = a/c.',
          explanation: `lim(x → ±∞) y = ${a}/${c} = ${ratio} ⇒ TCN: y = ${ratio}.`,
        },
        'm12l1_tcn',
      );
    },
    () => {
      const r = randInt(1, 4);
      // y = x^3 - 3 r^2 x + 2 -> y' = 3(x^2 - r^2), nghịch biến trên (-r; r)
      const { options, correctOptionId } = buildChoiceOptions(`(-${r}; ${r})`, [
        `(-\\infty; -${r})`,
        `(${r}; +\\infty)`,
        `(0; ${r})`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l1',
          branch: 'ALGEBRA',
          topicTag: 'khoang_nghich_bien',
          difficulty: 2,
          prompt: 'Hàm số bậc ba sau nghịch biến trên khoảng nào?',
          formula: `y = x^3 - ${3 * r * r}x + 2`,
          options,
          correctOptionId,
          hint: `Tính y' = 3x² - ${3 * r * r} và giải bất phương trình y' < 0.`,
          explanation: `y' = 3(x² - ${r * r}) < 0 ⇔ -${r} < x < ${r} → nghịch biến trên (-${r}; ${r}).`,
        },
        'm12l1_dec',
      );
    },
    () => {
      const k = randInt(1, 5);
      // y = x^3 - 3kx^2 + 5 -> y' = 3x(x - 2k), cực tiểu tại x = 2k
      const xCT = 2 * k;
      const { options, correctOptionId } = buildChoiceOptions(`x = ${xCT}`, [
        `x = 0`,
        `x = -${xCT}`,
        `x = ${k}`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l1',
          branch: 'ALGEBRA',
          topicTag: 'diem_cuc_tieu',
          difficulty: 2,
          prompt: 'Tìm điểm cực tiểu của hàm số bậc ba sau:',
          formula: `y = x^3 - ${3 * k}x^2 + 5`,
          options,
          correctOptionId,
          hint: 'Giải y\' = 0 và xét dấu y\' đổi từ âm sang dương.',
          explanation: `y' = 3x(x - ${xCT}) = 0 ⇔ x = 0 (CĐ) hoặc x = ${xCT} (CT).`,
        },
        'm12l1_ct',
      );
    },
  ],

  // ==================== BÀI 2: GTLN – GTNN & TỐI ƯU (GIẢI TÍCH) ====================
  math12_l2: [
    () => {
      const r = randInt(1, 3);
      // y = x^3 - 3r^2 x trên [0; 2r] -> min tại x = r bằng -2r^3
      const minVal = -2 * r * r * r;
      const endVal = 2 * r * r * r;
      const { options, correctOptionId } = buildChoiceOptions(String(minVal), [
        '0',
        String(endVal),
        String(-r * r * r),
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l2',
          branch: 'ALGEBRA',
          topicTag: 'gtnn_tren_doan',
          difficulty: 2,
          prompt: `Tìm giá trị nhỏ nhất của hàm số trên đoạn [0; ${2 * r}]:`,
          formula: `y = x^3 - ${3 * r * r}x`,
          options,
          correctOptionId,
          hint: `Giải y' = 0 tìm điểm dừng thuộc (0; ${2 * r}), rồi so sánh f(0), f(${r}), f(${2 * r}).`,
          explanation: `y' = 0 ⇒ x = ${r}. Ta có f(0) = 0, f(${r}) = ${minVal}, f(${2 * r}) = ${endVal} ⇒ min = ${minVal}.`,
        },
        'm12l2_min',
      );
    },
    () => {
      const a = randInt(1, 5);
      const minVal = 2 * a;
      const { options, correctOptionId } = buildChoiceOptions(String(minVal), [
        String(a),
        String(a * a),
        String(minVal + 2),
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l2',
          branch: 'ALGEBRA',
          topicTag: 'gtnn_khoang_duong',
          difficulty: 2,
          prompt: 'Tìm giá trị nhỏ nhất của hàm số sau trên khoảng (0; +∞):',
          formula: `f(x) = x + \\frac{${a * a}}{x}`,
          options,
          correctOptionId,
          hint: `Giải f'(x) = 1 - ${a * a}/x² = 0 trên (0; +∞) hoặc dùng bất đẳng thức AM-GM.`,
          explanation: `Với x > 0, f(x) ≥ 2√(x · ${a * a}/x) = ${minVal}, đạt tại x = ${a}.`,
        },
        'm12l2_amgm',
      );
    },
    () => {
      const c = randInt(2, 6);
      // y = (x + c)/(x - 1) nghịch biến trên [2; 4] -> max tại x = 2 bằng 2 + c
      const maxVal = 2 + c;
      const { options, correctOptionId } = buildChoiceOptions(String(maxVal), [
        String(maxVal - 1),
        String(c),
        formatFractionLatex(4 + c, 3),
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l2',
          branch: 'ALGEBRA',
          topicTag: 'gtln_phan_thuc',
          difficulty: 1,
          prompt: 'Tìm giá trị lớn nhất của hàm số phân thức sau trên đoạn [2; 4]:',
          formula: `y = \\frac{x + ${c}}{x - 1}`,
          options,
          correctOptionId,
          hint: 'Xét dấu y\' trên [2; 4]: hàm phân thức luôn đơn điệu trên đoạn không chứa tiệm cận đứng.',
          explanation: `y' = -(${c + 1})/(x - 1)² < 0 nên hàm nghịch biến trên [2; 4] ⇒ max = f(2) = ${maxVal}.`,
        },
        'm12l2_rat',
      );
    },
  ],

  // ==================== BÀI 3: KHẢO SÁT ĐỒ THỊ & TƯƠNG GIAO (GIẢI TÍCH) ====================
  math12_l3: [
    () => {
      const xU = randNonZero(-3, 4);
      const b = -3 * xU;
      const c = randInt(-3, 3);
      const yU = xU ** 3 + b * xU ** 2 + c * xU + 1;
      const expr = `x^3${formatSignedTerm(b, 'x^2')}${formatSignedTerm(c, 'x')} + 1`;
      const { options, correctOptionId } = buildChoiceOptions(`I(${xU}; ${yU})`, [
        `I(${-xU}; ${yU})`,
        `I(${xU}; ${yU + 2})`,
        `I(0; 1)`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l3',
          branch: 'ALGEBRA',
          topicTag: 'tam_doi_xung_bac_ba',
          difficulty: 2,
          prompt: 'Tìm tọa độ điểm uốn (tâm đối xứng) của đồ thị hàm số bậc ba:',
          formula: `y = ${expr}`,
          options,
          correctOptionId,
          hint: 'Điểm uốn có hoành độ là nghiệm của phương trình y\'\' = 0.',
          explanation: `y'' = 6x + ${2 * b} = 0 ⇔ x = ${xU}, thay vào hàm số được y = ${yU} → I(${xU}; ${yU}).`,
        },
        'm12l3_inflect',
      );
    },
    () => {
      const a = randInt(2, 6);
      const d = randNonZero(-5, 5);
      // y = (ax + 1)/(x - d) -> tâm đối xứng I(d; a)
      const { options, correctOptionId } = buildChoiceOptions(`I(${d}; ${a})`, [
        `I(${a}; ${d})`,
        `I(${-d}; ${a})`,
        `I(${d}; ${-a})`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l3',
          branch: 'ALGEBRA',
          topicTag: 'tam_doi_xung_phan_thuc',
          difficulty: 1,
          prompt: 'Tâm đối xứng của đồ thị hàm số phân thức dưới đây là giao điểm hai tiệm cận có tọa độ:',
          formula: `y = \\frac{${a}x + 1}{x ${formatSignedTerm(-d)}}`,
          options,
          correctOptionId,
          hint: 'Tâm đối xứng có hoành độ là TCĐ x = x₀ và tung độ là TCN y = y₀.',
          explanation: `TCĐ: x = ${d}, TCN: y = ${a} ⇒ tâm đối xứng I(${d}; ${a}).`,
        },
        'm12l3_sym',
      );
    },
    () => {
      const k = randInt(1, 3);
      // y = x^3 - 3k^2 x có y_CD = 2k^3, y_CT = -2k^3 -> cắt y = m tại 3 điểm khi -2k^3 < m < 2k^3
      const lim = 2 * k * k * k;
      const { options, correctOptionId } = buildChoiceOptions(`-${lim} < m < ${lim}`, [
        `m > ${lim}`,
        `m < -${lim}`,
        `-${k} < m < ${k}`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l3',
          branch: 'ALGEBRA',
          topicTag: 'bien_luan_tuong_giao',
          difficulty: 3,
          prompt: 'Tìm điều kiện của tham số m để đường thẳng y = m cắt đồ thị hàm số sau tại 3 điểm phân biệt:',
          formula: `y = x^3 - ${3 * k * k}x`,
          options,
          correctOptionId,
          hint: 'Đường thẳng y = m cắt đồ thị bậc ba tại 3 điểm phân biệt khi y_CT < m < y_CĐ.',
          explanation: `y' = 0 ⇔ x = ±${k} ⇒ y_CT = -${lim}, y_CĐ = ${lim} ⇒ -${lim} < m < ${lim}.`,
        },
        'm12l3_inter',
      );
    },
  ],

  // ==================== BÀI 4: THỂ TÍCH KHỐI CHÓP, LĂNG TRỤ & SIMSON (HÌNH HỌC) ====================
  math12_l4: [
    () => {
      const a = randInt(2, 7);
      const h = randInt(2, 6) * 3;
      const vol = (a * a * h) / 3;
      const { options, correctOptionId } = buildChoiceOptions(`${vol} cm³`, [
        `${a * a * h} cm³`,
        `${(a * a * h) / 2} cm³`,
        `${vol + a * a} cm³`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l4',
          branch: 'GEOMETRY',
          topicTag: 'the_tich_khoi_chop',
          difficulty: 1,
          prompt: `Cho khối chóp S.ABCD có đáy ABCD là hình vuông cạnh ${a} cm và chiều cao h = ${h} cm. Tính thể tích khối chóp:`,
          formula: `V = \\frac{1}{3} B \\cdot h`,
          options,
          correctOptionId,
          hint: 'Tính diện tích đáy B = a² rồi nhân với h/3.',
          explanation: `V = (1/3) · ${a}² · ${h} = ${vol} cm³.`,
        },
        'm12l4_pyr',
      );
    },
    () => {
      const a = randInt(2, 5) * 2;
      const b = randInt(3, 7);
      const h = randInt(3, 9);
      const vol = (a * b * h) / 2;
      const { options, correctOptionId } = buildChoiceOptions(`${vol} cm³`, [
        `${a * b * h} cm³`,
        `${Math.round(vol / 3)} cm³`,
        `${vol + a * b} cm³`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l4',
          branch: 'GEOMETRY',
          topicTag: 'the_tich_lang_tru',
          difficulty: 1,
          prompt: `Cho khối lăng trụ đứng ABC.A'B'C' có đáy ΔABC vuông tại A với AB = ${a} cm, AC = ${b} cm và cạnh bên AA' = ${h} cm. Tính thể tích khối lăng trụ:`,
          formula: `V = B \\cdot h`,
          options,
          correctOptionId,
          hint: 'Thể tích lăng trụ KHÔNG có hệ số 1/3: V = S_đáy · chiều cao.',
          explanation: `S_ABC = (${a}·${b})/2 = ${(a * b) / 2} ⇒ V = ${(a * b) / 2} · ${h} = ${vol} cm³.`,
        },
        'm12l4_prism',
      );
    },
    () => {
      const d1 = pickOne([2, 3] as const);
      const d2 = pickOne([2, 3, 4] as const);
      const d3 = pickOne([2, 3] as const);
      const denom = d1 * d2 * d3;
      const V = denom * randInt(2, 5);
      const vSmall = V / denom;
      const { options, correctOptionId } = buildChoiceOptions(`${vSmall} cm³`, [
        `${vSmall * 2} cm³`,
        `${V / (d1 + d2 + d3)} cm³`,
        `${vSmall * d1} cm³`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l4',
          branch: 'GEOMETRY',
          topicTag: 'ti_so_the_tich_simson',
          difficulty: 3,
          prompt: `Cho khối chóp tam giác S.ABC có thể tích V = ${V} cm³. Lấy các điểm A', B', C' trên SA, SB, SC sao cho SA'/SA = 1/${d1}, SB'/SB = 1/${d2}, SC'/SC = 1/${d3}. Tính thể tích khối chóp S.A'B'C':`,
          formula: `\\frac{V_{S.A'B'C'}}{V_{S.ABC}} = \\frac{SA'}{SA}\\cdot\\frac{SB'}{SB}\\cdot\\frac{SC'}{SC}`,
          options,
          correctOptionId,
          hint: 'Áp dụng trực tiếp công thức tỉ số thể tích Simson cho khối chóp tam giác.',
          explanation: `V_S.A'B'C' = (1/${d1} · 1/${d2} · 1/${d3}) · ${V} = ${V}/${denom} = ${vSmall} cm³.`,
        },
        'm12l4_simson',
      );
    },
  ],

  // ==================== BÀI 5: NÓN, TRỤ, CẦU (HÌNH HỌC) ====================
  math12_l5: [
    () => {
      const [r, h, l] = pickOne([
        [3, 4, 5],
        [4, 3, 5],
        [6, 8, 10],
        [5, 12, 13],
      ] as const);
      const sxq = r * l;
      const { options, correctOptionId } = buildChoiceOptions(`${sxq}\\pi`, [
        `${2 * sxq}\\pi`,
        `${r * h}\\pi`,
        `${sxq + r * r}\\pi`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l5',
          branch: 'GEOMETRY',
          topicTag: 'hinh_non',
          difficulty: 1,
          prompt: `Cho hình nón có bán kính đáy r = ${r} và chiều cao h = ${h}. Tính diện tích xung quanh S_xq của hình nón:`,
          formula: `S_{xq} = \\pi r l,\\quad l = \\sqrt{r^2 + h^2}`,
          options,
          correctOptionId,
          hint: 'Tính độ dài đường sinh l = √(r² + h²) trước, sau đó tính S_xq = πrl.',
          explanation: `l = √(${r}² + ${h}²) = ${l} ⇒ S_xq = π · ${r} · ${l} = ${sxq}π.`,
        },
        'm12l5_cone',
      );
    },
    () => {
      const r = randInt(2, 6);
      const h = randInt(3, 9);
      const vol = r * r * h;
      const { options, correctOptionId } = buildChoiceOptions(`${vol}\\pi`, [
        `${2 * r * h}\\pi`,
        `${Math.round(vol / 3)}\\pi`,
        `${vol + r * r}\\pi`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l5',
          branch: 'GEOMETRY',
          topicTag: 'hinh_tru',
          difficulty: 1,
          prompt: `Cho khối trụ có bán kính đáy r = ${r} và chiều cao h = ${h}. Tính thể tích khối trụ:`,
          formula: `V = \\pi r^2 h`,
          options,
          correctOptionId,
          hint: 'Áp dụng công thức thể tích khối trụ V = πr²h.',
          explanation: `V = π · ${r}² · ${h} = ${vol}π.`,
        },
        'm12l5_cyl',
      );
    },
    () => {
      const R = pickOne([3, 6, 9] as const);
      const vol = (4 * R * R * R) / 3;
      const { options, correctOptionId } = buildChoiceOptions(`${vol}\\pi`, [
        `${4 * R * R}\\pi`,
        `${R * R * R}\\pi`,
        `${(2 * R * R * R) / 3}\\pi`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l5',
          branch: 'GEOMETRY',
          topicTag: 'khoi_cau',
          difficulty: 1,
          prompt: `Tính thể tích của khối cầu có bán kính R = ${R}:`,
          formula: `V = \\frac{4}{3}\\pi R^3`,
          options,
          correctOptionId,
          hint: 'Thay R vào công thức V = (4/3)πR³.',
          explanation: `V = (4/3)π · ${R}³ = ${vol}π.`,
        },
        'm12l5_sphere',
      );
    },
  ],

  // ==================== BÀI 6: NGUYÊN HÀM & TÍCH PHÂN (GIẢI TÍCH) ====================
  math12_l6: [
    () => {
      const a = randInt(1, 4);
      const k = randInt(2, 3);
      const val = a * k * k * k;
      const { options, correctOptionId } = buildChoiceOptions(String(val), [
        String(val + 3),
        String(Math.max(1, val - 4)),
        String(3 * a * k * k),
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l6',
          branch: 'ALGEBRA',
          topicTag: 'tich_phan_co_ban',
          difficulty: 1,
          prompt: 'Tính giá trị của tích phân xác định sau:',
          formula: `I = \\int_0^{${k}} ${3 * a}x^2\\,dx`,
          options,
          correctOptionId,
          hint: `Một nguyên hàm của ${3 * a}x² là ${a === 1 ? '' : a}x³.`,
          explanation: `I = [${a === 1 ? '' : a}x³] từ 0 đến ${k} = ${a}·${k}³ = ${val}.`,
        },
        'm12l6_int',
      );
    },
    () => {
      const a = randInt(2, 5);
      const b = randInt(1, 6);
      const correct = `${a === 1 ? '' : a}x^2 + ${b}x + C`;
      const { options, correctOptionId } = buildChoiceOptions(
        correct,
        [
          `${2 * a}x^2 + ${b}x + C`,
          `${a}x^2 + C`,
          `${2 * a} + C`,
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math12_l6',
          branch: 'ALGEBRA',
          topicTag: 'nguyen_ham_da_thuc',
          difficulty: 1,
          prompt: 'Tìm họ nguyên hàm của hàm số sau:',
          formula: `f(x) = ${2 * a}x + ${b}`,
          options,
          correctOptionId,
          hint: 'Dùng ∫x dx = x²/2 và ∫k dx = kx + C.',
          explanation: `∫(${2 * a}x + ${b})dx = ${a}x² + ${b}x + C.`,
        },
        'm12l6_prim',
      );
    },
    () => {
      const f1 = randInt(2, 7);
      const f2 = randInt(3, 9);
      const k1 = randInt(2, 4);
      const k2 = randInt(1, 3);
      const ans = k1 * f1 - k2 * f2;
      const { options, correctOptionId } = buildChoiceOptions(String(ans), [
        String(k1 * f1 + k2 * f2),
        String(f1 - f2),
        String(ans + 2),
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l6',
          branch: 'ALGEBRA',
          topicTag: 'tinh_chat_tich_phan',
          difficulty: 2,
          prompt: `Biết ∫₀¹ f(x)dx = ${f1} và ∫₀¹ g(x)dx = ${f2}. Tính giá trị tích phân:`,
          formula: `I = \\int_0^1 \\left[${k1}f(x) - ${k2}g(x)\\right]\\,dx`,
          options,
          correctOptionId,
          hint: 'Áp dụng tính chất tuyến tính của tích phân.',
          explanation: `I = ${k1}(${f1}) - ${k2}(${f2}) = ${ans}.`,
        },
        'm12l6_lin',
      );
    },
  ],

  // ==================== BÀI 7: ỨNG DỤNG TÍCH PHÂN (GIẢI TÍCH) ====================
  math12_l7: [
    () => {
      const k = randInt(1, 4);
      const a = 3 * k;
      // S = ∫_0^a x^2 dx = a^3 / 3 = 9 k^3
      const area = (a * a * a) / 3;
      const { options, correctOptionId } = buildChoiceOptions(String(area), [
        String(a * a),
        String(area * 2),
        String(a * a * a),
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l7',
          branch: 'ALGEBRA',
          topicTag: 'dien_tich_hinh_phang',
          difficulty: 1,
          prompt: `Tính diện tích hình phẳng giới hạn bởi đồ thị y = x², trục hoành và hai đường thẳng x = 0, x = ${a}:`,
          formula: `S = \\int_0^{${a}} x^2\\,dx`,
          options,
          correctOptionId,
          hint: 'Vì x² ≥ 0 nên S = [x³/3] từ 0 đến a.',
          explanation: `S = ${a}³/3 = ${area}.`,
        },
        'm12l7_area',
      );
    },
    () => {
      const h = randInt(2, 6);
      const r = randInt(2, 5);
      // Quay y = r quanh Ox từ 0 đến h -> V = π * r^2 * h
      const vol = r * r * h;
      const { options, correctOptionId } = buildChoiceOptions(`${vol}\\pi`, [
        `${r * h}\\pi`,
        `${2 * r * h}\\pi`,
        `${vol}`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l7',
          branch: 'ALGEBRA',
          topicTag: 'the_tich_tron_xoay',
          difficulty: 2,
          prompt: `Cho hình phẳng giới hạn bởi đường thẳng y = ${r}, trục Ox và x = 0, x = ${h} quay quanh trục Ox. Tính thể tích khối tròn xoay tạo thành:`,
          formula: `V = \\pi \\int_0^{${h}} [f(x)]^2\\,dx`,
          options,
          correctOptionId,
          hint: 'Nhớ có hệ số π và bình phương hàm f(x) trước khi lấy tích phân.',
          explanation: `V = π ∫₀^${h} ${r}² dx = π · ${r * r} · ${h} = ${vol}π.`,
        },
        'm12l7_vol',
      );
    },
    () => {
      const k = randInt(1, 3);
      // Giới hạn bởi y = 3x^2 và y = 3k^2 -> trên [-k; k]: S = 2 ∫_0^k (3k^2 - 3x^2) dx = 2(3k^3 - k^3) = 4k^3
      const area = 4 * k * k * k;
      const { options, correctOptionId } = buildChoiceOptions(String(area), [
        String(2 * k * k * k),
        String(6 * k * k * k),
        String(3 * k * k),
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l7',
          branch: 'ALGEBRA',
          topicTag: 'dien_tich_hai_do_thi',
          difficulty: 3,
          prompt: 'Tính diện tích hình phẳng giới hạn bởi hai đường:',
          formula: `y = 3x^2 \\quad \\text{và} \\quad y = ${3 * k * k}`,
          options,
          correctOptionId,
          hint: `Tìm hoành độ giao điểm x = ±${k}, rồi tính tích phân trên [-${k}; ${k}] của (${3 * k * k} - 3x²).`,
          explanation: `S = 2∫₀^${k} (${3 * k * k} - 3x²)dx = 2[${3 * k * k}x - x³]₀^${k} = 2(${2 * k * k * k}) = ${area}.`,
        },
        'm12l7_two',
      );
    },
  ],

  // ==================== BÀI 8: XÁC SUẤT CÓ ĐIỀU KIỆN & BAYES (XÁC SUẤT – TK) ====================
  math12_l8: [
    () => {
      const pB = pickOne([0.4, 0.5, 0.6, 0.8] as const);
      const ans = pickOne([0.25, 0.4, 0.5, 0.6] as const);
      const pAB = Number((pB * ans).toFixed(3));
      const { options, correctOptionId } = buildChoiceOptions(String(ans), [
        String(Number((pB * pAB).toFixed(3))),
        String(Number((ans + 0.15).toFixed(2))),
        String(Number(Math.max(0.1, ans - 0.15).toFixed(2))),
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l8',
          branch: 'PROB_STATS',
          topicTag: 'xac_suat_co_dieu_kien',
          difficulty: 1,
          prompt: `Cho P(A ∩ B) = ${pAB} và P(B) = ${pB}. Tính xác suất có điều kiện P(A | B):`,
          formula: `P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}`,
          options,
          correctOptionId,
          hint: `Chia P(A ∩ B) cho P(B).`,
          explanation: `P(A | B) = ${pAB} / ${pB} = ${ans}.`,
        },
        'm12l8_cond',
      );
    },
    () => {
      const pH1 = pickOne([0.4, 0.5, 0.6] as const);
      const pH2 = Number((1 - pH1).toFixed(1));
      const pA1 = pickOne([0.2, 0.3, 0.5] as const);
      const pA2 = pickOne([0.1, 0.4, 0.5] as const);
      const total = Number((pH1 * pA1 + pH2 * pA2).toFixed(3));
      const { options, correctOptionId } = buildChoiceOptions(String(total), [
        String(Number((pA1 + pA2).toFixed(2))),
        String(Number((pH1 * pA1).toFixed(3))),
        String(Number((total + 0.1).toFixed(3))),
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l8',
          branch: 'PROB_STATS',
          topicTag: 'xac_suat_toan_phan',
          difficulty: 2,
          prompt: `Biết P(H) = ${pH1}, P(A | H) = ${pA1} và P(A | H̄) = ${pA2}. Tính xác suất toàn phần P(A):`,
          formula: `P(A) = P(H)P(A\\mid H) + P(\\overline{H})P(A\\mid \\overline{H})`,
          options,
          correctOptionId,
          hint: `Tính P(H̄) = 1 - ${pH1} = ${pH2} rồi thay vào công thức xác suất toàn phần.`,
          explanation: `P(A) = ${pH1}·${pA1} + ${pH2}·${pA2} = ${total}.`,
        },
        'm12l8_total',
      );
    },
    () => {
      const pA = pickOne([0.4, 0.5, 0.6] as const);
      const pBA = pickOne([0.3, 0.5, 0.8] as const);
      const pB = Number((pA * pBA * 2).toFixed(3));
      const ans = 0.5;
      const { options, correctOptionId } = buildChoiceOptions(String(ans), [
        String(Number((pA * pBA).toFixed(3))),
        '0.25',
        '0.75',
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l8',
          branch: 'PROB_STATS',
          topicTag: 'cong_thuc_bayes',
          difficulty: 3,
          prompt: `Cho P(A) = ${pA}, P(B | A) = ${pBA} và P(B) = ${pB}. Theo công thức Bayes, tính P(A | B):`,
          formula: `P(A \\mid B) = \\frac{P(A)P(B \\mid A)}{P(B)}`,
          options,
          correctOptionId,
          hint: 'Thay trực tiếp vào công thức Bayes.',
          explanation: `P(A | B) = (${pA} · ${pBA}) / ${pB} = ${ans}.`,
        },
        'm12l8_bayes',
      );
    },
  ],

  // ==================== BÀI 9: HỆ TỌA ĐỘ OXYZ & MẶT PHẲNG (HÌNH HỌC) ====================
  math12_l9: [
    () => {
      const A = randNonZero(-5, 6);
      const B = randNonZero(-5, 6);
      const C = randNonZero(-5, 6);
      const D = randInt(-9, 9);
      const planeExpr = `${formatSignedTerm(A, 'x', true)}${formatSignedTerm(B, 'y')}${formatSignedTerm(C, 'z')}${formatSignedTerm(D)} = 0`;
      const { options, correctOptionId } = buildChoiceOptions(`(${A}; ${B}; ${C})`, [
        `(${A}; ${-B}; ${C})`,
        `(${A}; ${B}; ${D})`,
        `(${B}; ${C}; ${D})`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l9',
          branch: 'GEOMETRY',
          topicTag: 'vtpt_mat_phang_oxyz',
          difficulty: 1,
          prompt: 'Trong không gian Oxyz, một vectơ pháp tuyến của mặt phẳng (P) là:',
          formula: `(P):\\; ${planeExpr}`,
          options,
          correctOptionId,
          hint: 'Mặt phẳng Ax + By + Cz + D = 0 có vectơ pháp tuyến n = (A; B; C).',
          explanation: `Các hệ số của x, y, z lần lượt là ${A}, ${B}, ${C} ⇒ n = (${A}; ${B}; ${C}).`,
        },
        'm12l9_normal',
      );
    },
    () => {
      const [A, B, C, norm] = pickOne(PYTHAGOREAN_4D);
      const x0 = randInt(-2, 3);
      const y0 = randInt(-2, 3);
      const z0 = randInt(-2, 3);
      const k = randInt(1, 4);
      const D = k * norm - (A * x0 + B * y0 + C * z0);
      const planeExpr = `${formatSignedTerm(A, 'x', true)}${formatSignedTerm(B, 'y')}${formatSignedTerm(C, 'z')}${formatSignedTerm(D)} = 0`;
      const { options, correctOptionId } = buildChoiceOptions(String(k), [
        String(k + 1),
        String(Math.max(1, k - 1)),
        String(k * norm),
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l9',
          branch: 'GEOMETRY',
          topicTag: 'khoang_cach_diem_mp_oxyz',
          difficulty: 2,
          prompt: `Trong không gian Oxyz, tính khoảng cách từ điểm M(${x0}; ${y0}; ${z0}) đến mặt phẳng (P):`,
          formula: `(P):\\; ${planeExpr}`,
          options,
          correctOptionId,
          hint: 'Dùng công thức d(M, (P)) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²).',
          explanation: `d(M, (P)) = |${A}(${x0}) + ${B}(${y0}) + ${C}(${z0}) + (${D})| / ${norm} = ${k * norm} / ${norm} = ${k}.`,
        },
        'm12l9_dist',
      );
    },
    () => {
      const a1 = randNonZero(-3, 4);
      const a2 = randNonZero(-3, 4);
      const a3 = randNonZero(-3, 4);
      const b1 = randNonZero(-3, 4);
      const b2 = randNonZero(-3, 4);
      const b3 = randNonZero(-3, 4);
      const c1 = a2 * b3 - a3 * b2;
      const c2 = a3 * b1 - a1 * b3;
      const c3 = a1 * b2 - a2 * b1;
      const { options, correctOptionId } = buildChoiceOptions(`(${c1}; ${c2}; ${c3})`, [
        `(${-c1}; ${c2}; ${c3})`,
        `(${c1}; ${-c2}; ${c3})`,
        `(${a1 * b1}; ${a2 * b2}; ${a3 * b3})`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l9',
          branch: 'GEOMETRY',
          topicTag: 'tich_co_huong_oxyz',
          difficulty: 2,
          prompt: 'Trong không gian Oxyz, tính tọa độ tích có hướng [a, b] của hai vectơ:',
          formula: `\\vec{a} = (${a1}; ${a2}; ${a3}),\\quad \\vec{b} = (${b1}; ${b2}; ${b3})`,
          options,
          correctOptionId,
          hint: 'Dùng 3 định thức cấp hai: (a₂b₃ - a₃b₂; a₃b₁ - a₁b₃; a₁b₂ - a₂b₁).',
          explanation: `[a, b] = (${a2}·${b3} - ${a3}·${b2}; ${a3}·${b1} - ${a1}·${b3}; ${a1}·${b2} - ${a2}·${b1}) = (${c1}; ${c2}; ${c3}).`,
        },
        'm12l9_cross',
      );
    },
  ],

  // ==================== BÀI 10: ĐƯỜNG THẲNG & MẶT CẦU OXYZ (HÌNH HỌC) ====================
  math12_l10: [
    () => {
      const a = randNonZero(-4, 5);
      const b = randNonZero(-4, 5);
      const c = randNonZero(-4, 5);
      const R = randInt(2, 7);
      const d = a * a + b * b + c * c - R * R;
      const sphereExpr = `x^2 + y^2 + z^2${formatSignedTerm(-2 * a, 'x')}${formatSignedTerm(-2 * b, 'y')}${formatSignedTerm(-2 * c, 'z')}${formatSignedTerm(d)} = 0`;
      const { options, correctOptionId } = buildChoiceOptions(`I(${a}; ${b}; ${c}),\\; R = ${R}`, [
        `I(${-a}; ${-b}; ${-c}),\\; R = ${R}`,
        `I(${a}; ${b}; ${c}),\\; R = ${R * R}`,
        `I(${2 * a}; ${2 * b}; ${2 * c}),\\; R = ${R}`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l10',
          branch: 'GEOMETRY',
          topicTag: 'tam_ban_kinh_mat_cau',
          difficulty: 2,
          prompt: 'Trong không gian Oxyz, tìm tọa độ tâm I và bán kính R của mặt cầu (S):',
          formula: `(S):\\; ${sphereExpr}`,
          options,
          correctOptionId,
          hint: 'Chia hệ số của x, y, z cho -2 được tâm I(a; b; c), bán kính R = √(a² + b² + c² - d).',
          explanation: `Tâm I(${a}; ${b}; ${c}) và R = √(${a}² + ${b}² + ${c}² - (${d})) = √${R * R} = ${R}.`,
        },
        'm12l10_sphere',
      );
    },
    () => {
      const x0 = randInt(-4, 5);
      const y0 = randInt(-4, 5);
      const z0 = randInt(-4, 5);
      const u1 = randNonZero(-5, 6);
      const u2 = randNonZero(-5, 6);
      const u3 = randNonZero(-5, 6);
      const { options, correctOptionId } = buildChoiceOptions(`\\vec{u} = (${u1}; ${u2}; ${u3})`, [
        `\\vec{u} = (${x0}; ${y0}; ${z0})`,
        `\\vec{u} = (${-x0}; ${-y0}; ${-z0})`,
        `\\vec{u} = (${u1}; ${-u2}; ${u3})`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math12_l10',
          branch: 'GEOMETRY',
          topicTag: 'vtcp_duong_thang_oxyz',
          difficulty: 1,
          prompt: 'Trong không gian Oxyz, một vectơ chỉ phương của đường thẳng d có phương trình chính tắc dưới đây là:',
          formula: `d:\\; \\frac{x ${formatSignedTerm(-x0)}}{${u1}} = \\frac{y ${formatSignedTerm(-y0)}}{${u2}} = \\frac{z ${formatSignedTerm(-z0)}}{${u3}}`,
          options,
          correctOptionId,
          hint: 'Tọa độ vectơ chỉ phương chính là bộ ba số ở mẫu số của phương trình chính tắc.',
          explanation: `Các mẫu số lần lượt là ${u1}, ${u2}, ${u3} ⇒ u = (${u1}; ${u2}; ${u3}).`,
        },
        'm12l10_dir',
      );
    },
    () => {
      const x = randNonZero(-6, 7);
      const y = randNonZero(-6, 7);
      const z = randNonZero(-6, 7);
      const plane = pickOne(['(Oxy)', '(Oyz)', '(Oxz)'] as const);
      const proj =
        plane === '(Oxy)'
          ? `(${x}; ${y}; 0)`
          : plane === '(Oyz)'
            ? `(0; ${y}; ${z})`
            : `(${x}; 0; ${z})`;
      const { options, correctOptionId } = buildChoiceOptions(proj, [
        `(${x}; ${y}; ${-z})`,
        `(0; 0; ${z})`,
        `(${x}; 0; 0)`,
        `(0; ${y}; 0)`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math12_l10',
          branch: 'GEOMETRY',
          topicTag: 'hinh_chieu_oxyz',
          difficulty: 1,
          prompt: `Trong không gian Oxyz, tìm tọa độ hình chiếu vuông góc của điểm M(${x}; ${y}; ${z}) lên mặt phẳng tọa độ ${plane}:`,
          options,
          correctOptionId,
          hint: `Hình chiếu lên ${plane}: giữ nguyên hai tọa độ có mặt trong tên mặt phẳng, tọa độ còn lại bằng 0.`,
          explanation: `Chiếu M(${x}; ${y}; ${z}) lên ${plane} cho tọa độ ${proj}.`,
        },
        'm12l10_proj',
      );
    },
  ],
};
