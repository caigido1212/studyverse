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

export const GRADE_11_GENERATORS: Record<string, ProceduralTemplateFn[]> = {
  // ==================== BÀI 1: GÓC & GIÁ TRỊ LƯỢNG GIÁC (ĐẠI SỐ) ====================
  math11_l1: [
    () => {
      const degOptions = [30, 45, 60, 120, 135, 150, 210, 240, 300] as const;
      const deg = pickOne(degOptions);
      const rad = formatFractionLatex(deg, 180).replace(/^-?/, '') + '\\pi';
      const cleanRad = rad
        .replace(/^1\\pi/, '\\pi')
        .replace(/\\frac\{1\}\{(\d+)\}\\pi/, '\\frac{\\pi}{$1}');
      const { options, correctOptionId } = buildChoiceOptions(
        cleanRad,
        [
          formatFractionLatex(deg + 30, 180) + '\\pi',
          formatFractionLatex(Math.max(15, deg - 30), 180) + '\\pi',
          formatFractionLatex(deg, 90) + '\\pi',
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math11_l1',
          branch: 'ALGEBRA',
          topicTag: 'doi_do_radian',
          difficulty: 1,
          prompt: `Đổi số đo góc ${deg}° sang đơn vị radian:`,
          options,
          correctOptionId,
          hint: 'Nhân số đo độ với π/180 rồi rút gọn phân số.',
          explanation: `${deg}° = ${deg} · π / 180 = ${cleanRad}.`,
        },
        'm11l1_rad',
      );
    },
    () => {
      const [a, b, c] = pickOne([
        [3, 4, 5],
        [4, 3, 5],
        [5, 12, 13],
        [8, 15, 17],
      ] as const);
      const correct = formatFractionLatex(b, c);
      const { options, correctOptionId } = buildChoiceOptions(
        correct,
        [
          formatFractionLatex(-b, c),
          formatFractionLatex(a, b),
          formatFractionLatex(c - a, c),
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math11_l1',
          branch: 'ALGEBRA',
          topicTag: 'he_thuc_luong_giac',
          difficulty: 2,
          prompt: 'Cho góc nhọn α ∈ (0; π/2) thỏa mãn giá trị sin α dưới đây. Tính cos α:',
          formula: `\\sin\\alpha = \\frac{${a}}{${c}}`,
          options,
          correctOptionId,
          hint: 'Dùng sin²α + cos²α = 1 và cos α > 0 vì α ở góc phần tư thứ nhất.',
          explanation: `cos α = √(1 - (${a}/${c})²) = √(${b * b}/${c * c}) = ${b}/${c}.`,
        },
        'm11l1_sincos',
      );
    },
    () => {
      const [a, b, c] = pickOne([
        [3, 4, 5],
        [4, 3, 5],
        [5, 12, 13],
      ] as const);
      const cos2 = formatFractionLatex(b * b - a * a, c * c);
      const { options, correctOptionId } = buildChoiceOptions(
        cos2,
        [
          formatFractionLatex(2 * a * b, c * c),
          formatFractionLatex(a * a - b * b, c * c),
          formatFractionLatex(b, c),
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math11_l1',
          branch: 'ALGEBRA',
          topicTag: 'cong_thuc_nhan_doi',
          difficulty: 2,
          prompt: 'Cho sin α như bên dưới. Tính giá trị của cos 2α:',
          formula: `\\sin\\alpha = \\frac{${a}}{${c}} \\implies \\cos 2\\alpha = ?`,
          options,
          correctOptionId,
          hint: 'Áp dụng công thức nhân đôi cos 2α = 1 - 2sin²α.',
          explanation: `cos 2α = 1 - 2(${a}/${c})² = 1 - ${2 * a * a}/${c * c} = ${b * b - a * a}/${c * c}.`,
        },
        'm11l1_double',
      );
    },
  ],

  // ==================== BÀI 2: HÀM SỐ & PHƯƠNG TRÌNH LƯỢNG GIÁC (ĐẠI SỐ) ====================
  math11_l2: [
    () => {
      const a = randInt(2, 6);
      const b = randInt(-4, 5);
      const maxVal = a + b;
      const { options, correctOptionId } = buildChoiceOptions(String(maxVal), [
        String(b - a),
        String(a),
        String(maxVal + 2),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l2',
          branch: 'ALGEBRA',
          topicTag: 'gtln_luong_giac',
          difficulty: 1,
          prompt: 'Tìm giá trị lớn nhất của hàm số lượng giác sau trên ℝ:',
          formula: `y = ${a}\\sin x ${formatSignedTerm(b)}`,
          options,
          correctOptionId,
          hint: 'Vì -1 ≤ sin x ≤ 1 nên hàm đạt GTLN khi sin x = 1.',
          explanation: `Ta có -${a} + (${b}) ≤ ${a}sin x + (${b}) ≤ ${a} + (${b}) = ${maxVal}.`,
        },
        'm11l2_max',
      );
    },
    () => {
      const k = randInt(2, 6);
      const correct = formatFractionLatex(2, k) + '\\pi';
      const cleanCorrect = k === 2 ? '\\pi' : correct.replace(/^\\frac\{1\}\{(\d+)\}\\pi/, '\\frac{\\pi}{$1}');
      const { options, correctOptionId } = buildChoiceOptions(
        cleanCorrect,
        [
          `${2 * k}\\pi`,
          formatFractionLatex(1, k) + '\\pi',
          '2\\pi',
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math11_l2',
          branch: 'ALGEBRA',
          topicTag: 'chu_ky_tuan_hoan',
          difficulty: 2,
          prompt: 'Tìm chu kỳ tuần hoàn T của hàm số lượng giác sau:',
          formula: `y = \\cos(${k}x)`,
          options,
          correctOptionId,
          hint: 'Chu kỳ của hàm số y = cos(ax) là T = 2π / |a|.',
          explanation: `Chu kỳ tuần hoàn T = 2π / ${k} = ${cleanCorrect}.`,
        },
        'm11l2_period',
      );
    },
    () => {
      const k = randInt(1, 4);
      const rhs = pickOne([0, 1, -1] as const);
      const ans =
        rhs === 0
          ? `x = k\\pi`
          : rhs === 1
            ? `x = \\frac{\\pi}{2} + k2\\pi`
            : `x = -\\frac{\\pi}{2} + k2\\pi`;
      void k;
      const { options, correctOptionId } = buildChoiceOptions(
        ans,
        [
          `x = k2\\pi`,
          `x = \\frac{\\pi}{2} + k\\pi`,
          `x = \\pi + k2\\pi`,
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math11_l2',
          branch: 'ALGEBRA',
          topicTag: 'pt_luong_giac_co_ban',
          difficulty: 1,
          prompt: 'Họ nghiệm (với k ∈ ℤ) của phương trình lượng giác đặc biệt sau là:',
          formula: `\\sin x = ${rhs}`,
          options,
          correctOptionId,
          hint: 'Nhớ 3 trường hợp đặc biệt của sin x = 0, 1, -1 trên đường tròn lượng giác.',
          explanation: `Với phương trình sin x = ${rhs}, họ nghiệm chuẩn là ${ans} (k ∈ ℤ).`,
        },
        'm11l2_eq',
      );
    },
  ],

  // ==================== BÀI 3: DÃY SỐ, CSC & CSN (ĐẠI SỐ) ====================
  math11_l3: [
    () => {
      const u1 = randInt(1, 9);
      const d = randNonZero(-5, 6);
      const n = randInt(5, 11);
      const un = u1 + (n - 1) * d;
      const { options, correctOptionId } = buildChoiceOptions(String(un), [
        String(un + d),
        String(un - d),
        String(u1 + n * d + 2),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l3',
          branch: 'ALGEBRA',
          topicTag: 'cap_so_cong',
          difficulty: 1,
          prompt: `Cho cấp số cộng (uₙ) có u₁ = ${u1} và công sai d = ${d}. Tính số hạng u_${n}:`,
          formula: `u_n = u_1 + (n - 1)d`,
          options,
          correctOptionId,
          hint: `Thay n = ${n} vào công thức u_${n} = u₁ + ${n - 1}d.`,
          explanation: `u_${n} = ${u1} + ${n - 1}·(${d}) = ${un}.`,
        },
        'm11l3_csc',
      );
    },
    () => {
      const u1 = randInt(1, 5);
      const q = pickOne([2, 3, -2] as const);
      const n = randInt(4, 6);
      const un = u1 * q ** (n - 1);
      const { options, correctOptionId } = buildChoiceOptions(String(un), [
        String(un * q),
        String(u1 * q ** (n - 2)),
        String(u1 + (n - 1) * q),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l3',
          branch: 'ALGEBRA',
          topicTag: 'cap_so_nhan',
          difficulty: 1,
          prompt: `Cho cấp số nhân (uₙ) có u₁ = ${u1} và công bội q = ${q}. Tính số hạng u_${n}:`,
          formula: `u_n = u_1 \\cdot q^{n - 1}`,
          options,
          correctOptionId,
          hint: `Tính u_${n} = ${u1} · (${q})^${n - 1}.`,
          explanation: `u_${n} = ${u1} × (${q})^${n - 1} = ${un}.`,
        },
        'm11l3_csn',
      );
    },
    () => {
      const u1 = randInt(1, 6);
      const d = randInt(2, 5);
      const n = randInt(6, 10);
      const sn = (n * (2 * u1 + (n - 1) * d)) / 2;
      const { options, correctOptionId } = buildChoiceOptions(String(sn), [
        String(sn + d),
        String(sn - n),
        String(u1 + (n - 1) * d),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l3',
          branch: 'ALGEBRA',
          topicTag: 'tong_csc',
          difficulty: 2,
          prompt: `Tính tổng ${n} số hạng đầu S_${n} của cấp số cộng có u₁ = ${u1}, công sai d = ${d}:`,
          formula: `S_n = \\frac{n[2u_1 + (n - 1)d]}{2}`,
          options,
          correctOptionId,
          hint: 'Thay trực tiếp u₁, d và n vào công thức tính tổng cấp số cộng.',
          explanation: `S_${n} = ${n}·[2(${u1}) + ${n - 1}·${d}] / 2 = ${sn}.`,
        },
        'm11l3_sum',
      );
    },
  ],

  // ==================== BÀI 4: GIỚI HẠN & LIÊN TỤC (ĐẠI SỐ – GIẢI TÍCH) ====================
  math11_l4: [
    () => {
      const ratio = randInt(2, 7);
      const c = randInt(1, 4);
      const a = ratio * c;
      const b = randInt(1, 9);
      const d = randInt(1, 9);
      const { options, correctOptionId } = buildChoiceOptions(String(ratio), [
        String(ratio + 1),
        String(a),
        String(Math.max(1, ratio - 1)),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l4',
          branch: 'ALGEBRA',
          topicTag: 'gioi_han_day_so',
          difficulty: 1,
          prompt: 'Tính giới hạn của dãy số sau:',
          formula: `\\lim_{n \\to +\\infty} \\frac{${a}n + ${b}}{${c}n + ${d}}`,
          options,
          correctOptionId,
          hint: 'Chia cả tử và mẫu cho bậc cao nhất là n.',
          explanation: `Giới hạn bằng tỉ số hệ số bậc cao nhất: ${a}/${c} = ${ratio}.`,
        },
        'm11l4_seq',
      );
    },
    () => {
      const r = randInt(2, 7);
      const ans = 2 * r;
      const { options, correctOptionId } = buildChoiceOptions(String(ans), [
        String(r),
        String(r * r),
        '0',
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l4',
          branch: 'ALGEBRA',
          topicTag: 'gioi_han_dang_0_0',
          difficulty: 2,
          prompt: 'Tính giới hạn dạng vô định 0/0 của hàm số sau:',
          formula: `\\lim_{x \\to ${r}} \\frac{x^2 - ${r * r}}{x - ${r}}`,
          options,
          correctOptionId,
          hint: `Phân tích tử số thành (x - ${r})(x + ${r}) rồi rút gọn nhân tử (x - ${r}).`,
          explanation: `Rút gọn còn lim(x → ${r}) (x + ${r}) = ${r} + ${r} = ${ans}.`,
        },
        'm11l4_zero',
      );
    },
    () => {
      const r = randInt(1, 5);
      const a = randInt(2, 5);
      const mAns = a * r + 3;
      const { options, correctOptionId } = buildChoiceOptions(`m = ${mAns}`, [
        `m = ${mAns - 3}`,
        `m = ${a + r}`,
        `m = ${mAns + 2}`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l4',
          branch: 'ALGEBRA',
          topicTag: 'ham_so_lien_tuc',
          difficulty: 2,
          prompt: `Tìm giá trị m để hàm số sau liên tục tại x₀ = ${r}:`,
          formula: `f(x) = \\begin{cases} ${a}x + 3 & \\text{khi } x \\neq ${r} \\\\ m & \\text{khi } x = ${r} \\end{cases}`,
          options,
          correctOptionId,
          hint: `Hàm liên tục tại x₀ = ${r} khi lim(x → ${r}) f(x) = f(${r}).`,
          explanation: `lim(x → ${r}) (${a}x + 3) = ${a}(${r}) + 3 = ${mAns} ⇒ m = ${mAns}.`,
        },
        'm11l4_cont',
      );
    },
  ],

  // ==================== BÀI 5: QUAN HỆ SONG SONG KHÔNG GIAN (HÌNH HỌC) ====================
  math11_l5: [
    () => {
      const kNum = pickOne([1, 2, 3] as const);
      const kDen = kNum + randInt(1, 3);
      const baseLen = kDen * randInt(2, 5);
      const ans = (baseLen * kNum) / kDen;
      const { options, correctOptionId } = buildChoiceOptions(`${ans} cm`, [
        `${baseLen - ans} cm`,
        `${ans + kNum} cm`,
        `${baseLen} cm`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l5',
          branch: 'GEOMETRY',
          topicTag: 'thiet_dien_song_song',
          difficulty: 2,
          prompt: `Cho hình chóp S.ABCD có cạnh đáy AB = ${baseLen} cm. Mặt phẳng (α) song song với mặt đáy (ABCD) cắt cạnh SA tại M sao cho SM/SA = ${kNum}/${kDen} và cắt SB tại N. Tính độ dài đoạn thẳng MN:`,
          options,
          correctOptionId,
          hint: 'Vì (α) // (ABCD) nên giao tuyến MN // AB; áp dụng định lý Thalès trong ΔSAB.',
          explanation: `Do MN // AB nên MN/AB = SM/SA = ${kNum}/${kDen} ⇒ MN = ${baseLen} × ${kNum}/${kDen} = ${ans} cm.`,
        },
        'm11l5_thales',
      );
    },
    () => {
      const k = pickOne([2, 3, 4] as const);
      const baseArea = k * k * randInt(2, 6);
      const secArea = baseArea / (k * k);
      const { options, correctOptionId } = buildChoiceOptions(`${secArea} cm²`, [
        `${baseArea / k} cm²`,
        `${secArea * 2} cm²`,
        `${baseArea} cm²`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l5',
          branch: 'GEOMETRY',
          topicTag: 'dien_tich_thiet_dien_ss',
          difficulty: 2,
          prompt: `Cho hình chóp S.ABCD có diện tích đáy bằng ${baseArea} cm². Mặt phẳng (P) song song với đáy cắt cạnh bên SA tại M với SM/SA = 1/${k}. Tính diện tích thiết diện do (P) cắt hình chóp:`,
          options,
          correctOptionId,
          hint: 'Thiết diện đồng dạng với đáy theo tỉ số k = SM/SA, nên tỉ số diện tích bằng k².',
          explanation: `S_thiết diện = (1/${k})² · S_đáy = ${baseArea} / ${k * k} = ${secArea} cm².`,
        },
        'm11l5_area',
      );
    },
    () => {
      const n = randInt(3, 7);
      const faces = n + 2;
      const edges = 3 * n;
      const { options, correctOptionId } = buildChoiceOptions(`${faces} mặt và ${edges} cạnh`, [
        `${n + 1} mặt và ${2 * n} cạnh`,
        `${faces} mặt và ${2 * n} cạnh`,
        `${n + 3} mặt và ${edges} cạnh`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l5',
          branch: 'GEOMETRY',
          topicTag: 'lang_tru_song_song',
          difficulty: 1,
          prompt: `Một hình lăng trụ có hai mặt đáy là đa giác ${n} cạnh (n = ${n}). Hình lăng trụ đó có bao nhiêu mặt và bao nhiêu cạnh?`,
          options,
          correctOptionId,
          hint: 'Lăng trụ n-giác có 2 đáy + n mặt bên; 2n cạnh đáy + n cạnh bên song song.',
          explanation: `Số mặt = n + 2 = ${faces}; số cạnh = 3n = ${edges}.`,
        },
        'm11l5_prism',
      );
    },
  ],

  // ==================== BÀI 6: LŨY THỪA & LÔGARIT (ĐẠI SỐ) ====================
  math11_l6: [
    () => {
      const p = randInt(2, 6);
      const q = randInt(1, 4);
      const val = p + q;
      const { options, correctOptionId } = buildChoiceOptions(String(val), [
        String(val + 1),
        String(Math.max(1, val - 1)),
        String(p * q),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l6',
          branch: 'ALGEBRA',
          topicTag: 'tinh_logarit',
          difficulty: 1,
          prompt: 'Tính giá trị của biểu thức lôgarit sau:',
          formula: `P = \\log_2(${2 ** p}) + \\log_3(${3 ** q})`,
          options,
          correctOptionId,
          hint: `Biến đổi ${2 ** p} = 2^${p} và ${3 ** q} = 3^${q}.`,
          explanation: `P = log₂(2^${p}) + log₃(3^${q}) = ${p} + ${q} = ${val}.`,
        },
        'm11l6_log',
      );
    },
    () => {
      const a = randInt(2, 5);
      const b = randInt(2, 6);
      const ans = a * b;
      const { options, correctOptionId } = buildChoiceOptions(`${ans}`, [
        `${a + b}`,
        `${a ** b}`,
        `${b - a}`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l6',
          branch: 'ALGEBRA',
          topicTag: 'tinh_chat_logarit',
          difficulty: 2,
          prompt: `Với a > 0, a ≠ 1 và b > 0, biết log_a(b) = ${b}. Tính giá trị của biểu thức:`,
          formula: `T = \\log_a(b^{${a}})`,
          options,
          correctOptionId,
          hint: 'Dùng quy tắc đưa số mũ ra ngoài: log_a(b^k) = k · log_a(b).',
          explanation: `T = ${a} · log_a(b) = ${a} × ${b} = ${ans}.`,
        },
        'm11l6_prop',
      );
    },
    () => {
      const k = randInt(1, 8);
      const { options, correctOptionId } = buildChoiceOptions(`(${k}; +\\infty)`, [
        `[${k}; +\\infty)`,
        `(-\\infty; ${k})`,
        `\\mathbb{R} \\setminus \\{${k}\\}`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math11_l6',
          branch: 'ALGEBRA',
          topicTag: 'txd_ham_logarit',
          difficulty: 1,
          prompt: 'Tìm tập xác định của hàm số lôgarit sau:',
          formula: `y = \\log_3(x - ${k})`,
          options,
          correctOptionId,
          hint: 'Biểu thức bên trong dấu lôgarit phải dương hẳn (> 0).',
          explanation: `Điều kiện xác định: x - ${k} > 0 ⇔ x > ${k} → D = (${k}; +∞).`,
        },
        'm11l6_dom',
      );
    },
  ],

  // ==================== BÀI 7: PHƯƠNG TRÌNH & BPT MŨ – LÔGARIT (ĐẠI SỐ) ====================
  math11_l7: [
    () => {
      const base = pickOne([2, 3] as const);
      const exp = randInt(2, 4);
      const shift = randInt(1, 5);
      const xAns = exp + shift;
      const rhs = base ** exp;
      const { options, correctOptionId } = buildChoiceOptions(`x = ${xAns}`, [
        `x = ${exp}`,
        `x = ${exp - shift}`,
        `x = ${rhs}`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l7',
          branch: 'ALGEBRA',
          topicTag: 'pt_mu_co_ban',
          difficulty: 1,
          prompt: 'Tìm nghiệm của phương trình mũ sau:',
          formula: `${base}^{x - ${shift}} = ${rhs}`,
          options,
          correctOptionId,
          hint: `Đưa ${rhs} về lũy thừa cùng cơ số ${base}^${exp}.`,
          explanation: `${base}^(x - ${shift}) = ${base}^${exp} ⇔ x - ${shift} = ${exp} ⇔ x = ${xAns}.`,
        },
        'm11l7_exp',
      );
    },
    () => {
      const base = pickOne([2, 3] as const);
      const rhs = randInt(2, 3);
      const shift = randInt(1, 6);
      const xAns = base ** rhs + shift;
      const { options, correctOptionId } = buildChoiceOptions(`x = ${xAns}`, [
        `x = ${base ** rhs - shift}`,
        `x = ${base * rhs + shift}`,
        `x = ${rhs + shift}`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l7',
          branch: 'ALGEBRA',
          topicTag: 'pt_logarit_co_ban',
          difficulty: 1,
          prompt: 'Nghiệm của phương trình lôgarit sau là:',
          formula: `\\log_${base}(x - ${shift}) = ${rhs}`,
          options,
          correctOptionId,
          hint: `Dùng định nghĩa lôgarit: x - ${shift} = ${base}^${rhs}.`,
          explanation: `Điều kiện x > ${shift}. Ta có x - ${shift} = ${base}^${rhs} = ${base ** rhs} ⇒ x = ${xAns}.`,
        },
        'm11l7_logeq',
      );
    },
    () => {
      const exp = randInt(2, 4);
      const rhs = 2 ** exp;
      const { options, correctOptionId } = buildChoiceOptions(`(${exp}; +\\infty)`, [
        `(-\\infty; ${exp})`,
        `[${exp}; +\\infty)`,
        `(0; ${exp})`,
      ], true);
      return makeQuestion(
        {
          lessonId: 'math11_l7',
          branch: 'ALGEBRA',
          topicTag: 'bpt_mu',
          difficulty: 2,
          prompt: 'Tập nghiệm của bất phương trình mũ sau là:',
          formula: `2^x > ${rhs}`,
          options,
          correctOptionId,
          hint: 'Cơ số 2 > 1 nên giữ nguyên chiều bất đẳng thức khi so sánh số mũ.',
          explanation: `2^x > 2^${exp} ⇔ x > ${exp} → tập nghiệm S = (${exp}; +∞).`,
        },
        'm11l7_bpt',
      );
    },
  ],

  // ==================== BÀI 8: QUAN HỆ VUÔNG GÓC & KHOẢNG CÁCH KHÔNG GIAN (HÌNH HỌC) ====================
  math11_l8: [
    () => {
      const [a, b, c, diag] = pickOne([
        [1, 2, 2, 3],
        [2, 3, 6, 7],
        [2, 6, 9, 11],
        [3, 4, 12, 13],
        [4, 4, 7, 9],
      ] as const);
      const { options, correctOptionId } = buildChoiceOptions(`${diag} cm`, [
        `${a + b + c} cm`,
        `${diag + 2} cm`,
        `${Math.max(2, diag - 2)} cm`,
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l8',
          branch: 'GEOMETRY',
          topicTag: 'duong_cheo_hinh_hop',
          difficulty: 1,
          prompt: `Cho hình hộp chữ nhật ABCD.A'B'C'D' có ba kích thước AB = ${a} cm, AD = ${b} cm, AA' = ${c} cm. Tính độ dài đường chéo AC':`,
          formula: `AC' = \\sqrt{AB^2 + AD^2 + AA'^2}`,
          options,
          correctOptionId,
          hint: 'Đường chéo hình hộp chữ nhật bằng căn bậc hai tổng bình phương ba kích thước.',
          explanation: `AC' = √(${a}² + ${b}² + ${c}²) = √${diag * diag} = ${diag} cm.`,
        },
        'm11l8_diag',
      );
    },
    () => {
      const a = randInt(2, 8);
      const caseIdx = pickOne([0, 1, 2] as const);
      const saLabel = caseIdx === 0 ? `${a}` : caseIdx === 1 ? `${a}\\sqrt{3}` : `\\frac{${a}\\sqrt{3}}{3}`;
      const ansDeg = caseIdx === 0 ? '45°' : caseIdx === 1 ? '60°' : '30°';
      const { options, correctOptionId } = buildChoiceOptions(ansDeg, ['30°', '45°', '60°', '90°']);
      return makeQuestion(
        {
          lessonId: 'math11_l8',
          branch: 'GEOMETRY',
          topicTag: 'goc_duong_mat',
          difficulty: 2,
          prompt: `Cho hình chóp S.ABC có SA ⊥ (ABC), cạnh AB = ${a}. Tính góc giữa đường thẳng SB và mặt phẳng đáy (ABC) biết:`,
          formula: `SA = ${saLabel}`,
          options,
          correctOptionId,
          hint: 'Hình chiếu của SB lên (ABC) là AB nên góc cần tìm là ∠SBA với tan(∠SBA) = SA / AB.',
          explanation: `Trong ΔSAB vuông tại A: tan(∠SBA) = SA/AB ⇒ ∠SBA = ${ansDeg}.`,
        },
        'm11l8_angle',
      );
    },
    () => {
      const [h, d, hyp] = pickOne([
        [3, 4, 5],
        [6, 8, 10],
        [5, 12, 13],
      ] as const);
      const ans = formatFractionLatex(h * d, hyp);
      const { options, correctOptionId } = buildChoiceOptions(
        ans,
        [
          formatFractionLatex(h + d, hyp),
          formatFractionLatex(h * d, h + d),
          String(hyp),
        ],
        true,
      );
      return makeQuestion(
        {
          lessonId: 'math11_l8',
          branch: 'GEOMETRY',
          topicTag: 'khoang_cach_khong_gian',
          difficulty: 3,
          prompt: `Cho hình chóp S.ABC có SA ⊥ (ABC), ΔABC vuông tại B với AB = ${d} và chiều cao SA = ${h}. Tính khoảng cách từ điểm A đến mặt phẳng (SBC):`,
          formula: `\\frac{1}{d^2} = \\frac{1}{SA^2} + \\frac{1}{AB^2}`,
          options,
          correctOptionId,
          hint: 'Vì BC ⊥ AB và BC ⊥ SA nên BC ⊥ (SAB); kẻ AH ⊥ SB thì AH = d(A, (SBC)).',
          explanation: `Trong ΔSAB vuông tại A, đường cao AH = (SA·AB)/√(SA² + AB²) = (${h}·${d})/${hyp} = ${h * d}/${hyp}.`,
        },
        'm11l8_dist',
      );
    },
  ],

  // ==================== BÀI 9: ĐẠO HÀM & TIẾP TUYẾN (GIẢI TÍCH) ====================
  math11_l9: [
    () => {
      const a = randInt(1, 4);
      const b = randNonZero(-5, 6);
      const x0 = randInt(1, 4);
      const deriv = 2 * a * x0 + b;
      const expr = `${formatSignedTerm(a, 'x^2', true)}${formatSignedTerm(b, 'x')} + 1`;
      const { options, correctOptionId } = buildChoiceOptions(String(deriv), [
        String(deriv + 2),
        String(deriv - 2),
        String(a * x0 * x0 + b * x0),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l9',
          branch: 'ALGEBRA',
          topicTag: 'tinh_dao_ham',
          difficulty: 1,
          prompt: `Tính giá trị đạo hàm f'(${x0}) của hàm số:`,
          formula: `f(x) = ${expr}`,
          options,
          correctOptionId,
          hint: `Tính f'(x) = ${2 * a}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)} rồi thay x = ${x0}.`,
          explanation: `f'(${x0}) = ${2 * a}(${x0}) + (${b}) = ${deriv}.`,
        },
        'm11l9_deriv',
      );
    },
    () => {
      const a = randInt(1, 3);
      const x0 = randInt(1, 3);
      const k = 3 * a * x0 * x0;
      const { options, correctOptionId } = buildChoiceOptions(String(k), [
        String(a * x0 * x0 * x0),
        String(6 * a * x0),
        String(k + 3),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l9',
          branch: 'ALGEBRA',
          topicTag: 'he_so_goc_tiep_tuyen',
          difficulty: 2,
          prompt: `Tìm hệ số góc k của tiếp tuyến với đồ thị hàm số sau tại điểm có hoành độ x₀ = ${x0}:`,
          formula: `y = ${a === 1 ? '' : a}x^3 - 2`,
          options,
          correctOptionId,
          hint: 'Hệ số góc tiếp tuyến tại x₀ chính là k = y\'(x₀).',
          explanation: `y'(x) = ${3 * a}x² ⇒ k = y'(${x0}) = ${3 * a}·${x0}² = ${k}.`,
        },
        'm11l9_tan',
      );
    },
    () => {
      const a = randInt(1, 4);
      const b = randInt(1, 5);
      const x0 = randInt(1, 3);
      const d2 = 6 * a * x0 + 2 * b;
      const { options, correctOptionId } = buildChoiceOptions(String(d2), [
        String(3 * a * x0 * x0 + 2 * b * x0),
        String(6 * a),
        String(d2 + 4),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l9',
          branch: 'ALGEBRA',
          topicTag: 'dao_ham_cap_hai',
          difficulty: 2,
          prompt: `Tính đạo hàm cấp hai f''(${x0}) của hàm số:`,
          formula: `f(x) = ${a === 1 ? '' : a}x^3 + ${b === 1 ? '' : b}x^2 - 4x`,
          options,
          correctOptionId,
          hint: 'Tính f\'(x) trước, sau đó tiếp tục lấy đạo hàm để có f\'\'(x).',
          explanation: `f'(x) = ${3 * a}x² + ${2 * b}x - 4 ⇒ f''(x) = ${6 * a}x + ${2 * b} ⇒ f''(${x0}) = ${d2}.`,
        },
        'm11l9_d2',
      );
    },
  ],

  // ==================== BÀI 10: XÁC SUẤT NÂNG CAO (XÁC SUẤT – TK) ====================
  math11_l10: [
    () => {
      const pA = pickOne([0.3, 0.4, 0.5, 0.6] as const);
      const pB = pickOne([0.2, 0.4, 0.5, 0.7] as const);
      const ans = Number((pA * pB).toFixed(2));
      const { options, correctOptionId } = buildChoiceOptions(String(ans), [
        String(Number(Math.min(1, pA + pB).toFixed(2))),
        String(Number((pA + pB - ans).toFixed(2))),
        String(Number((ans + 0.1).toFixed(2))),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l10',
          branch: 'PROB_STATS',
          topicTag: 'bien_co_doc_lap',
          difficulty: 1,
          prompt: `Cho A và B là hai biến cố độc lập với P(A) = ${pA} và P(B) = ${pB}. Tính P(A ∩ B):`,
          formula: `P(A \\cap B) = P(A) \\cdot P(B)`,
          options,
          correctOptionId,
          hint: 'Với hai biến cố độc lập, xác suất giao bằng tích hai xác suất.',
          explanation: `P(A ∩ B) = ${pA} × ${pB} = ${ans}.`,
        },
        'm11l10_indep',
      );
    },
    () => {
      const pA = pickOne([0.3, 0.4, 0.5] as const);
      const pB = pickOne([0.2, 0.3, 0.4] as const);
      const pAB = Number((pA * pB).toFixed(2));
      const ans = Number((pA + pB - pAB).toFixed(2));
      const { options, correctOptionId } = buildChoiceOptions(String(ans), [
        String(Number((pA + pB).toFixed(2))),
        String(pAB),
        String(Number((1 - ans).toFixed(2))),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l10',
          branch: 'PROB_STATS',
          topicTag: 'quy_tac_cong_xac_suat',
          difficulty: 2,
          prompt: `Cho hai biến cố độc lập A, B có P(A) = ${pA}, P(B) = ${pB}. Tính xác suất biến cố hợp P(A ∪ B):`,
          formula: `P(A \\cup B) = P(A) + P(B) - P(A \\cap B)`,
          options,
          correctOptionId,
          hint: 'Tính P(A ∩ B) = P(A)P(B) rồi áp dụng công thức cộng.',
          explanation: `P(A ∪ B) = ${pA} + ${pB} - ${pAB} = ${ans}.`,
        },
        'm11l10_union',
      );
    },
    () => {
      const pA = pickOne([0.2, 0.25, 0.3, 0.35] as const);
      const pB = pickOne([0.15, 0.25, 0.4] as const);
      const ans = Number((pA + pB).toFixed(2));
      const { options, correctOptionId } = buildChoiceOptions(String(ans), [
        String(Number((pA * pB).toFixed(3))),
        String(Number((1 - ans).toFixed(2))),
        String(Number(Math.abs(pA - pB).toFixed(2))),
      ]);
      return makeQuestion(
        {
          lessonId: 'math11_l10',
          branch: 'PROB_STATS',
          topicTag: 'bien_co_xung_khac',
          difficulty: 1,
          prompt: `Cho A và B là hai biến cố xung khắc với P(A) = ${pA} và P(B) = ${pB}. Tính P(A ∪ B):`,
          options,
          correctOptionId,
          hint: 'Hai biến cố xung khắc có A ∩ B = ∅ nên P(A ∪ B) = P(A) + P(B).',
          explanation: `Vì A, B xung khắc nên P(A ∪ B) = ${pA} + ${pB} = ${ans}.`,
        },
        'm11l10_disjoint',
      );
    },
  ],
};
