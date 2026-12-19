import { QuestionType } from '@studyverse/shared';
import { StudyLessonDoc } from './types';

export const GRADE_11_LESSONS: StudyLessonDoc[] = [
  // ==================== HỌC KỲ 1 ====================
  // BÀI 1
  {
    id: 'math11_l1',
    grade: 11,
    semester: 1,
    chapterTitle: 'Chương I: Hàm số lượng giác',
    lessonNumber: 1,
    title: 'Góc lượng giác, Giá trị lượng giác và Công thức biến đổi',
    estimatedMins: 24,
    rewardXp: 70,
    rewardGold: 35,
    objectives: [
      'Chuyển đổi thành thạo giữa đơn vị độ và radian, tính độ dài cung tròn và xác định dấu các giá trị lượng giác theo góc phần tư.',
      'Vận dụng 4 hệ thức lượng giác cơ bản và quan hệ giữa các góc đặc biệt (đối, bù, phụ, hơn kém π) để tính giá trị biểu thức.',
      'Áp dụng linh hoạt công thức cộng, công thức nhân đôi, công thức biến đổi tích thành tổng và tổng thành tích để rút gọn biểu thức.',
    ],
    markdownContent: `## I. Góc lượng giác và Giá trị lượng giác
- **Đổi đơn vị đo góc:** $180^\\circ = \\pi \\text{ rad}$, suy ra $1^\\circ = \\frac{\\pi}{180} \\text{ rad}$ và $1 \\text{ rad} = \\left(\\frac{180}{\\pi}\\right)^\\circ$.
- **Độ dài cung tròn:** Trên đường tròn bán kính $R$, cung tròn có số đo $\\alpha$ (rad) có độ dài:
$$l = R \\cdot \\alpha$$
- **Đường tròn lượng giác:** Là đường tròn tâm $O(0;0)$, bán kính $R = 1$, có điểm gốc $A(1;0)$, chiều dương ngược chiều kim đồng hồ. Điểm $M(x_M; y_M)$ biểu diễn góc lượng giác $\\alpha$ thỏa mãn:
$$\\cos\\alpha = x_M, \\quad \\sin\\alpha = y_M, \\quad \\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} \\;(\\cos\\alpha \\neq 0), \\quad \\cot\\alpha = \\frac{\\cos\\alpha}{\\sin\\alpha} \\;(\\sin\\alpha \\neq 0)$$
- **Dấu theo góc phần tư:**
  - Phần tư I $(0 < \\alpha < \\frac{\\pi}{2})$: $\\sin > 0, \\cos > 0, \\tan > 0, \\cot > 0$.
  - Phần tư II $(\\frac{\\pi}{2} < \\alpha < \\pi)$: $\\sin > 0, \\cos < 0, \\tan < 0, \\cot < 0$.
  - Phần tư III $(\\pi < \\alpha < \\frac{3\\pi}{2})$: $\\sin < 0, \\cos < 0, \\tan > 0, \\cot > 0$.
  - Phần tư IV $(\\frac{3\\pi}{2} < \\alpha < 2\\pi)$: $\\sin < 0, \\cos > 0, \\tan < 0, \\cot < 0$.

## II. Hệ thức cơ bản và Các góc liên quan đặc biệt
- **4 hệ thức lượng giác cơ bản:**
$$\\sin^2\\alpha + \\cos^2\\alpha = 1, \\qquad \\tan\\alpha \\cdot \\cot\\alpha = 1 \\;\\left(\\alpha \\neq k\\frac{\\pi}{2}\\right)$$
$$1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha} \\;\\left(\\alpha \\neq \\frac{\\pi}{2} + k\\pi\\right), \\qquad 1 + \\cot^2\\alpha = \\frac{1}{\\sin^2\\alpha} \\;\\left(\\alpha \\neq k\\pi\\right)$$
- **Quy tắc ghi nhớ góc liên quan đặc biệt ("Cos đối, sin bù, phụ chéo, hơn kém $\\pi$ tan cot"):**
  - **Hai góc đối nhau** ($\\alpha$ và $-\\alpha$): $\\cos(-\\alpha) = \\cos\\alpha$, $\\sin(-\\alpha) = -\\sin\\alpha$, $\\tan(-\\alpha) = -\\tan\\alpha$.
  - **Hai góc bù nhau** ($\\alpha$ và $\\pi - \\alpha$): $\\sin(\\pi - \\alpha) = \\sin\\alpha$, $\\cos(\\pi - \\alpha) = -\\cos\\alpha$.
  - **Hai góc phụ nhau** ($\\alpha$ và $\\frac{\\pi}{2} - \\alpha$): $\\sin\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\cos\\alpha$, $\\cos\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\sin\\alpha$, $\\tan\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\cot\\alpha$.
  - **Hai góc hơn kém $\\pi$** ($\\alpha$ và $\\alpha + \\pi$): $\\tan(\\alpha + \\pi) = \\tan\\alpha$, $\\cot(\\alpha + \\pi) = \\cot\\alpha$, $\\sin(\\alpha + \\pi) = -\\sin\\alpha$, $\\cos(\\alpha + \\pi) = -\\cos\\alpha$.

## III. Công thức lượng giác biến đổi
- **Công thức cộng:**
$$\\cos(a \\pm b) = \\cos a \\cos b \\mp \\sin a \\sin b, \\qquad \\sin(a \\pm b) = \\sin a \\cos b \\pm \\cos a \\sin b$$
$$\\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a \\tan b}$$
- **Công thức nhân đôi và hạ bậc:**
$$\\sin 2a = 2\\sin a \\cos a, \\qquad \\cos 2a = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a, \\qquad \\tan 2a = \\frac{2\\tan a}{1 - \\tan^2 a}$$
$$\\cos^2 a = \\frac{1 + \\cos 2a}{2}, \\qquad \\sin^2 a = \\frac{1 - \\cos 2a}{2}$$
- **Công thức biến đổi tích thành tổng và tổng thành tích:**
$$\\cos a \\cos b = \\frac{1}{2}[\\cos(a - b) + \\cos(a + b)], \\qquad \\sin a \\sin b = \\frac{1}{2}[\\cos(a - b) - \\cos(a + b)]$$
$$\\sin a \\cos b = \\frac{1}{2}[\\sin(a - b) + \\sin(a + b)]$$
$$\\cos u + \\cos v = 2\\cos\\frac{u+v}{2}\\cos\\frac{u-v}{2}, \\qquad \\cos u - \\cos v = -2\\sin\\frac{u+v}{2}\\sin\\frac{u-v}{2}$$
$$\\sin u + \\sin v = 2\\sin\\frac{u+v}{2}\\cos\\frac{u-v}{2}, \\qquad \\sin u - \\sin v = 2\\cos\\frac{u+v}{2}\\sin\\frac{u-v}{2}$$

> **Lưu ý lỗi sai thường gặp:** Khi lấy căn bậc hai từ $\\sin^2\\alpha + \\cos^2\\alpha = 1$, học sinh thường quên xét góc phần tư nên chọn sai dấu âm/dương. Ngoài ra, trong công thức $\\cos(a + b)$ dấu ở vế phải là dấu trừ ($-$), và trong $\\cos u - \\cos v$ có dấu trừ ($-2$) ở phía trước.`,
    examples: [
      {
        id: 'ex_m11_1_1',
        title: 'Ví dụ 1: Đổi đơn vị đo góc và tính độ dài cung tròn',
        problemMd: 'Đổi góc $135^\\circ$ sang đơn vị radian và tính độ dài cung tròn chắn góc đó trên đường tròn có bán kính $R = 8\\text{ cm}$.',
        solutionMd: `1. Đổi sang radian:
$$135^\\circ = 135 \\cdot \\frac{\\pi}{180} = \\frac{3\\pi}{4} \\text{ rad}$$
2. Độ dài cung tròn chắn góc $\\alpha = \\frac{3\\pi}{4}$ trên đường tròn bán kính $R = 8\\text{ cm}$:
$$l = R \\cdot \\alpha = 8 \\cdot \\frac{3\\pi}{4} = 6\\pi \\text{ (cm)}$$`,
      },
      {
        id: 'ex_m11_1_2',
        title: 'Ví dụ 2: Tính giá trị lượng giác theo điều kiện góc phần tư',
        problemMd: 'Cho $\\sin\\alpha = \\frac{3}{5}$ và $\\frac{\\pi}{2} < \\alpha < \\pi$. Tính $\\cos\\alpha$, $\\tan\\alpha$ và $\\sin 2\\alpha$.',
        solutionMd: `1. Ta có $\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\frac{9}{25} = \\frac{16}{25}$.
2. Vì $\\frac{\\pi}{2} < \\alpha < \\pi$ (góc phần tư II) nên $\\cos\\alpha < 0$, suy ra $\\cos\\alpha = -\\frac{4}{5}$.
3. Tính $\\tan\\alpha$ và $\\sin 2\\alpha$:
$$\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{3/5}{-4/5} = -\\frac{3}{4}$$
$$\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha = 2 \\cdot \\frac{3}{5} \\cdot \\left(-\\frac{4}{5}\\right) = -\\frac{24}{25}$$`,
      },
      {
        id: 'ex_m11_1_3',
        title: 'Ví dụ 3: Rút gọn biểu thức bằng công thức tổng thành tích',
        problemMd: 'Rút gọn biểu thức $A = \\frac{\\sin 3x + \\sin x}{\\cos 3x + \\cos x}$ (giả sử biểu thức có nghĩa).',
        solutionMd: `Áp dụng công thức biến đổi tổng thành tích cho tử số và mẫu số:
- Tử số: $\\sin 3x + \\sin x = 2\\sin\\frac{3x+x}{2}\\cos\\frac{3x-x}{2} = 2\\sin 2x \\cos x$.
- Mẫu số: $\\cos 3x + \\cos x = 2\\cos\\frac{3x+x}{2}\\cos\\frac{3x-x}{2} = 2\\cos 2x \\cos x$.
Do đó:
$$A = \\frac{2\\sin 2x \\cos x}{2\\cos 2x \\cos x} = \\frac{\\sin 2x}{\\cos 2x} = \\tan 2x$$`,
      },
    ],
    exercises: [
      {
        id: 'm11_l1_q1',
        topicTag: 'doi_don_vi_goc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Đổi số đo góc 150° sang đơn vị radian, ta được kết quả là:',
        formula: '150^\\circ = \\text{? rad}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{2\\pi}{3}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{5\\pi}{6}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{3\\pi}{4}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{7\\pi}{6}' },
        ],
        hint: 'Nhân số đo độ với π/180 rồi rút gọn phân số.',
        correctOptionId: 'b',
        explanation: 'Ta có 150° = 150 · π/180 = 5π/6 rad.',
      },
      {
        id: 'm11_l1_q2',
        topicTag: 'do_dai_cung_tron',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trên đường tròn có bán kính R = 12 cm, độ dài cung tròn có số đo π/3 rad bằng:',
        formula: 'l = R \\cdot \\alpha \\quad (R = 12,\\; \\alpha = \\frac{\\pi}{3})',
        options: [
          { id: 'a', label: 'A', text: '', formula: '2\\pi\\text{ cm}' },
          { id: 'b', label: 'B', text: '', formula: '3\\pi\\text{ cm}' },
          { id: 'c', label: 'C', text: '', formula: '4\\pi\\text{ cm}' },
          { id: 'd', label: 'D', text: '', formula: '6\\pi\\text{ cm}' },
        ],
        hint: 'Áp dụng trực tiếp công thức độ dài cung tròn l = R · α.',
        correctOptionId: 'c',
        explanation: 'Độ dài cung tròn là l = R · α = 12 · (π/3) = 4π cm.',
      },
      {
        id: 'm11_l1_q3',
        topicTag: 'dau_gia_tri_luong_giac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Với góc α thỏa mãn π/2 < α < π, khẳng định nào sau đây đúng?',
        formula: '\\frac{\\pi}{2} < \\alpha < \\pi',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\sin\\alpha > 0 \\text{ và } \\cos\\alpha < 0' },
          { id: 'b', label: 'B', text: '', formula: '\\sin\\alpha > 0 \\text{ và } \\cos\\alpha > 0' },
          { id: 'c', label: 'C', text: '', formula: '\\sin\\alpha < 0 \\text{ và } \\cos\\alpha < 0' },
          { id: 'd', label: 'D', text: '', formula: '\\sin\\alpha < 0 \\text{ và } \\cos\\alpha > 0' },
        ],
        hint: 'Góc α thuộc góc phần tư thứ II có tung độ dương và hoành độ âm.',
        correctOptionId: 'a',
        explanation: 'Vì α thuộc góc phần tư thứ II nên điểm biểu diễn có x_M < 0 và y_M > 0, suy ra cos α < 0 và sin α > 0.',
      },
      {
        id: 'm11_l1_q4',
        topicTag: 'cong_thuc_nhan_doi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong các hệ thức dưới đây, hệ thức nào ĐÚNG với mọi góc lượng giác α?',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\cos 2\\alpha = 1 + 2\\sin^2\\alpha' },
          { id: 'b', label: 'B', text: '', formula: '\\cos 2\\alpha = 2\\sin^2\\alpha - 1' },
          { id: 'c', label: 'C', text: '', formula: '\\cos 2\\alpha = \\sin^2\\alpha - \\cos^2\\alpha' },
          { id: 'd', label: 'D', text: '', formula: '\\cos 2\\alpha = 1 - 2\\sin^2\\alpha' },
        ],
        hint: 'Thay cos²α = 1 − sin²α vào công thức cos 2α = cos²α − sin²α.',
        correctOptionId: 'd',
        explanation: 'Ta có cos 2α = cos²α − sin²α = (1 − sin²α) − sin²α = 1 − 2sin²α.',
      },
      {
        id: 'm11_l1_q5',
        topicTag: 'he_thuc_co_ban',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho cos α = −5/13 và π < α < 3π/2. Giá trị của sin α bằng:',
        formula: '\\cos\\alpha = -\\frac{5}{13}, \\quad \\pi < \\alpha < \\frac{3\\pi}{2}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{12}{13}' },
          { id: 'b', label: 'B', text: '', formula: '-\\frac{12}{13}' },
          { id: 'c', label: 'C', text: '', formula: '-\\frac{8}{13}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{8}{13}' },
        ],
        hint: 'Tính sin²α = 1 − cos²α và lưu ý α thuộc góc phần tư thứ III.',
        correctOptionId: 'b',
        explanation: 'Ta có sin²α = 1 − (−5/13)² = 1 − 25/169 = 144/169. Vì π < α < 3π/2 (góc phần tư III) nên sin α < 0, do đó sin α = −12/13.',
      },
      {
        id: 'm11_l1_q6',
        topicTag: 'tinh_bieu_thuc_tan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Biết tan α = 2, tính giá trị của biểu thức P:',
        formula: 'P = \\frac{3\\sin\\alpha + \\cos\\alpha}{\\sin\\alpha - \\cos\\alpha}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '5' },
          { id: 'b', label: 'B', text: '', formula: '6' },
          { id: 'c', label: 'C', text: '', formula: '7' },
          { id: 'd', label: 'D', text: '', formula: '-7' },
        ],
        hint: 'Chia cả tử và mẫu của P cho cos α (vì tan α = 2 nên cos α ≠ 0).',
        correctOptionId: 'c',
        explanation: 'Chia cả tử và mẫu cho cos α ≠ 0: P = (3 tan α + 1)/(tan α − 1) = (3·2 + 1)/(2 − 1) = 7/1 = 7.',
      },
      {
        id: 'm11_l1_q7',
        topicTag: 'cong_thuc_cong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị đúng của cos(7π/12) bằng:',
        formula: '\\cos\\left(\\frac{7\\pi}{12}\\right) = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{\\sqrt{2} - \\sqrt{6}}{4}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{\\sqrt{6} - \\sqrt{2}}{4}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{\\sqrt{6} + \\sqrt{2}}{4}' },
          { id: 'd', label: 'D', text: '', formula: '-\\frac{\\sqrt{6} + \\sqrt{2}}{4}' },
        ],
        hint: 'Tách 7π/12 = π/3 + π/4 rồi áp dụng công thức cos(a + b).',
        correctOptionId: 'a',
        explanation: 'cos(7π/12) = cos(π/3 + π/4) = cos(π/3)cos(π/4) − sin(π/3)sin(π/4) = (1/2)(√2/2) − (√3/2)(√2/2) = (√2 − √6)/4.',
      },
      {
        id: 'm11_l1_q8',
        topicTag: 'nhan_doi_tinh_cos2a',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho sin α = 1/3. Giá trị của cos 2α bằng:',
        formula: '\\sin\\alpha = \\frac{1}{3} \\implies \\cos 2\\alpha = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{2}{9}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{5}{9}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{8}{9}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{7}{9}' },
        ],
        hint: 'Sử dụng công thức cos 2α = 1 − 2sin²α.',
        correctOptionId: 'd',
        explanation: 'Áp dụng công thức nhân đôi: cos 2α = 1 − 2sin²α = 1 − 2 · (1/3)² = 1 − 2/9 = 7/9.',
      },
      {
        id: 'm11_l1_q9',
        topicTag: 'bien_doi_doi_xung',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Biết sin α + cos α = 1/2. Tính giá trị của biểu thức M = sin³α + cos³α.',
        formula: '\\sin\\alpha + \\cos\\alpha = \\frac{1}{2} \\implies M = \\sin^3\\alpha + \\cos^3\\alpha',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{5}{16}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{11}{16}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{7}{16}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{13}{16}' },
        ],
        hint: 'Bình phương hai vế của sin α + cos α = 1/2 để tìm sin α cos α, rồi dùng hằng đẳng thức a³ + b³.',
        correctOptionId: 'b',
        explanation: 'Ta có (sin α + cos α)² = 1 + 2sin α cos α = 1/4 ⇒ sin α cos α = −3/8. Khi đó M = (sin α + cos α)(sin²α − sin α cos α + cos²α) = (1/2)(1 − (−3/8)) = (1/2)(11/8) = 11/16.',
      },
      {
        id: 'm11_l1_q10',
        topicTag: 'tich_cos_nhan_doi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Giá trị đúng của biểu thức K = cos 20° · cos 40° · cos 80° bằng:',
        formula: 'K = \\cos 20^\\circ \\cdot \\cos 40^\\circ \\cdot \\cos 80^\\circ',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{4}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{1}{6}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{1}{8}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{1}{16}' },
        ],
        hint: 'Nhân cả hai vế của K với 8 sin 20° rồi áp dụng liên tiếp công thức 2 sin x cos x = sin 2x.',
        correctOptionId: 'c',
        explanation: '8 sin 20° · K = 4(2 sin 20° cos 20°) cos 40° cos 80° = 2(2 sin 40° cos 40°) cos 80° = 2 sin 80° cos 80° = sin 160° = sin(180° − 20°) = sin 20°. Chia hai vế cho 8 sin 20° ≠ 0, ta được K = 1/8.',
      },
    ],
  },

  // BÀI 2
  {
    id: 'math11_l2',
    grade: 11,
    semester: 1,
    chapterTitle: 'Chương I: Phương trình lượng giác',
    lessonNumber: 2,
    title: 'Hàm số lượng giác và Phương trình lượng giác cơ bản',
    estimatedMins: 24,
    rewardXp: 70,
    rewardGold: 35,
    objectives: [
      'Nắm vững tập xác định, tập giá trị, tính chẵn lẻ, tính tuần hoàn và đặc điểm đồ thị của 4 hàm số lượng giác cơ bản.',
      'Giải chính xác 4 phương trình lượng giác cơ bản (sin, cos, tan, cot) cùng các trường hợp đặc biệt.',
      'Tìm được số nghiệm, tổng nghiệm trên đoạn/khoảng cho trước và biện luận điều kiện có nghiệm theo tham số.',
    ],
    markdownContent: `## I. Tính chất của 4 Hàm số lượng giác cơ bản
- **$y = \\sin x$:** Tập xác định $\\mathbb{R}$; tập giá trị $[-1; 1]$; hàm số **lẻ** (đồ thị đối xứng qua gốc $O$); tuần hoàn chu kì $T = 2\\pi$.
- **$y = \\cos x$:** Tập xác định $\\mathbb{R}$; tập giá trị $[-1; 1]$; hàm số **chẵn** (đồ thị đối xứng qua trục $Oy$); tuần hoàn chu kì $T = 2\\pi$.
- **$y = \\tan x$:** Tập xác định $\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$; tập giá trị $\\mathbb{R}$; hàm số **lẻ**; tuần hoàn chu kì $T = \\pi$; đồng biến trên mỗi khoảng xác định.
- **$y = \\cot x$:** Tập xác định $\\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$; tập giá trị $\\mathbb{R}$; hàm số **lẻ**; tuần hoàn chu kì $T = \\pi$; nghịch biến trên mỗi khoảng xác định.
- **Chu kì mở rộng:** Hàm số $y = \\sin(ax + b)$ và $y = \\cos(ax + b)$ ($a \\neq 0$) có chu kì cơ sở $T = \\frac{2\\pi}{|a|}$; hàm số $y = \\tan(ax + b)$ và $y = \\cot(ax + b)$ có chu kì $T = \\frac{\\pi}{|a|}$.

## II. Phương trình lượng giác cơ bản
- **Phương trình $\\sin x = m$:**
  - Nếu $|m| > 1$: vô nghiệm.
  - Nếu $|m| \\le 1$: viết $m = \\sin\\alpha$, ta có:
$$\\sin x = \\sin\\alpha \\iff \\left[\\begin{aligned} x &= \\alpha + k2\\pi \\\\ x &= \\pi - \\alpha + k2\\pi \\end{aligned}\\right. \\quad (k \\in \\mathbb{Z})$$
- **Phương trình $\\cos x = m$:**
  - Nếu $|m| > 1$: vô nghiệm.
  - Nếu $|m| \\le 1$: viết $m = \\cos\\alpha$, ta có:
$$\\cos x = \\cos\\alpha \\iff \\left[\\begin{aligned} x &= \\alpha + k2\\pi \\\\ x &= -\\alpha + k2\\pi \\end{aligned}\\right. \\quad (k \\in \\mathbb{Z})$$
- **Phương trình $\\tan x = m$ và $\\cot x = m$:** Luôn có nghiệm với mọi $m \\in \\mathbb{R}$:
$$\\tan x = \\tan\\alpha \\iff x = \\alpha + k\\pi, \\qquad \\cot x = \\cot\\alpha \\iff x = \\alpha + k\\pi \\quad (k \\in \\mathbb{Z})$$

## III. Các trường hợp đặc biệt cần ghi nhớ
- $\\sin x = 0 \\iff x = k\\pi$; $\\quad \\sin x = 1 \\iff x = \\frac{\\pi}{2} + k2\\pi$; $\\quad \\sin x = -1 \\iff x = -\\frac{\\pi}{2} + k2\\pi$.
- $\\cos x = 0 \\iff x = \\frac{\\pi}{2} + k\\pi$; $\\quad \\cos x = 1 \\iff x = k2\\pi$; $\\quad \\cos x = -1 \\iff x = \\pi + k2\\pi$.
- Khi tìm nghiệm trên đoạn $[a; b]$, giải bất phương trình $a \\le x(k) \\le b$ để tìm tất cả các giá trị nguyên $k \\in \\mathbb{Z}$, sau đó kiểm tra trùng lặp giữa các họ nghiệm.

> **Lưu ý lỗi sai thường gặp:** Không được viết lẫn đơn vị độ và radian trong cùng một công thức nghiệm (ví dụ không viết $x = 30^\\circ + k2\\pi$, mà phải viết $30^\\circ + k360^\\circ$ hoặc $\\frac{\\pi}{6} + k2\\pi$). Đối với phương trình chứa $\\tan$ hoặc $\\cot$, luôn đặt điều kiện xác định trước khi kết luận nghiệm.`,
    examples: [
      {
        id: 'ex_m11_2_1',
        title: 'Ví dụ 1: Tìm tập xác định của hàm số lượng giác',
        problemMd: 'Tìm tập xác định của hàm số $y = \\tan\\left(2x - \\frac{\\pi}{3}\\right)$.',
        solutionMd: `Hàm số xác định khi và chỉ khi:
$$\\cos\\left(2x - \\frac{\\pi}{3}\\right) \\neq 0 \\iff 2x - \\frac{\\pi}{3} \\neq \\frac{\\pi}{2} + k\\pi \\quad (k \\in \\mathbb{Z})$$
$$\\iff 2x \\neq \\frac{5\\pi}{6} + k\\pi \\iff x \\neq \\frac{5\\pi}{12} + k\\frac{\\pi}{2} \\quad (k \\in \\mathbb{Z})$$
Vậy tập xác định là $D = \\mathbb{R} \\setminus \\left\\{\\frac{5\\pi}{12} + k\\frac{\\pi}{2} \\mid k \\in \\mathbb{Z}\\right\\}$.`,
      },
      {
        id: 'ex_m11_2_2',
        title: 'Ví dụ 2: Giải phương trình lượng giác cơ bản dạng sin',
        problemMd: 'Giải phương trình $2\\sin\\left(x - \\frac{\\pi}{6}\\right) = \\sqrt{3}$.',
        solutionMd: `Biến đổi phương trình về dạng cơ bản:
$$\\sin\\left(x - \\frac{\\pi}{6}\\right) = \\frac{\\sqrt{3}}{2} = \\sin\\frac{\\pi}{3}$$
Áp dụng công thức nghiệm của phương trình $\\sin u = \\sin\\alpha$:
- Trường hợp 1: $x - \\frac{\\pi}{6} = \\frac{\\pi}{3} + k2\\pi \\iff x = \\frac{\\pi}{2} + k2\\pi$.
- Trường hợp 2: $x - \\frac{\\pi}{6} = \\pi - \\frac{\\pi}{3} + k2\\pi = \\frac{2\\pi}{3} + k2\\pi \\iff x = \\frac{5\\pi}{6} + k2\\pi$ ($k \\in \\mathbb{Z}$).`,
      },
      {
        id: 'ex_m11_2_3',
        title: 'Ví dụ 3: Đếm số nghiệm phương trình lượng giác trên một đoạn',
        problemMd: 'Tìm số nghiệm của phương trình $\\cos 2x = -\\frac{1}{2}$ thuộc đoạn $[0; 2\\pi]$.',
        solutionMd: `1. Giải phương trình:
$$\\cos 2x = \\cos\\frac{2\\pi}{3} \\iff 2x = \\pm\\frac{2\\pi}{3} + k2\\pi \\iff x = \\pm\\frac{\\pi}{3} + k\\pi \\quad (k \\in \\mathbb{Z})$$
2. Lọc nghiệm thuộc $[0; 2\\pi]$:
- Với $x = \\frac{\\pi}{3} + k\\pi \\in [0; 2\\pi] \\iff -\\frac{1}{3} \\le k \\le \\frac{5}{3} \\Rightarrow k \\in \\{0; 1\\}$, cho hai nghiệm $\\frac{\\pi}{3}$ và $\\frac{4\\pi}{3}$.
- Với $x = -\\frac{\\pi}{3} + k\\pi \\in [0; 2\\pi] \\iff \\frac{1}{3} \\le k \\le \\frac{7}{3} \\Rightarrow k \\in \\{1; 2\\}$, cho hai nghiệm $\\frac{2\\pi}{3}$ và $\\frac{5\\pi}{3}$.
Vậy phương trình có đúng **4 nghiệm** phân biệt trên $[0; 2\\pi]$.`,
      },
    ],
    exercises: [
      {
        id: 'm11_l2_q1',
        topicTag: 'tinh_chan_le_hslg',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong bốn hàm số lượng giác cơ bản sau đây, hàm số nào là hàm số chẵn?',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y = \\sin x' },
          { id: 'b', label: 'B', text: '', formula: 'y = \\cos x' },
          { id: 'c', label: 'C', text: '', formula: 'y = \\tan x' },
          { id: 'd', label: 'D', text: '', formula: 'y = \\cot x' },
        ],
        hint: 'Kiểm tra điều kiện f(−x) = f(x) bằng quy tắc "cos đối".',
        correctOptionId: 'b',
        explanation: 'Vì cos(−x) = cos x với mọi x ∈ ℝ nên y = cos x là hàm số chẵn; ba hàm số còn lại đều là hàm số lẻ.',
      },
      {
        id: 'm11_l2_q2',
        topicTag: 'tap_gia_tri_hslg',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tập giá trị của hàm số y = 3 sin x − 2 là:',
        formula: 'y = 3\\sin x - 2',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[-5; 1]' },
          { id: 'b', label: 'B', text: '', formula: '[-3; 3]' },
          { id: 'c', label: 'C', text: '', formula: '[-1; 5]' },
          { id: 'd', label: 'D', text: '', formula: '[-5; 5]' },
        ],
        hint: 'Từ −1 ≤ sin x ≤ 1, nhân với 3 rồi trừ đi 2 ở các vế.',
        correctOptionId: 'a',
        explanation: 'Ta có −1 ≤ sin x ≤ 1 ⇔ −3 ≤ 3 sin x ≤ 3 ⇔ −5 ≤ 3 sin x − 2 ≤ 1. Vậy tập giá trị là [−5; 1].',
      },
      {
        id: 'm11_l2_q3',
        topicTag: 'pt_luong_giac_dac_biet',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tất cả các nghiệm của phương trình cos x = 0 là:',
        formula: '\\cos x = 0',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'x = k\\pi \\; (k \\in \\mathbb{Z})' },
          { id: 'b', label: 'B', text: '', formula: 'x = k2\\pi \\; (k \\in \\mathbb{Z})' },
          { id: 'c', label: 'C', text: '', formula: 'x = \\frac{\\pi}{2} + k\\pi \\; (k \\in \\mathbb{Z})' },
          { id: 'd', label: 'D', text: '', formula: 'x = \\frac{\\pi}{2} + k2\\pi \\; (k \\in \\mathbb{Z})' },
        ],
        hint: 'Trên đường tròn lượng giác, hai điểm có hoành độ bằng 0 là (0; 1) và (0; −1).',
        correctOptionId: 'c',
        explanation: 'cos x = 0 ứng với hai điểm trên trục tung cách nhau nửa vòng tròn nên x = π/2 + kπ (k ∈ ℤ).',
      },
      {
        id: 'm11_l2_q4',
        topicTag: 'dieu_kien_co_nghiem_sin',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Phương trình sin x = m (với m là tham số thực) có nghiệm khi và chỉ khi:',
        formula: '\\sin x = m',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'm \\in \\mathbb{R}' },
          { id: 'b', label: 'B', text: '', formula: '-1 < m < 1' },
          { id: 'c', label: 'C', text: '', formula: 'm \\ge 0' },
          { id: 'd', label: 'D', text: '', formula: '-1 \\le m \\le 1' },
        ],
        hint: 'Đối chiếu với tập giá trị của hàm số y = sin x.',
        correctOptionId: 'd',
        explanation: 'Vì tập giá trị của sin x là [−1; 1] nên phương trình sin x = m có nghiệm khi và chỉ khi |m| ≤ 1, tức −1 ≤ m ≤ 1.',
      },
      {
        id: 'm11_l2_q5',
        topicTag: 'tap_xac_dinh_cot',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tập xác định của hàm số y = cot(x + π/4) là:',
        formula: 'y = \\cot\\left(x + \\frac{\\pi}{4}\\right)',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{4} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}' },
          { id: 'b', label: 'B', text: '', formula: '\\mathbb{R} \\setminus \\left\\{-\\frac{\\pi}{4} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}' },
          { id: 'c', label: 'C', text: '', formula: '\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{4} + k2\\pi \\mid k \\in \\mathbb{Z}\\right\\}' },
          { id: 'd', label: 'D', text: '', formula: '\\mathbb{R} \\setminus \\left\\{\\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}' },
        ],
        hint: 'cot u xác định khi sin u ≠ 0 ⇔ u ≠ kπ.',
        correctOptionId: 'b',
        explanation: 'Điều kiện xác định: x + π/4 ≠ kπ ⇔ x ≠ −π/4 + kπ (k ∈ ℤ).',
      },
      {
        id: 'm11_l2_q6',
        topicTag: 'chu_ki_tuan_hoan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Chu kì tuần hoàn cơ sở (số dương nhỏ nhất) của hàm số y = sin(3x − π/5) là:',
        formula: 'y = \\sin\\left(3x - \\frac{\\pi}{5}\\right)',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'T = \\frac{2\\pi}{3}' },
          { id: 'b', label: 'B', text: '', formula: 'T = \\frac{\\pi}{3}' },
          { id: 'c', label: 'C', text: '', formula: 'T = 2\\pi' },
          { id: 'd', label: 'D', text: '', formula: 'T = 6\\pi' },
        ],
        hint: 'Hàm số y = sin(ax + b) có chu kì T = 2π/|a|.',
        correctOptionId: 'a',
        explanation: 'Áp dụng công thức chu kì cho hàm số y = sin(ax + b) với a = 3: T = 2π/|3| = 2π/3.',
      },
      {
        id: 'm11_l2_q7',
        topicTag: 'giai_pt_tan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tất cả các nghiệm của phương trình tan(2x − π/4) = √3 là:',
        formula: '\\tan\\left(2x - \\frac{\\pi}{4}\\right) = \\sqrt{3}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'x = \\frac{7\\pi}{12} + k\\pi \\; (k \\in \\mathbb{Z})' },
          { id: 'b', label: 'B', text: '', formula: 'x = \\frac{\\pi}{24} + k\\frac{\\pi}{2} \\; (k \\in \\mathbb{Z})' },
          { id: 'c', label: 'C', text: '', formula: 'x = \\frac{7\\pi}{24} + k\\frac{\\pi}{2} \\; (k \\in \\mathbb{Z})' },
          { id: 'd', label: 'D', text: '', formula: 'x = \\frac{7\\pi}{24} + k\\pi \\; (k \\in \\mathbb{Z})' },
        ],
        hint: 'Viết √3 = tan(π/3), sau đó giải 2x − π/4 = π/3 + kπ.',
        correctOptionId: 'c',
        explanation: 'Ta có 2x − π/4 = π/3 + kπ ⇔ 2x = 7π/12 + kπ ⇔ x = 7π/24 + kπ/2 (k ∈ ℤ).',
      },
      {
        id: 'm11_l2_q8',
        topicTag: 'dem_nghiem_tren_doan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Số nghiệm của phương trình sin 2x = 1/2 thuộc đoạn [0; π] là:',
        formula: '\\sin 2x = \\frac{1}{2}, \\quad x \\in [0; \\pi]',
        options: [
          { id: 'a', label: 'A', text: '1 nghiệm' },
          { id: 'b', label: 'B', text: '2 nghiệm' },
          { id: 'c', label: 'C', text: '3 nghiệm' },
          { id: 'd', label: 'D', text: '4 nghiệm' },
        ],
        hint: 'Giải ra hai họ nghiệm x = π/12 + kπ và x = 5π/12 + kπ rồi chọn k ∈ ℤ để x ∈ [0; π].',
        correctOptionId: 'b',
        explanation: 'sin 2x = sin(π/6) ⇔ 2x = π/6 + k2π hoặc 2x = 5π/6 + k2π ⇔ x = π/12 + kπ hoặc x = 5π/12 + kπ. Trên [0; π], chỉ có k = 0 thỏa mãn ở cả hai họ, cho 2 nghiệm là π/12 và 5π/12.',
      },
      {
        id: 'm11_l2_q9',
        topicTag: 'tham_so_pt_luong_giac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm tất cả các giá trị thực của tham số m để phương trình cos²x − 3 cos x + m = 0 có nghiệm.',
        formula: '\\cos^2 x - 3\\cos x + m = 0',
        options: [
          { id: 'a', label: 'A', text: '', formula: '-2 \\le m \\le 4' },
          { id: 'b', label: 'B', text: '', formula: 'm \\le \\frac{9}{4}' },
          { id: 'c', label: 'C', text: '', formula: '-4 \\le m \\le \\frac{9}{4}' },
          { id: 'd', label: 'D', text: '', formula: '-4 \\le m \\le 2' },
        ],
        hint: 'Đặt t = cos x ∈ [−1; 1], cô lập m = −t² + 3t rồi tìm giá trị lớn nhất và nhỏ nhất trên [−1; 1].',
        correctOptionId: 'd',
        explanation: 'Đặt t = cos x ∈ [−1; 1]. Phương trình tương đương m = f(t) = −t² + 3t. Vì hoành độ đỉnh t = 3/2 > 1 và hệ số a = −1 < 0 nên f(t) đồng biến trên [−1; 1]. Suy ra min f = f(−1) = −4 và max f = f(1) = 2. Vậy phương trình có nghiệm khi −4 ≤ m ≤ 2.',
      },
      {
        id: 'm11_l2_q10',
        topicTag: 'tong_nghiem_ptlg',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tổng tất cả các nghiệm của phương trình sin 3x = cos x thuộc đoạn [0; π] bằng:',
        formula: '\\sin 3x = \\cos x, \\quad x \\in [0; \\pi]',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\pi' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{3\\pi}{2}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{5\\pi}{4}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{7\\pi}{8}' },
        ],
        hint: 'Đưa về cùng hàm sin bằng cách viết cos x = sin(π/2 − x).',
        correctOptionId: 'a',
        explanation: 'sin 3x = sin(π/2 − x) ⇔ 3x = π/2 − x + k2π (⇒ x = π/8 + kπ/2) hoặc 3x = π − (π/2 − x) + k2π (⇒ x = π/4 + kπ). Trên [0; π], các nghiệm lần lượt là π/8, 5π/8 và π/4. Tổng các nghiệm: π/8 + 5π/8 + 2π/8 = 8π/8 = π.',
      },
    ],
  },

  // BÀI 3
  {
    id: 'math11_l3',
    grade: 11,
    semester: 1,
    chapterTitle: 'Chương II: Dãy số, CSC và CSN',
    lessonNumber: 3,
    title: 'Dãy số, Cấp số cộng và Cấp số nhân',
    estimatedMins: 24,
    rewardXp: 70,
    rewardGold: 35,
    objectives: [
      'Nhận diện các cách cho dãy số, xét được tính tăng, giảm và tính bị chặn của một dãy số.',
      'Vận dụng thành thạo công thức số hạng tổng quát, tính chất ba số hạng liên tiếp và tổng n số hạng đầu của cấp số cộng.',
      'Vận dụng công thức cấp số nhân vào bài toán tìm số hạng, tính tổng và các mô hình thực tiễn (lãi kép, tăng trưởng).',
    ],
    markdownContent: `## I. Dãy số: Tính đơn điệu và Tính bị chặn
- **Dãy số** $(u_n)$ là hàm số xác định trên tập $\\mathbb{N}^*$ (dãy vô hạn) hoặc $\\{1, 2, \\dots, m\\}$ (dãy hữu hạn). Dãy số thường được cho bằng công thức số hạng tổng quát, công thức truy hồi, liệt kê hoặc mô tả.
- **Tính tăng, giảm:**
  - Dãy số $(u_n)$ là **dãy số tăng** nếu $u_{n+1} > u_n$ với mọi $n \\in \\mathbb{N}^*$ (tương đương $u_{n+1} - u_n > 0$).
  - Dãy số $(u_n)$ là **dãy số giảm** nếu $u_{n+1} < u_n$ với mọi $n \\in \\mathbb{N}^*$.
- **Tính bị chặn:** Dãy số $(u_n)$ bị chặn trên nếu tồn tại $M$ sao cho $u_n \\le M \\;(\\forall n)$; bị chặn dưới nếu tồn tại $m$ sao cho $u_n \\ge m \\;(\\forall n)$; và **bị chặn** nếu vừa bị chặn trên vừa bị chặn dưới.

## II. Cấp số cộng (CSC)
- **Định nghĩa:** $(u_n)$ là cấp số cộng nếu $u_{n+1} = u_n + d$ với mọi $n \\ge 1$, trong đó $d$ là **công sai** (hằng số).
- **Số hạng tổng quát:**
$$u_n = u_1 + (n - 1)d \\quad (n \\ge 1)$$
- **Tính chất đặc trưng:** Với mọi $k \\ge 2$,
$$u_k = \\frac{u_{k-1} + u_{k+1}}{2} \\iff u_{k-1} + u_{k+1} = 2u_k$$
- **Tổng $n$ số hạng đầu tiên:**
$$S_n = u_1 + u_2 + \\dots + u_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n - 1)d]}{2}$$

## III. Cấp số nhân (CSN)
- **Định nghĩa:** $(u_n)$ là cấp số nhân nếu $u_{n+1} = u_n \\cdot q$ với mọi $n \\ge 1$, trong đó $q$ là **công bội** (hằng số).
- **Số hạng tổng quát:**
$$u_n = u_1 \\cdot q^{n-1} \\quad (n \\ge 1)$$
- **Tính chất đặc trưng:** Với mọi $k \\ge 2$,
$$u_k^2 = u_{k-1} \\cdot u_{k+1}$$
- **Tổng $n$ số hạng đầu tiên:**
$$S_n = \\begin{cases} n \\cdot u_1 & \\text{khi } q = 1 \\\\ \\dfrac{u_1(1 - q^n)}{1 - q} & \\text{khi } q \\neq 1 \\end{cases}$$

> **Lưu ý lỗi sai thường gặp:** Khi tính số hạng tổng quát, nhiều học sinh nhầm hệ số $(n - 1)$ thành $n$ (viết sai thành $u_n = u_1 + nd$ hoặc $u_n = u_1 q^n$). Khi tính $S_n$ của cấp số nhân, cần kiểm tra điều kiện $q \\neq 1$ trước khi dùng phân thức.`,
    examples: [
      {
        id: 'ex_m11_3_1',
        title: 'Ví dụ 1: Xét tính đơn điệu và bị chặn của dãy số',
        problemMd: 'Xét tính tăng, giảm và tính bị chặn của dãy số $(u_n)$ với $u_n = \\frac{n}{n + 1}$ ($n \\in \\mathbb{N}^*$).',
        solutionMd: `1. Xét hiệu $u_{n+1} - u_n$:
$$u_{n+1} - u_n = \\frac{n+1}{n+2} - \\frac{n}{n+1} = \\frac{(n+1)^2 - n(n+2)}{(n+1)(n+2)} = \\frac{1}{(n+1)(n+2)} > 0 \\quad (\\forall n \\in \\mathbb{N}^*)$$
Vậy $(u_n)$ là **dãy số tăng**.
2. Xét tính bị chặn: Ta có $u_n = 1 - \\frac{1}{n+1}$, suy ra $0 < u_n < 1$ với mọi $n \\in \\mathbb{N}^*$.
Vậy $(u_n)$ là **dãy số bị chặn**.`,
      },
      {
        id: 'ex_m11_3_2',
        title: 'Ví dụ 2: Tìm các yếu tố cơ bản và tổng của cấp số cộng',
        problemMd: 'Cho cấp số cộng $(u_n)$ có $u_3 = 7$ và $u_7 = 19$. Tìm $u_1, d$ và tính tổng $15$ số hạng đầu tiên $S_{15}$.',
        solutionMd: `1. Biểu diễn theo $u_1$ và $d$:
$$\\begin{cases} u_1 + 2d = 7 \\\\ u_1 + 6d = 19 \\end{cases} \\implies 4d = 12 \\implies d = 3, \\quad u_1 = 7 - 2(3) = 1$$
2. Tính $S_{15}$:
$$S_{15} = \\frac{15[2u_1 + 14d]}{2} = \\frac{15[2 \\cdot 1 + 14 \\cdot 3]}{2} = \\frac{15 \\cdot 44}{2} = 330$$`,
      },
      {
        id: 'ex_m11_3_3',
        title: 'Ví dụ 3: Tìm các yếu tố cơ bản và tổng của cấp số nhân',
        problemMd: 'Cho cấp số nhân $(v_n)$ có $v_2 = 6$ và $v_5 = 48$. Tìm $v_1, q$ và tính tổng $6$ số hạng đầu tiên $S_6$.',
        solutionMd: `1. Lập tỉ số giữa $v_5$ và $v_2$:
$$\\frac{v_5}{v_2} = \\frac{v_1 q^4}{v_1 q} = q^3 = \\frac{48}{6} = 8 \\implies q = 2$$
Suy ra $v_1 = \\frac{v_2}{q} = \\frac{6}{2} = 3$.
2. Tính $S_6$:
$$S_6 = \\frac{v_1(1 - q^6)}{1 - q} = \\frac{3(1 - 2^6)}{1 - 2} = 3(64 - 1) = 189$$`,
      },
    ],
    exercises: [
      {
        id: 'm11_l3_q1',
        topicTag: 'so_hang_day_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho dãy số (u_n) có số hạng tổng quát u_n = 2n² − 1. Giá trị của u_4 bằng:',
        formula: 'u_n = 2n^2 - 1 \\implies u_4 = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '15' },
          { id: 'b', label: 'B', text: '', formula: '29' },
          { id: 'c', label: 'C', text: '', formula: '31' },
          { id: 'd', label: 'D', text: '', formula: '33' },
        ],
        hint: 'Thay n = 4 trực tiếp vào công thức u_n.',
        correctOptionId: 'c',
        explanation: 'Thay n = 4: u_4 = 2 · 4² − 1 = 2 · 16 − 1 = 31.',
      },
      {
        id: 'm11_l3_q2',
        topicTag: 'so_hang_tong_quat_csc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho cấp số cộng (u_n) có u_1 = −3 và công sai d = 4. Số hạng u_6 bằng:',
        formula: 'u_1 = -3,\\; d = 4 \\implies u_6 = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '17' },
          { id: 'b', label: 'B', text: '', formula: '21' },
          { id: 'c', label: 'C', text: '', formula: '13' },
          { id: 'd', label: 'D', text: '', formula: '20' },
        ],
        hint: 'Áp dụng công thức u_n = u_1 + (n − 1)d với n = 6.',
        correctOptionId: 'a',
        explanation: 'u_6 = u_1 + 5d = −3 + 5 · 4 = 17.',
      },
      {
        id: 'm11_l3_q3',
        topicTag: 'so_hang_tong_quat_csn',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho cấp số nhân (u_n) có u_1 = 2 và công bội q = −3. Số hạng u_4 bằng:',
        formula: 'u_1 = 2,\\; q = -3 \\implies u_4 = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '54' },
          { id: 'b', label: 'B', text: '', formula: '-54' },
          { id: 'c', label: 'C', text: '', formula: '-18' },
          { id: 'd', label: 'D', text: '', formula: '162' },
        ],
        hint: 'Áp dụng công thức u_4 = u_1 · q³.',
        correctOptionId: 'b',
        explanation: 'u_4 = u_1 · q³ = 2 · (−3)³ = 2 · (−27) = −54.',
      },
      {
        id: 'm11_l3_q4',
        topicTag: 'tinh_chat_ba_so_csc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Ba số 4; x; 16 theo thứ tự đó lập thành một cấp số cộng. Giá trị của x là:',
        formula: '4; \\; x; \\; 16 \\text{ lập thành CSC}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '8' },
          { id: 'b', label: 'B', text: '', formula: '12' },
          { id: 'c', label: 'C', text: '', formula: '6' },
          { id: 'd', label: 'D', text: '', formula: '10' },
        ],
        hint: 'Trong cấp số cộng, số ở giữa là trung bình cộng của hai số liền kề.',
        correctOptionId: 'd',
        explanation: 'Theo tính chất cấp số cộng: x = (4 + 16)/2 = 10.',
      },
      {
        id: 'm11_l3_q5',
        topicTag: 'tong_csc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tổng 20 số hạng đầu tiên của cấp số cộng có u_1 = 5 và công sai d = −2 bằng:',
        formula: 'u_1 = 5,\\; d = -2 \\implies S_{20} = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '-300' },
          { id: 'b', label: 'B', text: '', formula: '-280' },
          { id: 'c', label: 'C', text: '', formula: '-260' },
          { id: 'd', label: 'D', text: '', formula: '280' },
        ],
        hint: 'Dùng công thức S_n = n[2u_1 + (n − 1)d]/2 với n = 20.',
        correctOptionId: 'b',
        explanation: 'S_20 = 20 · [2(5) + 19(−2)] / 2 = 10 · (10 − 38) = 10 · (−28) = −280.',
      },
      {
        id: 'm11_l3_q6',
        topicTag: 'tong_csn',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tổng 6 số hạng đầu tiên của cấp số nhân có u_1 = 2 và công bội q = 3 bằng:',
        formula: 'u_1 = 2,\\; q = 3 \\implies S_6 = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '486' },
          { id: 'b', label: 'B', text: '', formula: '726' },
          { id: 'c', label: 'C', text: '', formula: '728' },
          { id: 'd', label: 'D', text: '', formula: '1456' },
        ],
        hint: 'Áp dụng công thức S_6 = u_1(1 − q⁶)/(1 − q) = u_1(q⁶ − 1)/(q − 1).',
        correctOptionId: 'c',
        explanation: 'S_6 = 2 · (3⁶ − 1)/(3 − 1) = 3⁶ − 1 = 729 − 1 = 728.',
      },
      {
        id: 'm11_l3_q7',
        topicTag: 'day_so_tang_bi_chan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho dãy số (u_n) với u_n = (2n − 1)/(n + 1). Khẳng định nào sau đây đúng?',
        formula: 'u_n = \\frac{2n - 1}{n + 1} \\quad (n \\in \\mathbb{N}^*)',
        options: [
          { id: 'a', label: 'A', text: 'Dãy số tăng và bị chặn' },
          { id: 'b', label: 'B', text: 'Dãy số giảm và bị chặn' },
          { id: 'c', label: 'C', text: 'Dãy số tăng và không bị chặn trên' },
          { id: 'd', label: 'D', text: 'Dãy số không tăng, không giảm' },
        ],
        hint: 'Viết lại u_n = 2 − 3/(n + 1) để đánh giá chiều biến thiên và chặn trên, chặn dưới.',
        correctOptionId: 'a',
        explanation: 'Ta có u_n = 2 − 3/(n + 1). Khi n tăng thì 3/(n + 1) giảm nên u_n tăng. Đồng thời 1/2 = u_1 ≤ u_n < 2 với mọi n ≥ 1 nên dãy bị chặn.',
      },
      {
        id: 'm11_l3_q8',
        topicTag: 'he_pt_csc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho cấp số cộng (u_n) thỏa mãn u_2 + u_8 = 26 và u_4 = 10. Công sai d của cấp số cộng này là:',
        formula: 'u_2 + u_8 = 26, \\quad u_4 = 10',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'd = 2' },
          { id: 'b', label: 'B', text: '', formula: 'd = 4' },
          { id: 'c', label: 'C', text: '', formula: 'd = -3' },
          { id: 'd', label: 'D', text: '', formula: 'd = 3' },
        ],
        hint: 'Sử dụng tính chất u_2 + u_8 = 2u_5 để tìm ngay u_5, từ đó suy ra d = u_5 − u_4.',
        correctOptionId: 'd',
        explanation: 'Trong cấp số cộng: u_2 + u_8 = (u_1 + d) + (u_1 + 7d) = 2(u_1 + 4d) = 2u_5 = 26 ⇒ u_5 = 13. Do đó d = u_5 − u_4 = 13 − 10 = 3.',
      },
      {
        id: 'm11_l3_q9',
        topicTag: 'ket_hop_csc_csn',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Ba số dương lập thành một cấp số cộng có tổng bằng 15. Nếu cộng thêm lần lượt 1; 4; 19 vào ba số đó thì thu được ba số lập thành một cấp số nhân. Số nhỏ nhất trong ba số ban đầu là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '2' },
          { id: 'b', label: 'B', text: '', formula: '3' },
          { id: 'c', label: 'C', text: '', formula: '1' },
          { id: 'd', label: 'D', text: '', formula: '4' },
        ],
        hint: 'Gọi ba số là 5 − d, 5, 5 + d rồi dùng tính chất cấp số nhân (5 + 4)² = (5 − d + 1)(5 + d + 19).',
        correctOptionId: 'a',
        explanation: 'Tổng ba số bằng 15 nên số giữa là 5; gọi ba số là 5 − d, 5, 5 + d (với |d| < 5 do cả ba số đều dương). Ba số mới là 6 − d, 9, 24 + d lập thành CSN nên 9² = (6 − d)(24 + d) ⇔ d² + 18d − 63 = 0 ⇔ d = 3 (nhận) hoặc d = −21 (loại). Ba số ban đầu là 2, 5, 8 nên số nhỏ nhất là 2.',
      },
      {
        id: 'm11_l3_q10',
        topicTag: 'ung_dung_lai_kep_csn',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Một người gửi tiết kiệm 100 triệu đồng theo hình thức lãi kép với lãi suất 6%/năm (không rút gốc và lãi). Sau đúng 5 năm, tổng số tiền nhận được (làm tròn đến hàng phần trăm của triệu đồng) là:',
        formula: 'T_5 = 100 \\cdot (1 + 0{,}06)^5',
        options: [
          { id: 'a', label: 'A', text: '130,00 triệu đồng' },
          { id: 'b', label: 'B', text: '131,59 triệu đồng' },
          { id: 'c', label: 'C', text: '133,82 triệu đồng' },
          { id: 'd', label: 'D', text: '136,05 triệu đồng' },
        ],
        hint: 'Số tiền sau mỗi năm lập thành cấp số nhân công bội q = 1,06.',
        correctOptionId: 'c',
        explanation: 'Theo công thức lãi kép: T_5 = 100 · (1,06)⁵ ≈ 100 · 1,3382256 ≈ 133,82 triệu đồng.',
      },
    ],
  },

  // BÀI 4
  {
    id: 'math11_l4',
    grade: 11,
    semester: 1,
    chapterTitle: 'Chương III: Giới hạn và Liên tục',
    lessonNumber: 4,
    title: 'Giới hạn Dãy số, Giới hạn Hàm số và Hàm số Liên tục',
    estimatedMins: 26,
    rewardXp: 75,
    rewardGold: 40,
    objectives: [
      'Tính được giới hạn hữu hạn, giới hạn vô cực của dãy số và tổng của cấp số nhân lùi vô hạn.',
      'Tính được giới hạn hàm số tại một điểm, tại vô cực và giới hạn một bên bằng các kỹ thuật khử dạng vô định.',
      'Xét được tính liên tục của hàm số tại điểm, trên khoảng/đoạn và vận dụng chứng minh sự tồn tại nghiệm của phương trình.',
    ],
    markdownContent: `## I. Giới hạn của Dãy số và Cấp số nhân lùi vô hạn
- **Các giới hạn đặc biệt:** Với $k \\in \\mathbb{N}^*$ và $c$ là hằng số:
$$\\lim \\frac{1}{n^k} = 0, \\qquad \\lim c = c, \\qquad \\lim q^n = 0 \\;(|q| < 1), \\qquad \\lim n^k = +\\infty, \\qquad \\lim q^n = +\\infty \\;(q > 1)$$
- **Định lý về giới hạn hữu hạn:** Nếu $\\lim u_n = a$ và $\\lim v_n = b$ thì:
$$\\lim(u_n \\pm v_n) = a \\pm b, \\qquad \\lim(u_n \\cdot v_n) = a \\cdot b, \\qquad \\lim\\frac{u_n}{v_n} = \\frac{a}{b} \\;(b \\neq 0)$$
- **Tổng cấp số nhân lùi vô hạn** ($|q| < 1$):
$$S = u_1 + u_1 q + u_1 q^2 + \\dots = \\frac{u_1}{1 - q}$$

## II. Giới hạn của Hàm số
- **Giới hạn tại một điểm và giới hạn một bên:**
  - $\\lim_{x \\to x_0} f(x) = L$ tồn tại khi và chỉ khi $\\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = L$.
  - Khi gặp dạng vô định $\\frac{0}{0}$: phân tích đa thức thành nhân tử chứa $(x - x_0)$ để rút gọn, hoặc nhân lượng liên hợp nếu có căn thức.
- **Giới hạn tại vô cực:** Với $x \\to +\\infty$ hoặc $x \\to -\\infty$, chia cả tử và mẫu cho lũy thừa bậc cao nhất của $x$.
  - Chú ý quy tắc đưa ra khỏi căn bậc hai:
$$\\sqrt{x^2} = |x| = \\begin{cases} x & \\text{khi } x \\to +\\infty \\\\ -x & \\text{khi } x \\to -\\infty \\end{cases}$$

## III. Hàm số Liên tục
- **Liên tục tại một điểm:** Hàm số $y = f(x)$ xác định trên khoảng $K$ chứa $x_0$ được gọi là **liên tục tại $x_0$** nếu:
$$\\lim_{x \\to x_0} f(x) = f(x_0)$$
- **Liên tục trên khoảng/đoạn:** Các hàm đa thức liên tục trên $\\mathbb{R}$; hàm phân thức hữu tỉ và các hàm lượng giác liên tục trên từng khoảng của tập xác định.
- **Định lý giá trị trung gian (tồn tại nghiệm):** Nếu hàm số $y = f(x)$ liên tục trên đoạn $[a; b]$ và $f(a) \\cdot f(b) < 0$ thì tồn tại ít nhất một điểm $c \\in (a; b)$ sao cho $f(c) = 0$.

> **Lưu ý lỗi sai thường gặp:** Khi tính giới hạn lúc $x \\to -\\infty$, học sinh rất hay quên dấu trừ khi đưa $x^2$ ra khỏi căn bậc hai ($\\sqrt{x^2} = -x$ với $x < 0$). Khi xét liên tục của hàm cho bởi hai công thức tại điểm phân nhánh $x_0$, cần so sánh đồng thời giới hạn trái, giới hạn phải và giá trị $f(x_0)$.`,
    examples: [
      {
        id: 'ex_m11_4_1',
        title: 'Ví dụ 1: Tính giới hạn dãy số phân thức và tổng cấp số nhân lùi vô hạn',
        problemMd: 'Tính $L = \\lim \\frac{3n^2 - 2n + 1}{2n^2 + 5}$ và tính tổng $S = 4 + 2 + 1 + \\frac{1}{2} + \\dots$',
        solutionMd: `1. Chia cả tử và mẫu cho $n^2$:
$$L = \\lim \\frac{3 - \\frac{2}{n} + \\frac{1}{n^2}}{2 + \\frac{5}{n^2}} = \\frac{3 - 0 + 0}{2 + 0} = \\frac{3}{2}$$
2. Tổng $S$ là tổng của cấp số nhân lùi vô hạn có $u_1 = 4$ và công bội $q = \\frac{1}{2}$ ($|q| < 1$):
$$S = \\frac{u_1}{1 - q} = \\frac{4}{1 - \\frac{1}{2}} = 8$$`,
      },
      {
        id: 'ex_m11_4_2',
        title: 'Ví dụ 2: Khử dạng vô định 0/0 bằng phân tích nhân tử và liên hợp',
        problemMd: 'Tính $A = \\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x - 2}$ và $B = \\lim_{x \\to 1} \\frac{\\sqrt{x + 3} - 2}{x - 1}$.',
        solutionMd: `1. Phân tích nhân tử:
$$A = \\lim_{x \\to 2} \\frac{(x - 2)(x - 3)}{x - 2} = \\lim_{x \\to 2}(x - 3) = 2 - 3 = -1$$
2. Nhân lượng liên hợp $\\sqrt{x + 3} + 2$:
$$B = \\lim_{x \\to 1} \\frac{(x + 3) - 4}{(x - 1)(\\sqrt{x + 3} + 2)} = \\lim_{x \\to 1} \\frac{1}{\\sqrt{x + 3} + 2} = \\frac{1}{\\sqrt{4} + 2} = \\frac{1}{4}$$`,
      },
      {
        id: 'ex_m11_4_3',
        title: 'Ví dụ 3: Tìm tham số để hàm số liên tục tại một điểm',
        problemMd: 'Tìm giá trị của tham số $m$ để hàm số $f(x) = \\begin{cases} \\dfrac{x^2 - 9}{x - 3} & \\text{khi } x \\neq 3 \\\\ 2m - 1 & \\text{khi } x = 3 \\end{cases}$ liên tục tại $x_0 = 3$.',
        solutionMd: `1. Tính giới hạn của hàm số khi $x \\to 3$:
$$\\lim_{x \\to 3} f(x) = \\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{x - 3} = \\lim_{x \\to 3}(x + 3) = 6$$
2. Ta có $f(3) = 2m - 1$. Để hàm số liên tục tại $x_0 = 3$:
$$\\lim_{x \\to 3} f(x) = f(3) \\iff 2m - 1 = 6 \\iff m = \\frac{7}{2}$$`,
      },
    ],
    exercises: [
      {
        id: 'm11_l4_q1',
        topicTag: 'gioi_han_day_phan_thuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Giá trị của giới hạn dãy số sau bằng:',
        formula: '\\lim \\frac{4n - 1}{2n + 3}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '-\\frac{1}{3}' },
          { id: 'b', label: 'B', text: '', formula: '2' },
          { id: 'c', label: 'C', text: '', formula: '4' },
          { id: 'd', label: 'D', text: '', formula: '0' },
        ],
        hint: 'Chia cả tử và mẫu cho n rồi dùng lim(1/n) = 0.',
        correctOptionId: 'b',
        explanation: 'lim (4 − 1/n)/(2 + 3/n) = 4/2 = 2.',
      },
      {
        id: 'm11_l4_q2',
        topicTag: 'tong_csn_lui_vo_han',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tổng của cấp số nhân lùi vô hạn có u_1 = 6 và công bội q = 1/3 bằng:',
        formula: 'S = \\frac{u_1}{1 - q} \\quad \\left(u_1 = 6,\\; q = \\frac{1}{3}\\right)',
        options: [
          { id: 'a', label: 'A', text: '', formula: '8' },
          { id: 'b', label: 'B', text: '', formula: '12' },
          { id: 'c', label: 'C', text: '', formula: '9' },
          { id: 'd', label: 'D', text: '', formula: '18' },
        ],
        hint: 'Áp dụng công thức S = u_1/(1 − q) vì |q| = 1/3 < 1.',
        correctOptionId: 'c',
        explanation: 'S = 6 / (1 − 1/3) = 6 / (2/3) = 9.',
      },
      {
        id: 'm11_l4_q3',
        topicTag: 'gioi_han_ham_da_thuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Giá trị của giới hạn lim_{x→2} (3x² − 2x + 1) bằng:',
        formula: '\\lim_{x \\to 2} (3x^2 - 2x + 1)',
        options: [
          { id: 'a', label: 'A', text: '', formula: '9' },
          { id: 'b', label: 'B', text: '', formula: '11' },
          { id: 'c', label: 'C', text: '', formula: '7' },
          { id: 'd', label: 'D', text: '', formula: '17' },
        ],
        hint: 'Hàm đa thức liên tục trên ℝ nên thay trực tiếp x = 2.',
        correctOptionId: 'a',
        explanation: 'lim_{x→2} (3x² − 2x + 1) = 3(2²) − 2(2) + 1 = 12 − 4 + 1 = 9.',
      },
      {
        id: 'm11_l4_q4',
        topicTag: 'dinh_nghia_lien_tuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Hàm số y = f(x) xác định trên khoảng (a; b) chứa x_0 được gọi là liên tục tại x_0 khi và chỉ khi:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\lim_{x \\to x_0} f(x) = 0' },
          { id: 'b', label: 'B', text: '', formula: '\\lim_{x \\to x_0^+} f(x) = f(x_0)' },
          { id: 'c', label: 'C', text: '', formula: 'f(x_0) \\text{ xác định}' },
          { id: 'd', label: 'D', text: '', formula: '\\lim_{x \\to x_0} f(x) = f(x_0)' },
        ],
        hint: 'Nhớ đúng định nghĩa hàm số liên tục tại một điểm.',
        correctOptionId: 'd',
        explanation: 'Theo định nghĩa, hàm số y = f(x) liên tục tại x_0 khi và chỉ khi lim_{x→x_0} f(x) = f(x_0).',
      },
      {
        id: 'm11_l4_q5',
        topicTag: 'gioi_han_day_bac_hai',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị của giới hạn dãy số I bằng:',
        formula: 'I = \\lim \\frac{2n^2 + 3n - 1}{5n^2 - n + 4}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{2}{5}' },
          { id: 'b', label: 'B', text: '', formula: '-\\frac{1}{4}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{5}{2}' },
          { id: 'd', label: 'D', text: '', formula: '0' },
        ],
        hint: 'Chia cả tử và mẫu cho bậc cao nhất là n².',
        correctOptionId: 'a',
        explanation: 'I = lim (2 + 3/n − 1/n²)/(5 − 1/n + 4/n²) = 2/5.',
      },
      {
        id: 'm11_l4_q6',
        topicTag: 'khu_dang_vo_dinh_0_0',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tính giới hạn L sau đây:',
        formula: 'L = \\lim_{x \\to 3} \\frac{x^2 - 4x + 3}{x - 3}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '0' },
          { id: 'b', label: 'B', text: '', formula: '3' },
          { id: 'c', label: 'C', text: '', formula: '2' },
          { id: 'd', label: 'D', text: '', formula: '-2' },
        ],
        hint: 'Phân tích tử thức x² − 4x + 3 = (x − 1)(x − 3) rồi rút gọn.',
        correctOptionId: 'c',
        explanation: 'L = lim_{x→3} [(x − 1)(x − 3)/(x − 3)] = lim_{x→3} (x − 1) = 3 − 1 = 2.',
      },
      {
        id: 'm11_l4_q7',
        topicTag: 'gioi_han_mot_ben',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giới hạn một bên sau đây có kết quả là:',
        formula: '\\lim_{x \\to 2^+} \\frac{3x - 1}{x - 2}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '-\\infty' },
          { id: 'b', label: 'B', text: '', formula: '+\\infty' },
          { id: 'c', label: 'C', text: '', formula: '3' },
          { id: 'd', label: 'D', text: '', formula: '5' },
        ],
        hint: 'Xét dấu của tử số và mẫu số khi x tiến tới 2 từ phía phải (x > 2).',
        correctOptionId: 'b',
        explanation: 'Khi x → 2⁺ thì lim(3x − 1) = 5 > 0, còn x − 2 → 0 và x − 2 > 0. Do đó giới hạn bằng +∞.',
      },
      {
        id: 'm11_l4_q8',
        topicTag: 'gioi_han_am_vo_cuc_can',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tính giới hạn J khi x tiến tới âm vô cực:',
        formula: 'J = \\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 1} - x}{2x + 3}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{2}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{3}{2}' },
          { id: 'c', label: 'C', text: '', formula: '-\\frac{1}{2}' },
          { id: 'd', label: 'D', text: '', formula: '-\\frac{3}{2}' },
        ],
        hint: 'Vì x → −∞ nên x < 0, do đó √(4x² + 1) = −x√(4 + 1/x²).',
        correctOptionId: 'd',
        explanation: 'Với x < 0, chia cả tử và mẫu cho x: J = lim_{x→−∞} (−√(4 + 1/x²) − 1)/(2 + 3/x) = (−2 − 1)/2 = −3/2.',
      },
      {
        id: 'm11_l4_q9',
        topicTag: 'tham_so_lien_tuc_can',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm tất cả các giá trị thực của m để hàm số f(x) liên tục tại x_0 = 1:',
        formula: 'f(x) = \\begin{cases} \\dfrac{\\sqrt{x + 8} - 3}{x - 1} & \\text{khi } x \\neq 1 \\\\ m^2 - \\dfrac{5}{6} & \\text{khi } x = 1 \\end{cases}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'm = 1' },
          { id: 'b', label: 'B', text: '', formula: 'm = \\pm 2' },
          { id: 'c', label: 'C', text: '', formula: 'm = \\pm 1' },
          { id: 'd', label: 'D', text: '', formula: 'm = \\pm \\sqrt{\\frac{5}{6}}' },
        ],
        hint: 'Nhân lượng liên hợp tính lim_{x→1} f(x), rồi cho bằng f(1) = m² − 5/6.',
        correctOptionId: 'c',
        explanation: 'lim_{x→1} (√(x + 8) − 3)/(x − 1) = lim_{x→1} (x − 1)/[(x − 1)(√(x + 8) + 3)] = 1/(3 + 3) = 1/6. Hàm số liên tục tại x_0 = 1 ⇔ m² − 5/6 = 1/6 ⇔ m² = 1 ⇔ m = ±1.',
      },
      {
        id: 'm11_l4_q10',
        topicTag: 'ton_tai_nghiem_lien_tuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Xét phương trình x³ − 3x + 1 = 0. Vận dụng tính chất hàm số liên tục, kết luận nào sau đây đúng?',
        formula: 'f(x) = x^3 - 3x + 1 = 0',
        options: [
          { id: 'a', label: 'A', text: 'Phương trình vô nghiệm trên khoảng (−2; 2)' },
          { id: 'b', label: 'B', text: 'Phương trình có đúng 3 nghiệm thực phân biệt thuộc khoảng (−2; 2)' },
          { id: 'c', label: 'C', text: 'Phương trình chỉ có duy nhất 1 nghiệm thuộc khoảng (−2; 2)' },
          { id: 'd', label: 'D', text: 'Phương trình không có nghiệm nào thuộc khoảng (0; 1)' },
        ],
        hint: 'Tính giá trị f(−2), f(0), f(1), f(2) và kiểm tra dấu của các tích liên tiếp.',
        correctOptionId: 'b',
        explanation: 'Hàm số f(x) = x³ − 3x + 1 liên tục trên ℝ. Ta có f(−2) = −1 < 0, f(0) = 1 > 0, f(1) = −1 < 0, f(2) = 3 > 0. Do f(−2)f(0) < 0, f(0)f(1) < 0 và f(1)f(2) < 0 nên phương trình có ít nhất 3 nghiệm phân biệt lần lượt trong (−2; 0), (0; 1), (1; 2). Vì là phương trình bậc 3 nên nó có đúng 3 nghiệm phân biệt trong (−2; 2).',
      },
    ],
  },

  // BÀI 5
  {
    id: 'math11_l5',
    grade: 11,
    semester: 1,
    chapterTitle: 'Chương IV: Quan hệ Song song',
    lessonNumber: 5,
    title: 'Đường thẳng, Mặt phẳng và Quan hệ Song song trong Không gian',
    estimatedMins: 26,
    rewardXp: 75,
    rewardGold: 40,
    objectives: [
      'Nắm vững các cách xác định mặt phẳng, khái niệm hình chóp, hình lăng trụ và vị trí tương đối giữa đường thẳng với đường thẳng/mặt phẳng.',
      'Vận dụng thành thạo các định lý về hai đường thẳng song song, đường thẳng song song mặt phẳng và hai mặt phẳng song song.',
      'Hiểu định lý Thalès trong không gian, tính chất phép chiếu song song và xác định giao tuyến, thiết diện song song.',
    ],
    markdownContent: `## I. Đường thẳng, Mặt phẳng và Vị trí tương đối
- **3 cách xác định một mặt phẳng duy nhất:**
  1. Qua **3 điểm không thẳng hàng**.
  2. Qua **một đường thẳng và một điểm không thuộc** đường thẳng đó.
  3. Qua **hai đường thẳng cắt nhau** (hoặc hai đường thẳng song song).
- **Vị trí tương đối giữa hai đường thẳng $a, b$ phân biệt:**
  - *Đồng phẳng:* cắt nhau (1 điểm chung) hoặc song song (không có điểm chung).
  - *Không đồng phẳng:* **chéo nhau** (không cùng nằm trong bất kỳ mặt phẳng nào).
- **Vị trí tương đối giữa đường thẳng $d$ và mặt phẳng $(P)$:** $d \\subset (P)$, $d$ cắt $(P)$ tại 1 điểm duy nhất, hoặc $d \\parallel (P)$ (không có điểm chung).
- **Vị trí tương đối giữa hai mặt phẳng phân biệt:** cắt nhau theo một đường thẳng **giao tuyến**, hoặc **song song** (không có điểm chung).

## II. Các Định lý cốt lõi về Quan hệ Song song
- **Định lý giao tuyến song song:** Nếu hai mặt phẳng phân biệt lần lượt chứa hai đường thẳng song song thì giao tuyến của chúng (nếu có) cũng song song với hai đường thẳng đó hoặc trùng với một trong hai đường thẳng đó.
- **Đường thẳng song song với mặt phẳng:**
  - *Dấu hiệu:* Nếu $d \\not\\subset (P)$ và $d \\parallel a$ với $a \\subset (P)$ thì $d \\parallel (P)$.
  - *Tính chất:* Nếu $d \\parallel (P)$ và mặt phẳng $(Q)$ chứa $d$ cắt $(P)$ theo giao tuyến $a$ thì $a \\parallel d$.
- **Hai mặt phẳng song song:**
  - *Dấu hiệu:* Nếu mặt phẳng $(P)$ chứa **hai đường thẳng cắt nhau** $a, b$ và cả $a, b$ cùng song song với mặt phẳng $(Q)$ thì $(P) \\parallel (Q)$.
  - *Tính chất:* Nếu $(P) \\parallel (Q)$ và mặt phẳng $(R)$ cắt $(P), (Q)$ theo hai giao tuyến $a, b$ thì $a \\parallel b$.
  - *Định lý Thalès trong không gian:* Ba mặt phẳng đôi một song song chắn trên hai cát tuyến bất kì những đoạn thẳng tương ứng tỉ lệ.

## III. Hình lăng trụ và Phép chiếu song song
- **Hình lăng trụ:** Có hai đáy là hai đa giác bằng nhau nằm trên hai mặt phẳng song song; các cạnh bên song song và bằng nhau; các mặt bên là hình bình hành.
- **Tính chất của phép chiếu song song** (theo phương $l$ không song song với mặt phẳng chiếu):
  - Biến ba điểm thẳng hàng thành ba điểm thẳng hàng và giữ nguyên thứ tự.
  - Biến đường thẳng thành đường thẳng (nếu không song song $l$); biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau.
  - **Bảo toàn tỉ số độ dài** của hai đoạn thẳng nằm trên cùng một đường thẳng hoặc trên hai đường thẳng song song.

> **Lưu ý lỗi sai thường gặp:** Để chứng minh hai mặt phẳng song song, bắt buộc phải chỉ ra **hai đường thẳng cắt nhau** trong mặt phẳng này cùng song song với mặt phẳng kia (nếu hai đường thẳng song song với nhau thì không đủ kết luận). Ngoài ra, phép chiếu song song bảo toàn tỉ số đoạn thẳng song song nhưng **không bảo toàn góc** và **không bảo toàn độ dài**.`,
    examples: [
      {
        id: 'ex_m11_5_1',
        title: 'Ví dụ 1: Xác định giao tuyến hai mặt phẳng nhờ quan hệ song song',
        problemMd: 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành. Xác định giao tuyến của hai mặt phẳng $(SAB)$ và $(SCD)$.',
        solutionMd: `1. Ta có điểm chung thứ nhất là $S \\in (SAB) \\cap (SCD)$.
2. Vì $ABCD$ là hình bình hành nên $AB \\parallel CD$. Mặt khác $AB \\subset (SAB)$ và $CD \\subset (SCD)$.
3. Áp dụng định lý về giao tuyến của hai mặt phẳng chứa hai đường thẳng song song, giao tuyến $d = (SAB) \\cap (SCD)$ là **đường thẳng đi qua $S$ và song song với $AB$ (và $CD$)**.`,
      },
      {
        id: 'ex_m11_5_2',
        title: 'Ví dụ 2: Chứng minh đường thẳng song song với mặt phẳng',
        problemMd: 'Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của các cạnh $AB, AC$. Chứng minh rằng $MN \\parallel (BCD)$.',
        solutionMd: `1. Xét $\\triangle ABC$, vì $M, N$ lần lượt là trung điểm của $AB, AC$ nên $MN$ là đường trung bình của $\\triangle ABC$, suy ra $MN \\parallel BC$.
2. Ta có $BC \\subset (BCD)$ và $MN \\not\\subset (BCD)$.
3. Theo dấu hiệu nhận biết đường thẳng song song với mặt phẳng, ta kết luận $MN \\parallel (BCD)$.`,
      },
      {
        id: 'ex_m11_5_3',
        title: 'Ví dụ 3: Chứng minh hai mặt phẳng song song',
        problemMd: 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình bình hành tâm $O$. Gọi $M, N$ lần lượt là trung điểm của $SA, SD$. Chứng minh rằng $(OMN) \\parallel (SBC)$.',
        solutionMd: `1. Trong $\\triangle SAD$, $MN$ là đường trung bình nên $MN \\parallel AD$. Vì $AD \\parallel BC$ nên $MN \\parallel BC$. Do $BC \\subset (SBC)$ và $MN \\not\\subset (SBC)$ nên $MN \\parallel (SBC)$.
2. Trong $\\triangle SAC$, $O$ là trung điểm $AC$ và $M$ là trung điểm $SA$ nên $OM$ là đường trung bình, suy ra $OM \\parallel SC$. Do $SC \\subset (SBC)$ và $OM \\not\\subset (SBC)$ nên $OM \\parallel (SBC)$.
3. Hai đường thẳng $MN$ và $OM$ cắt nhau tại $M$ và cùng nằm trong $(OMN)$, cùng song song với $(SBC)$. Vậy $(OMN) \\parallel (SBC)$.`,
      },
    ],
    exercises: [
      {
        id: 'm11_l5_q1',
        topicTag: 'xac_dinh_mat_phang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong không gian, qua ba điểm phân biệt không thẳng hàng xác định được bao nhiêu mặt phẳng?',
        options: [
          { id: 'a', label: 'A', text: 'Đúng 1 mặt phẳng duy nhất' },
          { id: 'b', label: 'B', text: 'Vô số mặt phẳng' },
          { id: 'c', label: 'C', text: '2 mặt phẳng' },
          { id: 'd', label: 'D', text: '3 mặt phẳng' },
        ],
        hint: 'Nhớ tính chất thừa nhận cơ bản về sự xác định mặt phẳng.',
        correctOptionId: 'a',
        explanation: 'Qua ba điểm phân biệt không thẳng hàng có một và chỉ một mặt phẳng.',
      },
      {
        id: 'm11_l5_q2',
        topicTag: 'hai_duong_thang_cheo_nhau',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Hai đường thẳng phân biệt trong không gian được gọi là chéo nhau khi và chỉ khi:',
        options: [
          { id: 'a', label: 'A', text: 'Chúng không có điểm chung' },
          { id: 'b', label: 'B', text: 'Chúng cắt nhau tại một điểm duy nhất' },
          { id: 'c', label: 'C', text: 'Chúng không cùng nằm trong bất kỳ mặt phẳng nào' },
          { id: 'd', label: 'D', text: 'Chúng nằm trong hai mặt phẳng phân biệt' },
        ],
        hint: 'Phân biệt hai đường thẳng song song (đồng phẳng, không điểm chung) và chéo nhau.',
        correctOptionId: 'c',
        explanation: 'Hai đường thẳng chéo nhau là hai đường thẳng không đồng phẳng (không cùng nằm trong bất kỳ mặt phẳng nào).',
      },
      {
        id: 'm11_l5_q3',
        topicTag: 'dau_hieu_dt_song_song_mp',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho đường thẳng d không nằm trong mặt phẳng (P). Điều kiện đủ để d song song với (P) là:',
        options: [
          { id: 'a', label: 'A', text: 'd cắt một đường thẳng nằm trong (P)' },
          { id: 'b', label: 'B', text: 'd song song với một đường thẳng nào đó nằm trong (P)' },
          { id: 'c', label: 'C', text: 'd chéo với một đường thẳng nằm trong (P)' },
          { id: 'd', label: 'D', text: 'd song song với mọi đường thẳng nằm trong (P)' },
        ],
        hint: 'Nhớ định lý dấu hiệu nhận biết đường thẳng song song với mặt phẳng.',
        correctOptionId: 'b',
        explanation: 'Nếu đường thẳng d không nằm trong (P) và song song với một đường thẳng a nằm trong (P) thì d song song với (P).',
      },
      {
        id: 'm11_l5_q4',
        topicTag: 'phep_chieu_song_song',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Qua phép chiếu song song theo phương l (l không song song với mặt phẳng chiếu), hình chiếu của hai đường thẳng song song (không cùng phương l) là:',
        options: [
          { id: 'a', label: 'A', text: 'Hai đường thẳng cắt nhau tại một điểm' },
          { id: 'b', label: 'B', text: 'Hai đường thẳng vuông góc với nhau' },
          { id: 'c', label: 'C', text: 'Hai điểm phân biệt' },
          { id: 'd', label: 'D', text: 'Hai đường thẳng song song hoặc trùng nhau' },
        ],
        hint: 'Nhớ tính chất bảo toàn tính song song của phép chiếu song song.',
        correctOptionId: 'd',
        explanation: 'Phép chiếu song song biến hai đường thẳng song song (không trùng phương chiếu) thành hai đường thẳng song song hoặc trùng nhau (khi mặt phẳng chứa chúng song song với phương chiếu).',
      },
      {
        id: 'm11_l5_q5',
        topicTag: 'giao_tuyen_song_song',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình chóp S.ABCD có đáy ABCD là hình bình hành. Giao tuyến của hai mặt phẳng (SAD) và (SBC) là:',
        options: [
          { id: 'a', label: 'A', text: 'Đường thẳng đi qua S và song song với AB' },
          { id: 'b', label: 'B', text: 'Đường thẳng đi qua S và song song với AD' },
          { id: 'c', label: 'C', text: 'Đường thẳng đi qua S và tâm O của đáy' },
          { id: 'd', label: 'D', text: 'Đường thẳng đi qua S và song song với AC' },
        ],
        hint: 'Tìm hai đường thẳng song song nằm lần lượt trong (SAD) và (SBC).',
        correctOptionId: 'b',
        explanation: 'Hai mặt phẳng (SAD) và (SBC) có điểm chung S, đồng thời chứa hai đường thẳng song song AD và BC. Do đó giao tuyến là đường thẳng đi qua S và song song với AD (và BC).',
      },
      {
        id: 'm11_l5_q6',
        topicTag: 'duong_trung_binh_khong_gian',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho tứ diện ABCD. Gọi I, J lần lượt là trung điểm của các cạnh AD và BD. Đường thẳng IJ song song với mặt phẳng nào sau đây?',
        options: [
          { id: 'a', label: 'A', text: 'Mặt phẳng (ABC)' },
          { id: 'b', label: 'B', text: 'Mặt phẳng (ACD)' },
          { id: 'c', label: 'C', text: 'Mặt phẳng (BCD)' },
          { id: 'd', label: 'D', text: 'Mặt phẳng (ABD)' },
        ],
        hint: 'Xác định đường trung bình IJ trong tam giác ABD.',
        correctOptionId: 'a',
        explanation: 'Trong tam giác ABD, IJ là đường trung bình nên IJ ∥ AB. Vì AB ⊂ (ABC) và IJ ⊄ (ABC) nên IJ ∥ (ABC).',
      },
      {
        id: 'm11_l5_q7',
        topicTag: 'hinh_lang_tru',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình lăng trụ tam giác ABC.A′B′C′. Khẳng định nào sau đây ĐÚNG?',
        options: [
          { id: 'a', label: 'A', text: 'Hai mặt phẳng (ABB′A′) và (ACC′A′) song song với nhau' },
          { id: 'b', label: 'B', text: 'Các cạnh bên AA′, BB′, CC′ cắt nhau tại một đỉnh chung' },
          { id: 'c', label: 'C', text: 'Hai mặt đáy (ABC) và (A′B′C′) song song với nhau và bằng nhau' },
          { id: 'd', label: 'D', text: 'Mặt phẳng (ABC) cắt mặt phẳng (A′B′C′) theo một giao tuyến' },
        ],
        hint: 'Nhớ định nghĩa và tính chất cơ bản của hình lăng trụ.',
        correctOptionId: 'c',
        explanation: 'Trong hình lăng trụ, hai đáy là hai đa giác bằng nhau nằm trong hai mặt phẳng song song với nhau, các cạnh bên song song và bằng nhau.',
      },
      {
        id: 'm11_l5_q8',
        topicTag: 'tinh_chat_hai_mp_song_song',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hai mặt phẳng song song (α) và (β). Mặt phẳng (γ) cắt (α) theo giao tuyến a và cắt (β) theo giao tuyến b. Vị trí tương đối giữa a và b là:',
        options: [
          { id: 'a', label: 'A', text: 'a và b cắt nhau' },
          { id: 'b', label: 'B', text: 'a và b chéo nhau' },
          { id: 'c', label: 'C', text: 'a và b trùng nhau' },
          { id: 'd', label: 'D', text: 'a và b song song với nhau' },
        ],
        hint: 'a và b cùng nằm trong (γ) và không thể có điểm chung vì (α) ∥ (β).',
        correctOptionId: 'd',
        explanation: 'Vì a, b cùng nằm trong mặt phẳng (γ) và (α) ∩ (β) = ∅ nên a và b không có điểm chung, suy ra a ∥ b.',
      },
      {
        id: 'm11_l5_q9',
        topicTag: 'thiet_dien_song_song',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho hình chóp S.ABCD có đáy là hình thang với AD ∥ BC và AD = 2BC. Gọi M là trung điểm của SA; mặt phẳng (MBC) cắt cạnh SD tại N. Tỉ số MN/AD bằng:',
        formula: '\\frac{MN}{AD} = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{3}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{1}{2}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{2}{3}' },
          { id: 'd', label: 'D', text: '', formula: '1' },
        ],
        hint: 'Tìm giao tuyến MN của (MBC) và (SAD) bằng định lý giao tuyến song song.',
        correctOptionId: 'b',
        explanation: 'Hai mặt phẳng (MBC) và (SAD) có điểm chung M và lần lượt chứa BC ∥ AD, nên giao tuyến MN song song với AD. Trong tam giác SAD, M là trung điểm SA và MN ∥ AD nên N là trung điểm SD và MN = (1/2)AD. Vậy MN/AD = 1/2.',
      },
      {
        id: 'm11_l5_q10',
        topicTag: 'trong_tam_thales_khong_gian',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho tứ diện ABCD. Gọi G₁, G₂ lần lượt là trọng tâm của hai tam giác ACD và BCD. Khẳng định nào sau đây đúng?',
        options: [
          { id: 'a', label: 'A', text: 'G₁G₂ ∥ AB và G₁G₂ = (1/2)AB' },
          { id: 'b', label: 'B', text: 'G₁G₂ cắt đường thẳng AB' },
          { id: 'c', label: 'C', text: 'G₁G₂ ∥ (ABC) và G₁G₂ = (1/3)AB' },
          { id: 'd', label: 'D', text: 'G₁G₂ chéo nhau với đường thẳng AB' },
        ],
        hint: 'Gọi M là trung điểm của cạnh chung CD, rồi xét tam giác MAB với tỉ số MG₁/MA = MG₂/MB = 1/3.',
        correctOptionId: 'c',
        explanation: 'Gọi M là trung điểm CD. Theo tính chất trọng tâm tam giác: MG₁/MA = MG₂/MB = 1/3. Theo định lý Thalès đảo trong tam giác MAB, suy ra G₁G₂ ∥ AB và G₁G₂ = (1/3)AB. Vì AB ⊂ (ABC) và G₁G₂ ⊄ (ABC) nên G₁G₂ ∥ (ABC).',
      },
    ],
  },

  // ==================== HỌC KỲ 2 ====================
  // BÀI 6
  {
    id: 'math11_l6',
    grade: 11,
    semester: 2,
    chapterTitle: 'Chương VI: Hàm số Mũ và Lôgarit',
    lessonNumber: 6,
    title: 'Lũy thừa, Lôgarit và Đồ thị Hàm số Mũ – Lôgarit',
    estimatedMins: 24,
    rewardXp: 75,
    rewardGold: 40,
    objectives: [
      'Nắm vững định nghĩa, điều kiện tồn tại và quy tắc biến đổi lũy thừa với số mũ nguyên, hữu tỉ và thực.',
      'Vận dụng thành thạo định nghĩa lôgarit, quy tắc tính lôgarit của tích, thương, lũy thừa và công thức đổi cơ số.',
      'Xác định được tập xác định, chiều biến thiên, đường tiệm cận và dạng đồ thị của hàm số lũy thừa, hàm số mũ và hàm số lôgarit.',
    ],
    markdownContent: `## I. Lũy thừa với Số mũ thực
- **Định nghĩa mở rộng:** Với $a > 0$, $m \\in \\mathbb{Z}, n \\in \\mathbb{N}^*, n \\ge 2$:
$$a^{-n} = \\frac{1}{a^n}, \\qquad a^{\\frac{m}{n}} = \\sqrt[n]{a^m}$$
- **Tính chất (với $a, b > 0$ và $\\alpha, \\beta \\in \\mathbb{R}$):**
$$a^{\\alpha} \\cdot a^{\\beta} = a^{\\alpha + \\beta}, \\qquad \\frac{a^{\\alpha}}{a^{\\beta}} = a^{\\alpha - \\beta}, \\qquad (a^{\\alpha})^{\\beta} = a^{\\alpha \\beta}, \\qquad (ab)^{\\alpha} = a^{\\alpha} b^{\\alpha}$$

## II. Phép tính Lôgarit
- **Định nghĩa:** Với $a > 0, a \\neq 1$ và $b > 0$:
$$\\log_a b = \\alpha \\iff a^{\\alpha} = b$$
- **Ký hiệu đặc biệt:** Lôgarit thập phân $\\log b = \\log_{10} b$; lôgarit tự nhiên $\\ln b = \\log_e b$ ($e \\approx 2{,}71828$).
- **Quy tắc tính và đổi cơ số** ($a, c > 0; a, c \\neq 1; b, b_1, b_2 > 0$):
$$\\log_a(b_1 b_2) = \\log_a b_1 + \\log_a b_2, \\qquad \\log_a\\frac{b_1}{b_2} = \\log_a b_1 - \\log_a b_2$$
$$\\log_a(b^{\\alpha}) = \\alpha \\log_a b, \\qquad \\log_{a^{\\beta}} b = \\frac{1}{\\beta}\\log_a b \\;(\\beta \\neq 0)$$
$$\\log_a b = \\frac{\\log_c b}{\\log_c a}, \\qquad \\log_a b = \\frac{1}{\\log_b a} \\;(b \\neq 1), \\qquad a^{\\log_a b} = b$$

## III. Hàm số Lũy thừa, Hàm số Mũ và Hàm số Lôgarit
- **Hàm số lũy thừa $y = x^{\\alpha}$:**
  - $\\alpha \\in \\mathbb{Z}^+$: tập xác định $D = \\mathbb{R}$.
  - $\\alpha \\in \\mathbb{Z}^- \\cup \\{0\\}$: tập xác định $D = \\mathbb{R} \\setminus \\{0\\}$.
  - $\\alpha \\notin \\mathbb{Z}$ (số mũ không nguyên): tập xác định $D = (0; +\\infty)$.
- **Hàm số mũ $y = a^x$ ($a > 0, a \\neq 1$):**
  - Tập xác định $\\mathbb{R}$, tập giá trị $(0; +\\infty)$, luôn đi qua $(0; 1)$, nhận trục $Ox$ ($y = 0$) làm tiệm cận ngang.
  - Đồng biến trên $\\mathbb{R}$ nếu $a > 1$; nghịch biến trên $\\mathbb{R}$ nếu $0 < a < 1$.
- **Hàm số lôgarit $y = \\log_a x$ ($a > 0, a \\neq 1$):**
  - Tập xác định $(0; +\\infty)$, tập giá trị $\\mathbb{R}$, luôn đi qua $(1; 0)$, nhận trục $Oy$ ($x = 0$) làm tiệm cận đứng.
  - Đồng biến trên $(0; +\\infty)$ nếu $a > 1$; nghịch biến trên $(0; +\\infty)$ nếu $0 < a < 1$.
  - Đồ thị $y = a^x$ và $y = \\log_a x$ đối xứng nhau qua đường thẳng $y = x$.

> **Lưu ý lỗi sai thường gặp:** Cần phân biệt điều kiện tập xác định của $y = u(x)^{\\alpha}$ khi $\\alpha$ không nguyên là $u(x) > 0$ (không lấy dấu bằng $0$). Với lôgarit, $\\log_a(b_1 + b_2)$ **không** bằng $\\log_a b_1 + \\log_a b_2$, và $(\\log_a b)^2$ **không** bằng $2\\log_a b$.`,
    examples: [
      {
        id: 'ex_m11_6_1',
        title: 'Ví dụ 1: Rút gọn và tính giá trị biểu thức lũy thừa',
        problemMd: 'Rút gọn $P = a^{\\frac{1}{3}} \\cdot \\sqrt{a}$ với $a > 0$, và tính giá trị $Q = 27^{\\frac{2}{3}} + 16^{-\\frac{1}{4}}$.',
        solutionMd: `1. Đưa căn thức về dạng lũy thừa:
$$P = a^{\\frac{1}{3}} \\cdot a^{\\frac{1}{2}} = a^{\\frac{1}{3} + \\frac{1}{2}} = a^{\\frac{5}{6}}$$
2. Đưa cơ số về lũy thừa nguyên tố:
$$Q = (3^3)^{\\frac{2}{3}} + (2^4)^{-\\frac{1}{4}} = 3^2 + 2^{-1} = 9 + \\frac{1}{2} = \\frac{19}{2}$$`,
      },
      {
        id: 'ex_m11_6_2',
        title: 'Ví dụ 2: Tính giá trị biểu thức lôgarit',
        problemMd: 'Với $a > 0, a \\neq 1$, tính $A = \\log_a\\left(a^3 \\sqrt[4]{a}\\right)$ và $B = \\log_2 12 + \\log_2 \\frac{4}{3}$.',
        solutionMd: `1. Biến đổi biểu thức trong dấu lôgarit:
$$A = \\log_a\\left(a^3 \\cdot a^{\\frac{1}{4}}\\right) = \\log_a\\left(a^{\\frac{13}{4}}\\right) = \\frac{13}{4}$$
2. Áp dụng quy tắc tổng hai lôgarit cùng cơ số:
$$B = \\log_2\\left(12 \\cdot \\frac{4}{3}\\right) = \\log_2 16 = \\log_2(2^4) = 4$$`,
      },
      {
        id: 'ex_m11_6_3',
        title: 'Ví dụ 3: Tìm tập xác định của hàm số lũy thừa và hàm số lôgarit',
        problemMd: 'Tìm tập xác định của các hàm số $y = (x^2 - 4)^{\\frac{1}{3}}$ và $y = \\log_3(5 - 2x)$.',
        solutionMd: `1. Hàm số $y = (x^2 - 4)^{\\frac{1}{3}}$ có số mũ $\\frac{1}{3} \\notin \\mathbb{Z}$ nên điều kiện xác định là:
$$x^2 - 4 > 0 \\iff x < -2 \\text{ hoặc } x > 2 \\implies D_1 = (-\\infty; -2) \\cup (2; +\\infty)$$
2. Hàm số $y = \\log_3(5 - 2x)$ xác định khi và chỉ khi:
$$5 - 2x > 0 \\iff x < \\frac{5}{2} \\implies D_2 = \\left(-\\infty; \\frac{5}{2}\\right)$$`,
      },
    ],
    exercises: [
      {
        id: 'm11_l6_q1',
        topicTag: 'quy_tac_luy_thua',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Với mọi số thực dương a, biểu thức sau rút gọn thành:',
        formula: 'a^{\\frac{2}{5}} \\cdot a^{\\frac{3}{5}}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'a' },
          { id: 'b', label: 'B', text: '', formula: 'a^{\\frac{6}{25}}' },
          { id: 'c', label: 'C', text: '', formula: 'a^5' },
          { id: 'd', label: 'D', text: '', formula: '1' },
        ],
        hint: 'Nhân hai lũy thừa cùng cơ số thì cộng các số mũ.',
        correctOptionId: 'a',
        explanation: 'a^(2/5) · a^(3/5) = a^(2/5 + 3/5) = a¹ = a.',
      },
      {
        id: 'm11_l6_q2',
        topicTag: 'tinh_logarit_co_ban',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Giá trị của biểu thức log₃ 81 bằng:',
        formula: '\\log_3 81 = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '3' },
          { id: 'b', label: 'B', text: '', formula: '27' },
          { id: 'c', label: 'C', text: '', formula: '4' },
          { id: 'd', label: 'D', text: '', formula: '9' },
        ],
        hint: 'Viết 81 dưới dạng lũy thừa cơ số 3.',
        correctOptionId: 'c',
        explanation: 'Vì 81 = 3⁴ nên log₃ 81 = log₃(3⁴) = 4.',
      },
      {
        id: 'm11_l6_q3',
        topicTag: 'tap_xac_dinh_logarit',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tập xác định của hàm số y = log₂(x − 3) là:',
        formula: 'y = \\log_2(x - 3)',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[3; +\\infty)' },
          { id: 'b', label: 'B', text: '', formula: '(3; +\\infty)' },
          { id: 'c', label: 'C', text: '', formula: '\\mathbb{R} \\setminus \\{3\\}' },
          { id: 'd', label: 'D', text: '', formula: '(-\\infty; 3)' },
        ],
        hint: 'Biểu thức bên trong lôgarit phải dương hẳn.',
        correctOptionId: 'b',
        explanation: 'Điều kiện xác định: x − 3 > 0 ⇔ x > 3. Vậy tập xác định là (3; +∞).',
      },
      {
        id: 'm11_l6_q4',
        topicTag: 'don_dieu_ham_mu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong các hàm số dưới đây, hàm số nào nghịch biến trên ℝ?',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y = 3^x' },
          { id: 'b', label: 'B', text: '', formula: 'y = e^x' },
          { id: 'c', label: 'C', text: '', formula: 'y = \\left(\\frac{4}{3}\\right)^x' },
          { id: 'd', label: 'D', text: '', formula: 'y = \\left(\\frac{1}{3}\\right)^x' },
        ],
        hint: 'Hàm số mũ y = aˣ nghịch biến trên ℝ khi và chỉ khi 0 < a < 1.',
        correctOptionId: 'd',
        explanation: 'Hàm số y = (1/3)ˣ có cơ số a = 1/3 ∈ (0; 1) nên nghịch biến trên ℝ.',
      },
      {
        id: 'm11_l6_q5',
        topicTag: 'tinh_gia_tri_luy_thua',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị của biểu thức M sau đây bằng:',
        formula: 'M = 8^{\\frac{2}{3}} + 25^{-\\frac{1}{2}} - 4^0',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{21}{5}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{16}{5}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{14}{5}' },
          { id: 'd', label: 'D', text: '', formula: '3' },
        ],
        hint: 'Tính riêng 8^(2/3) = (2³)^(2/3), 25^(−1/2) = 1/√25 và 4⁰ = 1.',
        correctOptionId: 'b',
        explanation: 'Ta có 8^(2/3) = 4, 25^(−1/2) = 1/5 và 4⁰ = 1. Suy ra M = 4 + 1/5 − 1 = 16/5.',
      },
      {
        id: 'm11_l6_q6',
        topicTag: 'rut_gon_logarit',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Với mọi số thực dương a, b và a ≠ 1, giá trị của biểu thức P bằng:',
        formula: 'P = \\log_a(a^2 b^3) - 3\\log_a b',
        options: [
          { id: 'a', label: 'A', text: '', formula: '2' },
          { id: 'b', label: 'B', text: '', formula: 'a^2' },
          { id: 'c', label: 'C', text: '', formula: '2 - 2\\log_a b' },
          { id: 'd', label: 'D', text: '', formula: '5' },
        ],
        hint: 'Tách log_a(a²b³) = log_a(a²) + log_a(b³).',
        correctOptionId: 'a',
        explanation: 'P = log_a(a²) + log_a(b³) − 3 log_a b = 2 + 3 log_a b − 3 log_a b = 2.',
      },
      {
        id: 'm11_l6_q7',
        topicTag: 'doi_co_so_logarit',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Đặt m = log₂ 3. Khi đó log₄ 27 biểu diễn theo m là:',
        formula: 'm = \\log_2 3 \\implies \\log_4 27 = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{2}{3}m' },
          { id: 'b', label: 'B', text: '', formula: '6m' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{3}{2}m' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{3}{4}m' },
        ],
        hint: 'Viết 4 = 2² và 27 = 3³ rồi áp dụng công thức log_{a^β}(b^α) = (α/β) log_a b.',
        correctOptionId: 'c',
        explanation: 'log₄ 27 = log_{2²}(3³) = (3/2) log₂ 3 = (3/2)m.',
      },
      {
        id: 'm11_l6_q8',
        topicTag: 'tap_xac_dinh_luy_thua',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tập xác định của hàm số y = (x² − 3x + 2)^(−1/2) là:',
        formula: 'y = (x^2 - 3x + 2)^{-\\frac{1}{2}}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(1; 2)' },
          { id: 'b', label: 'B', text: '', formula: '\\mathbb{R} \\setminus \\{1; 2\\}' },
          { id: 'c', label: 'C', text: '', formula: '(-\\infty; 1] \\cup [2; +\\infty)' },
          { id: 'd', label: 'D', text: '', formula: '(-\\infty; 1) \\cup (2; +\\infty)' },
        ],
        hint: 'Số mũ −1/2 không phải số nguyên nên cơ số phải lớn hơn 0.',
        correctOptionId: 'd',
        explanation: 'Vì số mũ α = −1/2 ∉ ℤ nên điều kiện là x² − 3x + 2 > 0 ⇔ x < 1 hoặc x > 2. Tập xác định là (−∞; 1) ∪ (2; +∞).',
      },
      {
        id: 'm11_l6_q9',
        topicTag: 'bieu_dien_logarit_hai_tham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Đặt a = log₂ 3 và b = log₃ 5. Hãy biểu diễn log₁₂ 45 theo a và b:',
        formula: 'a = \\log_2 3, \\; b = \\log_3 5 \\implies \\log_{12} 45 = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{a + 2ab}{a + 2}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{2a + ab}{a + 2}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{2 + b}{2a + 1}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{2a + b}{a + 2}' },
        ],
        hint: 'Đổi log₁₂ 45 về cơ số 3 rồi phân tích 45 = 3² · 5 và 12 = 3 · 2².',
        correctOptionId: 'b',
        explanation: 'Đổi về cơ số 3: log₁₂ 45 = (log₃ 45)/(log₃ 12) = (log₃(3²·5))/(log₃(3·2²)) = (2 + log₃ 5)/(1 + 2 log₃ 2). Thay log₃ 5 = b và log₃ 2 = 1/a: (2 + b)/(1 + 2/a) = a(2 + b)/(a + 2) = (2a + ab)/(a + 2).',
      },
      {
        id: 'm11_l6_q10',
        topicTag: 'so_sanh_co_so_do_thi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho ba số thực dương khác 1 là a, b, c. Biết rằng hàm số y = aˣ nghịch biến trên ℝ, còn với mọi x > 0 ta luôn có bˣ > cˣ > 1. Thứ tự đúng của a, b, c là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'a < b < c' },
          { id: 'b', label: 'B', text: '', formula: 'c < b < a' },
          { id: 'c', label: 'C', text: '', formula: 'a < c < b' },
          { id: 'd', label: 'D', text: '', formula: 'b < c < a' },
        ],
        hint: 'Xác định vị trí của từng cơ số so với số 1, rồi chọn x = 1 để so sánh b và c.',
        correctOptionId: 'c',
        explanation: 'Vì y = aˣ nghịch biến trên ℝ nên 0 < a < 1. Với x = 1 > 0, bất đẳng thức bˣ > cˣ > 1 cho ngay b > c > 1. Kết hợp lại ta có 0 < a < 1 < c < b, tức a < c < b.',
      },
    ],
  },

  // BÀI 7
  {
    id: 'math11_l7',
    grade: 11,
    semester: 2,
    chapterTitle: 'Chương VI: Phương trình Mũ – Lôgarit',
    lessonNumber: 7,
    title: 'Phương trình và Bất phương trình Mũ – Lôgarit',
    estimatedMins: 26,
    rewardXp: 80,
    rewardGold: 40,
    objectives: [
      'Giải chính xác phương trình mũ và phương trình lôgarit bằng phương pháp đưa về cùng cơ số, lôgarit hóa và đặt ẩn phụ.',
      'Giải thành thạo bất phương trình mũ và bất phương trình lôgarit, xử lý đúng chiều bất đẳng thức theo giá trị cơ số.',
      'Biện luận số nghiệm theo tham số và đếm số nghiệm nguyên thỏa mãn điều kiện xác định của bất phương trình mũ – lôgarit.',
    ],
    markdownContent: `## I. Phương trình Mũ và Phương trình Lôgarit
- **Phương trình mũ cơ bản $a^x = b$ ($a > 0, a \\neq 1$):**
  - Nếu $b \\le 0$: phương trình **vô nghiệm**.
  - Nếu $b > 0$: phương trình có nghiệm duy nhất $x = \\log_a b$.
- **Phương trình lôgarit cơ bản $\\log_a x = b$ ($a > 0, a \\neq 1$):**
  - Với mọi $b \\in \\mathbb{R}$, phương trình có nghiệm duy nhất $x = a^b$.
- **Các phương pháp giải chính:**
  - *Đưa về cùng cơ số:* $a^{f(x)} = a^{g(x)} \\iff f(x) = g(x)$; $\\quad \\log_a f(x) = \\log_a g(x) \\iff \\begin{cases} f(x) > 0 \\text{ (hoặc } g(x) > 0\\text{)} \\\\ f(x) = g(x) \\end{cases}$.
  - *Đặt ẩn phụ:* Đặt $t = a^{f(x)}$ (điều kiện $t > 0$) hoặc $t = \\log_a f(x)$ ($t \\in \\mathbb{R}$).

## II. Bất phương trình Mũ
Với $a > 0, a \\neq 1$, cần đặc biệt chú ý **chiều của bất đẳng thức** theo cơ số $a$:
- **Khi $a > 1$ (giữ nguyên chiều):**
$$a^{f(x)} > a^{g(x)} \\iff f(x) > g(x), \\qquad a^{f(x)} > b \\;(b > 0) \\iff f(x) > \\log_a b$$
- **Khi $0 < a < 1$ (đảo ngược chiều):**
$$a^{f(x)} > a^{g(x)} \\iff f(x) < g(x), \\qquad a^{f(x)} > b \\;(b > 0) \\iff f(x) < \\log_a b$$

## III. Bất phương trình Lôgarit
Luôn đặt **điều kiện xác định** cho mọi biểu thức nằm trong dấu lôgarit (lớn hơn $0$) trước khi bỏ lôgarit:
- **Khi $a > 1$ (giữ nguyên chiều):**
$$\\log_a f(x) > b \\iff f(x) > a^b, \\qquad \\log_a f(x) < b \\iff 0 < f(x) < a^b$$
$$\\log_a f(x) > \\log_a g(x) \\iff f(x) > g(x) > 0$$
- **Khi $0 < a < 1$ (đảo ngược chiều):**
$$\\log_a f(x) > b \\iff 0 < f(x) < a^b, \\qquad \\log_a f(x) < b \\iff f(x) > a^b$$
$$\\log_a f(x) > \\log_a g(x) \\iff 0 < f(x) < g(x)$$

> **Lưu ý lỗi sai thường gặp:** Hai lỗi phổ biến nhất là: (1) quên **đảo chiều** bất phương trình khi cơ số thỏa mãn $0 < a < 1$; và (2) quên chặn dưới điều kiện $f(x) > 0$ khi giải bất phương trình dạng $\\log_a f(x) < b$ (với $a > 1$) hoặc $\\log_a f(x) > b$ (với $0 < a < 1$).`,
    examples: [
      {
        id: 'ex_m11_7_1',
        title: 'Ví dụ 1: Giải phương trình mũ bằng phương pháp đặt ẩn phụ',
        problemMd: 'Giải phương trình $4^x - 5 \\cdot 2^x + 4 = 0$.',
        solutionMd: `Đặt $t = 2^x$ với điều kiện $t > 0$. Khi đó $4^x = (2^2)^x = t^2$, phương trình trở thành:
$$t^2 - 5t + 4 = 0 \\iff \\left[\\begin{aligned} t &= 1 \\;(\\text{thỏa mãn}) \\\\ t &= 4 \\;(\\text{thỏa mãn}) \\end{aligned}\\right.$$
- Với $t = 1$: $2^x = 1 \\iff x = 0$.
- Với $t = 4$: $2^x = 4 = 2^2 \\iff x = 2$.
Vậy tập nghiệm của phương trình là $S = \\{0; 2\\}$.`,
      },
      {
        id: 'ex_m11_7_2',
        title: 'Ví dụ 2: Giải bất phương trình mũ cơ số nhỏ hơn 1',
        problemMd: 'Giải bất phương trình $\\left(\\frac{1}{2}\\right)^{2x - 3} \\ge \\frac{1}{8}$.',
        solutionMd: `Đưa hai vế về cùng cơ số $\\frac{1}{2}$:
$$\\left(\\frac{1}{2}\\right)^{2x - 3} \\ge \\left(\\frac{1}{2}\\right)^3$$
Vì cơ số $0 < \\frac{1}{2} < 1$ nên khi bỏ cơ số ta **đảo chiều** bất đẳng thức:
$$2x - 3 \\le 3 \\iff 2x \\le 6 \\iff x \\le 3$$
Vậy tập nghiệm của bất phương trình là $S = (-\\infty; 3]$.`,
      },
      {
        id: 'ex_m11_7_3',
        title: 'Ví dụ 3: Giải bất phương trình lôgarit có điều kiện xác định',
        problemMd: 'Giải bất phương trình $\\log_{\\frac{1}{3}}(2x - 1) > -2$.',
        solutionMd: `1. Điều kiện xác định: $2x - 1 > 0 \\iff x > \\frac{1}{2}$.
2. Vì cơ số $0 < \\frac{1}{3} < 1$ nên bất phương trình tương đương:
$$2x - 1 < \\left(\\frac{1}{3}\\right)^{-2} = 9 \\iff 2x < 10 \\iff x < 5$$
3. Kết hợp với điều kiện xác định $x > \\frac{1}{2}$, ta được tập nghiệm $S = \\left(\\frac{1}{2}; 5\\right)$.`,
      },
    ],
    exercises: [
      {
        id: 'm11_l7_q1',
        topicTag: 'pt_mu_cung_co_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Nghiệm của phương trình 3^(2x − 1) = 27 là:',
        formula: '3^{2x - 1} = 27',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'x = 1' },
          { id: 'b', label: 'B', text: '', formula: 'x = 2' },
          { id: 'c', label: 'C', text: '', formula: 'x = 3' },
          { id: 'd', label: 'D', text: '', formula: 'x = \\frac{3}{2}' },
        ],
        hint: 'Viết 27 = 3³ rồi cho hai số mũ bằng nhau.',
        correctOptionId: 'b',
        explanation: '3^(2x − 1) = 3³ ⇔ 2x − 1 = 3 ⇔ 2x = 4 ⇔ x = 2.',
      },
      {
        id: 'm11_l7_q2',
        topicTag: 'pt_logarit_co_ban',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Nghiệm của phương trình log₂(x − 1) = 3 là:',
        formula: '\\log_2(x - 1) = 3',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'x = 7' },
          { id: 'b', label: 'B', text: '', formula: 'x = 10' },
          { id: 'c', label: 'C', text: '', formula: 'x = 9' },
          { id: 'd', label: 'D', text: '', formula: 'x = 8' },
        ],
        hint: 'Dùng định nghĩa lôgarit: log₂(x − 1) = 3 ⇔ x − 1 = 2³.',
        correctOptionId: 'c',
        explanation: 'Điều kiện x > 1. Ta có x − 1 = 2³ = 8 ⇔ x = 9 (thỏa mãn).',
      },
      {
        id: 'm11_l7_q3',
        topicTag: 'bpt_mu_co_ban',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tập nghiệm của bất phương trình 2ˣ > 16 là:',
        formula: '2^x > 16',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(4; +\\infty)' },
          { id: 'b', label: 'B', text: '', formula: '[4; +\\infty)' },
          { id: 'c', label: 'C', text: '', formula: '(-\\infty; 4)' },
          { id: 'd', label: 'D', text: '', formula: '(8; +\\infty)' },
        ],
        hint: 'Viết 16 = 2⁴ và giữ nguyên chiều bất đẳng thức vì cơ số 2 > 1.',
        correctOptionId: 'a',
        explanation: '2ˣ > 2⁴ ⇔ x > 4 (do 2 > 1). Tập nghiệm là (4; +∞).',
      },
      {
        id: 'm11_l7_q4',
        topicTag: 'dieu_kien_co_nghiem_mu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Phương trình 5ˣ = −2 có bao nhiêu nghiệm thực?',
        formula: '5^x = -2',
        options: [
          { id: 'a', label: 'A', text: '1 nghiệm' },
          { id: 'b', label: 'B', text: '2 nghiệm' },
          { id: 'c', label: 'C', text: 'Vô số nghiệm' },
          { id: 'd', label: 'D', text: '0 nghiệm (vô nghiệm)' },
        ],
        hint: 'Xét dấu của biểu thức 5ˣ với mọi x ∈ ℝ.',
        correctOptionId: 'd',
        explanation: 'Vì 5ˣ > 0 với mọi x ∈ ℝ mà −2 < 0 nên phương trình 5ˣ = −2 vô nghiệm.',
      },
      {
        id: 'm11_l7_q5',
        topicTag: 'bpt_mu_co_so_nho_hon_1',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tập nghiệm của bất phương trình (1/3)^(x − 2) ≤ 9 là:',
        formula: '\\left(\\frac{1}{3}\\right)^{x - 2} \\le 9',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(-\\infty; 0]' },
          { id: 'b', label: 'B', text: '', formula: '[4; +\\infty)' },
          { id: 'c', label: 'C', text: '', formula: '[0; +\\infty)' },
          { id: 'd', label: 'D', text: '', formula: '(-\\infty; 4]' },
        ],
        hint: 'Viết 9 = (1/3)^(−2) và nhớ đảo chiều vì cơ số 0 < 1/3 < 1.',
        correctOptionId: 'c',
        explanation: '(1/3)^(x − 2) ≤ (1/3)^(−2). Vì 0 < 1/3 < 1 nên đảo chiều: x − 2 ≥ −2 ⇔ x ≥ 0. Tập nghiệm là [0; +∞).',
      },
      {
        id: 'm11_l7_q6',
        topicTag: 'pt_logarit_bac_hai',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tổng tất cả các nghiệm của phương trình log₃(x² − 2x) = 1 bằng:',
        formula: '\\log_3(x^2 - 2x) = 1',
        options: [
          { id: 'a', label: 'A', text: '', formula: '2' },
          { id: 'b', label: 'B', text: '', formula: '-2' },
          { id: 'c', label: 'C', text: '', formula: '3' },
          { id: 'd', label: 'D', text: '', formula: '-3' },
        ],
        hint: 'Giải x² − 2x = 3¹ rồi kiểm tra điều kiện x² − 2x > 0.',
        correctOptionId: 'a',
        explanation: 'Phương trình tương đương x² − 2x = 3 (tự động thỏa mãn x² − 2x = 3 > 0) ⇔ x² − 2x − 3 = 0 ⇔ x = −1 hoặc x = 3. Tổng các nghiệm là −1 + 3 = 2.',
      },
      {
        id: 'm11_l7_q7',
        topicTag: 'bpt_logarit_co_ban',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tập nghiệm của bất phương trình log₂(3x − 2) < 2 là:',
        formula: '\\log_2(3x - 2) < 2',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(-\\infty; 2)' },
          { id: 'b', label: 'B', text: '', formula: '\\left(\\frac{2}{3}; 2\\right)' },
          { id: 'c', label: 'C', text: '', formula: '\\left[\\frac{2}{3}; 2\\right)' },
          { id: 'd', label: 'D', text: '', formula: '(2; +\\infty)' },
        ],
        hint: 'Kết hợp điều kiện 3x − 2 > 0 với 3x − 2 < 2².',
        correctOptionId: 'b',
        explanation: 'Vì cơ số 2 > 1, bất phương trình tương đương 0 < 3x − 2 < 2² ⇔ 2 < 3x < 6 ⇔ 2/3 < x < 2. Tập nghiệm là (2/3; 2).',
      },
      {
        id: 'm11_l7_q8',
        topicTag: 'pt_mu_dat_an_phu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tổng tất cả các nghiệm của phương trình 9ˣ − 4 · 3ˣ + 3 = 0 bằng:',
        formula: '9^x - 4 \\cdot 3^x + 3 = 0',
        options: [
          { id: 'a', label: 'A', text: '', formula: '4' },
          { id: 'b', label: 'B', text: '', formula: '3' },
          { id: 'c', label: 'C', text: '', formula: '2' },
          { id: 'd', label: 'D', text: '', formula: '1' },
        ],
        hint: 'Đặt t = 3ˣ > 0 để đưa về phương trình bậc hai t² − 4t + 3 = 0.',
        correctOptionId: 'd',
        explanation: 'Đặt t = 3ˣ > 0: t² − 4t + 3 = 0 ⇔ t = 1 hoặc t = 3. Suy ra 3ˣ = 1 (x = 0) hoặc 3ˣ = 3 (x = 1). Tổng các nghiệm là 0 + 1 = 1.',
      },
      {
        id: 'm11_l7_q9',
        topicTag: 'dem_nghiem_nguyen_bpt_log',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Có bao nhiêu số nguyên x thỏa mãn bất phương trình log_{1/2}(x² − 4x + 3) ≥ −3?',
        formula: '\\log_{\\frac{1}{2}}(x^2 - 4x + 3) \\ge -3',
        options: [
          { id: 'a', label: 'A', text: '3 số nguyên' },
          { id: 'b', label: 'B', text: '4 số nguyên' },
          { id: 'c', label: 'C', text: '5 số nguyên' },
          { id: 'd', label: 'D', text: '7 số nguyên' },
        ],
        hint: 'Chuyển về hệ bất phương trình 0 < x² − 4x + 3 ≤ (1/2)^(−3) = 8 rồi đếm các số nguyên x.',
        correctOptionId: 'b',
        explanation: 'Vì cơ số 0 < 1/2 < 1 nên bất phương trình tương đương 0 < x² − 4x + 3 ≤ (1/2)^(−3) = 8. Ta có x² − 4x + 3 > 0 ⇔ x < 1 hoặc x > 3; và x² − 4x − 5 ≤ 0 ⇔ −1 ≤ x ≤ 5. Giao hai miền là [−1; 1) ∪ (3; 5], chứa đúng 4 số nguyên: −1; 0; 4; 5.',
      },
      {
        id: 'm11_l7_q10',
        topicTag: 'tham_so_pt_mu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm tất cả các giá trị thực của tham số m để phương trình 4ˣ − 2^(x+1) + m = 0 có hai nghiệm thực phân biệt.',
        formula: '4^x - 2^{x+1} + m = 0',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'm < 1' },
          { id: 'b', label: 'B', text: '', formula: '0 \\le m < 1' },
          { id: 'c', label: 'C', text: '', formula: '0 < m < 1' },
          { id: 'd', label: 'D', text: '', formula: 'm > 0' },
        ],
        hint: 'Đặt t = 2ˣ > 0; phương trình ban đầu có 2 nghiệm thực phân biệt khi và chỉ khi t² − 2t + m = 0 có 2 nghiệm dương phân biệt.',
        correctOptionId: 'c',
        explanation: 'Đặt t = 2ˣ > 0, phương trình thành t² − 2t + m = 0. Để có 2 nghiệm x phân biệt thì phương trình theo t phải có 2 nghiệm dương phân biệt: Δ′ = 1 − m > 0, S = 2 > 0 và P = m > 0. Suy ra 0 < m < 1.',
      },
    ],
  },

  // BÀI 8
  {
    id: 'math11_l8',
    grade: 11,
    semester: 2,
    chapterTitle: 'Chương VII: Quan hệ Vuông góc',
    lessonNumber: 8,
    title: 'Quan hệ Vuông góc, Góc nhị diện và Khoảng cách Không gian',
    estimatedMins: 28,
    rewardXp: 85,
    rewardGold: 45,
    objectives: [
      'Xác định góc giữa hai đường thẳng, chứng minh đường thẳng vuông góc mặt phẳng và vận dụng định lý ba đường vuông góc.',
      'Tính được góc giữa đường thẳng và mặt phẳng, góc nhị diện (góc giữa hai mặt phẳng) và chứng minh hai mặt phẳng vuông góc.',
      'Tính thành thạo khoảng cách từ điểm đến mặt phẳng, khoảng cách song song và khoảng cách giữa hai đường thẳng chéo nhau.',
    ],
    markdownContent: `## I. Đường thẳng Vuông góc với Đường thẳng và Mặt phẳng
- **Góc giữa hai đường thẳng $a$ và $b$:** Là góc giữa hai đường thẳng $a', b'$ cùng đi qua một điểm $O$ và lần lượt song song (hoặc trùng) với $a, b$. Luôn có $0^\\circ \\le (a, b) \\le 90^\\circ$. Hai đường thẳng vuông góc khi $(a, b) = 90^\\circ$.
- **Điều kiện $d \\perp (P)$:** Đường thẳng $d$ vuông góc với **hai đường thẳng cắt nhau** nằm trong $(P)$. Khi $d \\perp (P)$ thì $d$ vuông góc với **mọi** đường thẳng nằm trong $(P)$.
- **Định lý ba đường vuông góc:** Cho $a \\subset (P)$ và $b \\not\\subset (P)$ không vuông góc với $(P)$, gọi $b'$ là hình chiếu vuông góc của $b$ lên $(P)$. Khi đó:
$$a \\perp b \\iff a \\perp b'$$
- **Góc giữa đường thẳng $d$ và mặt phẳng $(P)$:** Nếu $d \\perp (P)$ thì góc bằng $90^\\circ$; nếu không, đó là góc giữa $d$ và hình chiếu vuông góc $d'$ của $d$ trên $(P)$ (thuộc $[0^\\circ; 90^\\circ]$).

## II. Hai Mặt phẳng Vuông góc và Góc nhị diện
- **Góc nhị diện $[P, d, Q]$:** Lấy điểm $O \\in d$, kẻ tia $Ox \\subset (P)$ vuông góc $d$ và tia $Oy \\subset (Q)$ vuông góc $d$; góc $\\widehat{xOy} \\in [0^\\circ; 180^\\circ]$ là **góc phẳng nhị diện**. Góc giữa hai mặt phẳng $(P), (Q)$ luôn thuộc $[0^\\circ; 90^\\circ]$.
- **Hai mặt phẳng vuông góc:**
  - *Dấu hiệu:* $(P) \\perp (Q)$ khi và chỉ khi mặt phẳng này chứa một đường thẳng vuông góc với mặt phẳng kia.
  - *Tính chất:* Nếu $(P) \\perp (Q)$ theo giao tuyến $d$, thì mọi đường thẳng $a \\subset (P)$ vuông góc với $d$ đều vuông góc với $(Q)$.
- **Các khối đa diện đặc biệt:** Hình lăng trụ đứng có cạnh bên vuông góc đáy; hình hộp chữ nhật, hình lập phương có các mặt đôi một vuông góc; hình chóp đều có đáy là đa giác đều và chân đường cao trùng tâm đáy.

## III. Khoảng cách trong Không gian
- **Khoảng cách từ điểm $M$ đến $(P)$:** $d(M, (P)) = MH$ với $H$ là hình chiếu vuông góc của $M$ trên $(P)$.
- **Khoảng cách song song:**
  - Nếu $a \\parallel (P)$ thì $d(a, (P)) = d(M, (P))$ với $M \\in a$ bất kỳ.
  - Nếu $(P) \\parallel (Q)$ thì $d((P), (Q)) = d(M, (Q))$ với $M \\in (P)$ bất kỳ.
- **Khoảng cách giữa hai đường thẳng chéo nhau $a, b$:** Là độ dài đoạn vuông góc chung của $a$ và $b$. Cách tính phổ biến nhất là dựng mặt phẳng $(P)$ chứa $b$ và song song với $a$, khi đó:
$$d(a, b) = d(a, (P)) = d(M, (P)) \\quad (M \\in a)$$

> **Lưu ý lỗi sai thường gặp:** Góc giữa hai đường thẳng hoặc giữa đường thẳng và mặt phẳng **không bao giờ vượt quá $90^\\circ$**, còn góc phẳng nhị diện có thể nhận giá trị từ $0^\\circ$ đến $180^\\circ$. Khi kẻ đường cao $AH$ để tính khoảng cách từ chân đường vuông góc $A$ đến mặt bên $(SBD)$, cần dựng đúng qua $2$ bước: kẻ $AO \\perp BD$, sau đó kẻ $AH \\perp SO$.`,
    examples: [
      {
        id: 'ex_m11_8_1',
        title: 'Ví dụ 1: Chứng minh đường vuông góc mặt và tính góc đường – mặt',
        problemMd: 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, tam giác $ABC$ vuông tại $B$, $SA = a\\sqrt{3}$ và $AB = a$. Chứng minh $BC \\perp (SAB)$ và tính góc giữa $SB$ và $(ABC)$.',
        solutionMd: `1. Ta có $BC \\perp AB$ (do $\\triangle ABC$ vuông tại $B$) và $BC \\perp SA$ (do $SA \\perp (ABC)$). Vì $AB, SA$ cắt nhau tại $A$ và cùng nằm trong $(SAB)$ nên $BC \\perp (SAB)$.
2. Vì $SA \\perp (ABC)$ nên hình chiếu vuông góc của $SB$ lên $(ABC)$ là $AB$. Do đó góc giữa $SB$ và $(ABC)$ là $\\widehat{SBA}$.
Xét $\\triangle SAB$ vuông tại $A$:
$$\\tan\\widehat{SBA} = \\frac{SA}{AB} = \\frac{a\\sqrt{3}}{a} = \\sqrt{3} \\implies \\widehat{SBA} = 60^\\circ$$`,
      },
      {
        id: 'ex_m11_8_2',
        title: 'Ví dụ 2: Xác định và tính góc nhị diện trong hình chóp',
        problemMd: 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a$. Tính số đo góc nhị diện $[S, BC, A]$.',
        solutionMd: `1. Ta có $BC \\perp AB$ (hình vuông $ABCD$) và $BC \\perp SA$ ($SA \\perp (ABCD)$), suy ra $BC \\perp (SAB)$, kéo theo $BC \\perp SB$.
2. Trên hai nửa mặt phẳng bờ $BC$, ta có $BS \\perp BC$ và $BA \\perp BC$, nên góc phẳng nhị diện $[S, BC, A]$ là $\\widehat{SBA}$.
3. Tam giác $SAB$ vuông cân tại $A$ ($SA = AB = a$), do đó $\\widehat{SBA} = 45^\\circ$.`,
      },
      {
        id: 'ex_m11_8_3',
        title: 'Ví dụ 3: Tính khoảng cách từ chân đường cao đến mặt phẳng chéo',
        problemMd: 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$. Tính khoảng cách từ $A$ đến mặt phẳng $(SBD)$.',
        solutionMd: `1. Gọi $O = AC \\cap BD$. Ta có $BD \\perp AC$ và $BD \\perp SA \\Rightarrow BD \\perp (SAC)$.
2. Trong $(SAC)$, kẻ $AH \\perp SO$ ($H \\in SO$). Vì $BD \\perp (SAC)$ và $AH \\subset (SAC)$ nên $AH \\perp BD$. Suy ra $AH \\perp (SBD)$, tức $d(A, (SBD)) = AH$.
3. Trong $\\triangle SAO$ vuông tại $A$ có $AO = \\frac{a\\sqrt{2}}{2}$ và $SA = a\\sqrt{3}$:
$$\\frac{1}{AH^2} = \\frac{1}{SA^2} + \\frac{1}{AO^2} = \\frac{1}{3a^2} + \\frac{2}{a^2} = \\frac{7}{3a^2} \\implies AH = \\frac{a\\sqrt{21}}{7}$$`,
      },
    ],
    exercises: [
      {
        id: 'm11_l8_q1',
        topicTag: 'goc_hai_duong_thang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong không gian, góc giữa hai đường thẳng bất kỳ luôn thuộc đoạn nào sau đây?',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[0^\\circ; 90^\\circ]' },
          { id: 'b', label: 'B', text: '', formula: '[0^\\circ; 180^\\circ]' },
          { id: 'c', label: 'C', text: '', formula: '(0^\\circ; 90^\\circ)' },
          { id: 'd', label: 'D', text: '', formula: '[90^\\circ; 180^\\circ]' },
        ],
        hint: 'Góc giữa hai đường thẳng không bao giờ là góc tù.',
        correctOptionId: 'a',
        explanation: 'Theo định nghĩa, góc giữa hai đường thẳng trong không gian luôn thuộc đoạn [0°; 90°].',
      },
      {
        id: 'm11_l8_q2',
        topicTag: 'dieu_kien_dt_vuong_goc_mp',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Đường thẳng d vuông góc với mặt phẳng (P) khi và chỉ khi:',
        options: [
          { id: 'a', label: 'A', text: 'd vuông góc với hai đường thẳng song song nằm trong (P)' },
          { id: 'b', label: 'B', text: 'd vuông góc với hai đường thẳng cắt nhau nằm trong (P)' },
          { id: 'c', label: 'C', text: 'd vuông góc với một đường thẳng bất kỳ nằm trong (P)' },
          { id: 'd', label: 'D', text: 'd cắt mặt phẳng (P) tại một điểm duy nhất' },
        ],
        hint: 'Nhớ định lý điều kiện cần và đủ để đường thẳng vuông góc mặt phẳng.',
        correctOptionId: 'b',
        explanation: 'Đường thẳng d vuông góc với (P) khi và chỉ khi d vuông góc với hai đường thẳng cắt nhau nằm trong (P).',
      },
      {
        id: 'm11_l8_q3',
        topicTag: 'goc_trong_hinh_lap_phuong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hình lập phương ABCD.A′B′C′D′. Góc giữa hai đường thẳng AB và A′D′ bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '30^\\circ' },
          { id: 'b', label: 'B', text: '', formula: '45^\\circ' },
          { id: 'c', label: 'C', text: '', formula: '90^\\circ' },
          { id: 'd', label: 'D', text: '', formula: '60^\\circ' },
        ],
        hint: 'Đưa về hai đường thẳng cắt nhau nhờ A′D′ ∥ AD.',
        correctOptionId: 'c',
        explanation: 'Vì A′D′ ∥ AD nên (AB, A′D′) = (AB, AD) = 90° (do ABCD là hình vuông).',
      },
      {
        id: 'm11_l8_q4',
        topicTag: 'khoang_cach_tu_dinh',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hình chóp S.ABC có cạnh bên SA vuông góc với mặt phẳng đáy (ABC). Khoảng cách từ điểm S đến mặt phẳng (ABC) bằng độ dài đoạn thẳng nào?',
        options: [
          { id: 'a', label: 'A', text: 'SB' },
          { id: 'b', label: 'B', text: 'SC' },
          { id: 'c', label: 'C', text: 'AB' },
          { id: 'd', label: 'D', text: 'SA' },
        ],
        hint: 'Chân đường vuông góc hạ từ S xuống (ABC) chính là điểm A.',
        correctOptionId: 'd',
        explanation: 'Vì SA ⊥ (ABC) tại A nên A là hình chiếu vuông góc của S trên (ABC). Do đó d(S, (ABC)) = SA.',
      },
      {
        id: 'm11_l8_q5',
        topicTag: 'goc_hai_duong_cheo_lap_phuong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình lập phương ABCD.A′B′C′D′. Góc giữa hai đường thẳng chéo nhau AC và B′D′ bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '45^\\circ' },
          { id: 'b', label: 'B', text: '', formula: '90^\\circ' },
          { id: 'c', label: 'C', text: '', formula: '60^\\circ' },
          { id: 'd', label: 'D', text: '', formula: '30^\\circ' },
        ],
        hint: 'Thay B′D′ bằng đường thẳng song song BD nằm trên mặt đáy (ABCD).',
        correctOptionId: 'b',
        explanation: 'Ta có B′D′ ∥ BD nên (AC, B′D′) = (AC, BD). Trong hình vuông ABCD, hai đường chéo AC và BD vuông góc nhau nên góc bằng 90°.',
      },
      {
        id: 'm11_l8_q6',
        topicTag: 'goc_duong_thang_mat_phang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình chóp S.ABC có SA ⊥ (ABC), SA = a và tam giác ABC đều cạnh a. Góc giữa đường thẳng SB và mặt phẳng (ABC) bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '45^\\circ' },
          { id: 'b', label: 'B', text: '', formula: '30^\\circ' },
          { id: 'c', label: 'C', text: '', formula: '60^\\circ' },
          { id: 'd', label: 'D', text: '', formula: '90^\\circ' },
        ],
        hint: 'Hình chiếu vuông góc của SB trên (ABC) là AB; xét tam giác vuông SAB.',
        correctOptionId: 'a',
        explanation: 'Vì SA ⊥ (ABC) nên góc giữa SB và (ABC) là góc ∠SBA. Trong tam giác vuông SAB có SA = AB = a nên tan(∠SBA) = 1 ⇒ ∠SBA = 45°.',
      },
      {
        id: 'm11_l8_q7',
        topicTag: 'hai_mat_phang_vuong_goc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình chóp S.ABCD có đáy ABCD là hình chữ nhật và SA ⊥ (ABCD). Khẳng định nào sau đây ĐÚNG?',
        options: [
          { id: 'a', label: 'A', text: '(SBD) ⊥ (SAC)' },
          { id: 'b', label: 'B', text: '(SBC) ⊥ (SCD)' },
          { id: 'c', label: 'C', text: '(SBC) ⊥ (SAB)' },
          { id: 'd', label: 'D', text: '(SBD) ⊥ (ABCD)' },
        ],
        hint: 'Chứng minh cạnh BC vuông góc với mặt phẳng (SAB).',
        correctOptionId: 'c',
        explanation: 'Vì ABCD là hình chữ nhật nên BC ⊥ AB; lại có BC ⊥ SA (do SA ⊥ (ABCD)). Suy ra BC ⊥ (SAB). Mà BC ⊂ (SBC) nên (SBC) ⊥ (SAB).',
      },
      {
        id: 'm11_l8_q8',
        topicTag: 'khoang_cach_hai_mp_song_song',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình lập phương ABCD.A′B′C′D′ có cạnh bằng a. Khoảng cách giữa hai mặt phẳng (ABCD) và (A′B′C′D′) bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'a\\sqrt{2}' },
          { id: 'b', label: 'B', text: '', formula: 'a\\sqrt{3}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{a}{2}' },
          { id: 'd', label: 'D', text: '', formula: 'a' },
        ],
        hint: 'Cạnh bên AA′ vuông góc với cả hai mặt đáy song song.',
        correctOptionId: 'd',
        explanation: 'Vì AA′ ⊥ (ABCD) và hai mặt đáy song song nhau nên d((ABCD), (A′B′C′D′)) = AA′ = a.',
      },
      {
        id: 'm11_l8_q9',
        topicTag: 'duong_cao_hinh_chop_deu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho hình chóp tứ giác đều S.ABCD có cạnh đáy bằng a và cạnh bên bằng a√2. Khoảng cách từ đỉnh S đến mặt phẳng đáy (ABCD) bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{a\\sqrt{2}}{2}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{a\\sqrt{6}}{2}' },
          { id: 'c', label: 'C', text: '', formula: 'a\\sqrt{3}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{a\\sqrt{3}}{2}' },
        ],
        hint: 'Gọi O là tâm hình vuông ABCD thì SO ⊥ (ABCD). Tính OA = a√2/2 rồi dùng Pythagore trong tam giác vuông SOA.',
        correctOptionId: 'b',
        explanation: 'Trong hình chóp tứ giác đều S.ABCD, đường cao SO vuông góc với đáy tại tâm O của hình vuông ABCD. Ta có OA = AC/2 = a√2/2. Do đó SO = √(SA² − OA²) = √(2a² − a²/2) = √(3a²/2) = a√6/2.',
      },
      {
        id: 'm11_l8_q10',
        topicTag: 'khoang_cach_hai_dt_cheo_nhau',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a, SA ⊥ (ABCD) và SA = a. Khoảng cách giữa hai đường thẳng chéo nhau SB và CD bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'a' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{a\\sqrt{2}}{2}' },
          { id: 'c', label: 'C', text: '', formula: 'a\\sqrt{2}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{a}{2}' },
        ],
        hint: 'Nhận xét CD ∥ (SAB), quy khoảng cách giữa SB và CD về khoảng cách từ điểm D đến mặt phẳng (SAB).',
        correctOptionId: 'a',
        explanation: 'Vì CD ∥ AB và AB ⊂ (SAB) nên CD ∥ (SAB). Suy ra d(SB, CD) = d(CD, (SAB)) = d(D, (SAB)). Lại có AD ⊥ AB và AD ⊥ SA nên AD ⊥ (SAB). Vậy d(D, (SAB)) = AD = a.',
      },
    ],
  },

  // BÀI 9
  {
    id: 'math11_l9',
    grade: 11,
    semester: 2,
    chapterTitle: 'Chương IX: Đạo hàm',
    lessonNumber: 9,
    title: 'Quy tắc tính Đạo hàm, Phương trình Tiếp tuyến và Đạo hàm cấp hai',
    estimatedMins: 26,
    rewardXp: 80,
    rewardGold: 40,
    objectives: [
      'Hiểu định nghĩa đạo hàm, ý nghĩa hình học (hệ số góc tiếp tuyến) và ý nghĩa vật lý (vận tốc, gia tốc tức thời).',
      'Thuộc bảng đạo hàm các hàm số sơ cấp cơ bản và vận dụng chính xác quy tắc tính đạo hàm tổng, hiệu, tích, thương, hàm hợp.',
      'Viết được phương trình tiếp tuyến của đồ thị hàm số tại một điểm hoặc theo hệ số góc cho trước, và tính đạo hàm cấp hai.',
    ],
    markdownContent: `## I. Khái niệm và Bảng Đạo hàm các Hàm số Sơ cấp Cơ bản
- **Định nghĩa:** Đạo hàm của $y = f(x)$ tại $x_0$ là giới hạn (nếu tồn tại hữu hạn):
$$f'(x_0) = \\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0}$$
- **Ý nghĩa:**
  - *Hình học:* $f'(x_0)$ là **hệ số góc của tiếp tuyến** với đồ thị $(C): y = f(x)$ tại tiếp điểm $M_0(x_0; f(x_0))$.
  - *Vật lý:* Với phương trình chuyển động $s = s(t)$, vận tốc tức thời là $v(t) = s'(t)$ và gia tốc tức thời là $a(t) = v'(t) = s''(t)$.
- **Bảng đạo hàm sơ cấp cơ bản:**
$$(c)' = 0, \\qquad (x^n)' = n x^{n-1}, \\qquad (\\sqrt{x})' = \\frac{1}{2\\sqrt{x}} \\;(x > 0)$$
$$(\\sin x)' = \\cos x, \\qquad (\\cos x)' = -\\sin x, \\qquad (\\tan x)' = \\frac{1}{\\cos^2 x}, \\qquad (\\cot x)' = -\\frac{1}{\\sin^2 x}$$
$$(e^x)' = e^x, \\qquad (a^x)' = a^x \\ln a, \\qquad (\\ln x)' = \\frac{1}{x}, \\qquad (\\log_a x)' = \\frac{1}{x \\ln a}$$

## II. Các Quy tắc tính Đạo hàm và Đạo hàm Hàm hợp
- **Tổng, hiệu, tích, thương:**
$$(u \\pm v)' = u' \\pm v', \\qquad (uv)' = u'v + uv', \\qquad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$$
  - Công thức nhanh cho hàm phân thức bậc nhất:
$$\\left(\\frac{ax + b}{cx + d}\\right)' = \\frac{ad - bc}{(cx + d)^2}$$
- **Đạo hàm hàm số hợp:** Nếu $y = f(u)$ và $u = u(x)$ thì:
$$y'_x = f'(u) \\cdot u'(x)$$
  - Ví dụ: $(u^n)' = n u^{n-1} \\cdot u'$; $\\quad (\\sin u)' = u' \\cos u$; $\\quad (e^u)' = u' e^u$; $\\quad (\\ln u)' = \\frac{u'}{u}$.

## III. Phương trình Tiếp tuyến và Đạo hàm cấp hai
- **Phương trình tiếp tuyến** của đồ thị $y = f(x)$ tại tiếp điểm $M_0(x_0; y_0)$ (với $y_0 = f(x_0)$):
$$y - y_0 = f'(x_0)(x - x_0) \\iff y = f'(x_0)(x - x_0) + y_0$$
- **Đạo hàm cấp hai:** $f''(x) = [f'(x)]'$ là đạo hàm của đạo hàm cấp một.

> **Lưu ý lỗi sai thường gặp:** Rất nhiều học sinh quên nhân thêm $u'(x)$ khi lấy đạo hàm của hàm hợp (ví dụ viết nhầm $(\\sin 3x)' = \\cos 3x$ thay vì $3\\cos 3x$), hoặc nhầm dấu trong $(\\cos x)' = -\\sin x$ và $(\\cot x)' = -\\frac{1}{\\sin^2 x}$. Khi viết tiếp tuyến song song với đường thẳng $d: y = kx + b$, cần kiểm tra điều kiện tiếp tuyến không trùng với $d$.`,
    examples: [
      {
        id: 'ex_m11_9_1',
        title: 'Ví dụ 1: Tính đạo hàm hàm đa thức và phân thức bậc nhất',
        problemMd: 'Tính đạo hàm của các hàm số $y = x^4 - 3x^2 + 5x - 7$ và $y = \\frac{2x + 1}{x - 3}$ ($x \\neq 3$).',
        solutionMd: `1. Với $y = x^4 - 3x^2 + 5x - 7$:
$$y' = 4x^3 - 6x + 5$$
2. Với $y = \\frac{2x + 1}{x - 3}$, áp dụng công thức $\\left(\\frac{ax+b}{cx+d}\\right)' = \\frac{ad - bc}{(cx+d)^2}$:
$$y' = \\frac{2 \\cdot (-3) - 1 \\cdot 1}{(x - 3)^2} = \\frac{-7}{(x - 3)^2}$$`,
      },
      {
        id: 'ex_m11_9_2',
        title: 'Ví dụ 2: Tính đạo hàm của hàm số hợp',
        problemMd: 'Tính đạo hàm của hai hàm số $y = \\sin(3x - 1)$ và $y = e^{x^2 + 1}$.',
        solutionMd: `1. Đặt $u = 3x - 1 \\Rightarrow u' = 3$:
$$y' = (3x - 1)' \\cdot \\cos(3x - 1) = 3\\cos(3x - 1)$$
2. Đặt $u = x^2 + 1 \\Rightarrow u' = 2x$:
$$y' = (x^2 + 1)' \\cdot e^{x^2 + 1} = 2x \\cdot e^{x^2 + 1}$$`,
      },
      {
        id: 'ex_m11_9_3',
        title: 'Ví dụ 3: Viết phương trình tiếp tuyến và tính đạo hàm cấp hai',
        problemMd: `Cho đồ thị $(C): y = x^3 - 3x + 2$. Viết phương trình tiếp tuyến của $(C)$ tại điểm $M(2; 4)$ và tính $y''(2)$.`,
        solutionMd: `1. Tính đạo hàm cấp một: $y' = 3x^2 - 3$.
Hệ số góc tiếp tuyến tại $x_0 = 2$: $k = y'(2) = 3 \\cdot 2^2 - 3 = 9$.
2. Phương trình tiếp tuyến tại $M(2; 4)$:
$$y - 4 = 9(x - 2) \\iff y = 9x - 14$$
3. Đạo hàm cấp hai: $y'' = (3x^2 - 3)' = 6x \\implies y''(2) = 6 \\cdot 2 = 12$.`,
      },
    ],
    exercises: [
      {
        id: 'm11_l9_q1',
        topicTag: 'dao_ham_da_thuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Đạo hàm của hàm số y = x⁵ − 2x³ + 4x − 1 là:',
        formula: 'y = x^5 - 2x^3 + 4x - 1',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y\' = 5x^4 - 6x^2 + 4' },
          { id: 'b', label: 'B', text: '', formula: 'y\' = 5x^4 - 6x^2 + 4x' },
          { id: 'c', label: 'C', text: '', formula: 'y\' = 5x^4 - 2x^2 + 4' },
          { id: 'd', label: 'D', text: '', formula: 'y\' = 4x^4 - 6x^2 + 4' },
        ],
        hint: 'Áp dụng công thức (xⁿ)′ = n x^(n−1) và đạo hàm hằng số bằng 0.',
        correctOptionId: 'a',
        explanation: 'y′ = 5x⁴ − 2(3x²) + 4(1) − 0 = 5x⁴ − 6x² + 4.',
      },
      {
        id: 'm11_l9_q2',
        topicTag: 'dao_ham_luong_giac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Đạo hàm của hàm số y = cos x trên ℝ là:',
        formula: '(\\cos x)\' = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\sin x' },
          { id: 'b', label: 'B', text: '', formula: '-\\cos x' },
          { id: 'c', label: 'C', text: '', formula: '-\\sin x' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{1}{\\cos^2 x}' },
        ],
        hint: 'Tra bảng đạo hàm các hàm số lượng giác cơ bản và chú ý dấu trừ.',
        correctOptionId: 'c',
        explanation: 'Theo bảng đạo hàm cơ bản: (cos x)′ = −sin x.',
      },
      {
        id: 'm11_l9_q3',
        topicTag: 'dao_ham_ln',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trên khoảng (0; +∞), đạo hàm của hàm số y = ln x là:',
        formula: '(\\ln x)\' = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'e^x' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{1}{x}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{1}{x \\ln 10}' },
          { id: 'd', label: 'D', text: '', formula: '-\\frac{1}{x^2}' },
        ],
        hint: 'Nhớ công thức đạo hàm của lôgarit tự nhiên ln x.',
        correctOptionId: 'b',
        explanation: 'Đạo hàm của hàm số y = ln x trên (0; +∞) là y′ = 1/x.',
      },
      {
        id: 'm11_l9_q4',
        topicTag: 'y_nghia_hinh_hoc_dao_ham',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Về mặt hình học, đạo hàm f′(x_0) của hàm số y = f(x) tại điểm x_0 biểu thị đại lượng nào?',
        options: [
          { id: 'a', label: 'A', text: 'Tung độ của điểm M_0(x_0; f(x_0)) trên đồ thị' },
          { id: 'b', label: 'B', text: 'Góc tạo bởi tiếp tuyến với trục tung Oy' },
          { id: 'c', label: 'C', text: 'Khoảng cách từ gốc tọa độ đến tiếp tuyến' },
          { id: 'd', label: 'D', text: 'Hệ số góc của tiếp tuyến với đồ thị hàm số tại điểm M_0(x_0; f(x_0))' },
        ],
        hint: 'Nhớ mối liên hệ giữa f′(x_0) và phương trình tiếp tuyến y − y_0 = f′(x_0)(x − x_0).',
        correctOptionId: 'd',
        explanation: 'f′(x_0) chính là hệ số góc của tiếp tuyến với đồ thị hàm số y = f(x) tại tiếp điểm M_0(x_0; f(x_0)).',
      },
      {
        id: 'm11_l9_q5',
        topicTag: 'dao_ham_phan_thuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Đạo hàm của hàm số y = (3x − 2)/(x + 1) (với x ≠ −1) là:',
        formula: 'y = \\frac{3x - 2}{x + 1}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y\' = \\frac{1}{(x + 1)^2}' },
          { id: 'b', label: 'B', text: '', formula: 'y\' = \\frac{5}{(x + 1)^2}' },
          { id: 'c', label: 'C', text: '', formula: 'y\' = \\frac{-5}{(x + 1)^2}' },
          { id: 'd', label: 'D', text: '', formula: 'y\' = \\frac{3}{(x + 1)^2}' },
        ],
        hint: 'Dùng công thức nhanh (ad − bc)/(cx + d)² với a = 3, b = −2, c = 1, d = 1.',
        correctOptionId: 'b',
        explanation: 'y′ = [3·1 − (−2)·1]/(x + 1)² = (3 + 2)/(x + 1)² = 5/(x + 1)².',
      },
      {
        id: 'm11_l9_q6',
        topicTag: 'dao_ham_can_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Đạo hàm của hàm số y = √(2x² + 1) là:',
        formula: 'y = \\sqrt{2x^2 + 1}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y\' = \\frac{2x}{\\sqrt{2x^2 + 1}}' },
          { id: 'b', label: 'B', text: '', formula: 'y\' = \\frac{4x}{\\sqrt{2x^2 + 1}}' },
          { id: 'c', label: 'C', text: '', formula: 'y\' = \\frac{1}{2\\sqrt{2x^2 + 1}}' },
          { id: 'd', label: 'D', text: '', formula: 'y\' = \\frac{x}{\\sqrt{2x^2 + 1}}' },
        ],
        hint: 'Áp dụng công thức (√u)′ = u′/(2√u) với u = 2x² + 1.',
        correctOptionId: 'a',
        explanation: 'y′ = (2x² + 1)′ / (2√(2x² + 1)) = 4x / (2√(2x² + 1)) = 2x / √(2x² + 1).',
      },
      {
        id: 'm11_l9_q7',
        topicTag: 'dao_ham_mu_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Đạo hàm của hàm số y = 2^(3x) là:',
        formula: 'y = 2^{3x}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y\' = 2^{3x} \\ln 2' },
          { id: 'b', label: 'B', text: '', formula: 'y\' = 3x \\cdot 2^{3x - 1}' },
          { id: 'c', label: 'C', text: '', formula: 'y\' = 3 \\cdot 2^{3x} \\ln 2' },
          { id: 'd', label: 'D', text: '', formula: 'y\' = \\frac{3 \\cdot 2^{3x}}{\\ln 2}' },
        ],
        hint: 'Áp dụng quy tắc đạo hàm hàm hợp (a^u)′ = u′ · a^u · ln a.',
        correctOptionId: 'c',
        explanation: 'Với u = 3x có u′ = 3, do đó (2^(3x))′ = 3 · 2^(3x) · ln 2.',
      },
      {
        id: 'm11_l9_q8',
        topicTag: 'pt_tiep_tuyen_tai_diem',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Phương trình tiếp tuyến của đồ thị hàm số y = x² − 4x + 5 tại điểm có hoành độ x_0 = 3 là:',
        formula: 'y = x^2 - 4x + 5, \\quad x_0 = 3',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y = 2x + 4' },
          { id: 'b', label: 'B', text: '', formula: 'y = 2x - 2' },
          { id: 'c', label: 'C', text: '', formula: 'y = 6x - 16' },
          { id: 'd', label: 'D', text: '', formula: 'y = 2x - 4' },
        ],
        hint: 'Tính y_0 = f(3) và hệ số góc k = f′(3), rồi thay vào y − y_0 = k(x − x_0).',
        correctOptionId: 'd',
        explanation: 'Ta có y_0 = 3² − 4(3) + 5 = 2; y′ = 2x − 4 ⇒ y′(3) = 2. Phương trình tiếp tuyến là y − 2 = 2(x − 3) ⇔ y = 2x − 4.',
      },
      {
        id: 'm11_l9_q9',
        topicTag: 'dao_ham_cap_hai_vat_ly',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Một chất điểm chuyển động thẳng có phương trình s(t) = t³ − 6t² + 9t + 2 (t tính bằng giây, s tính bằng mét). Gia tốc tức thời của chất điểm tại thời điểm t > 2 mà vận tốc bằng 0 là:',
        formula: 's(t) = t^3 - 6t^2 + 9t + 2',
        options: [
          { id: 'a', label: 'A', text: '', formula: '3\\text{ m/s}^2' },
          { id: 'b', label: 'B', text: '', formula: '6\\text{ m/s}^2' },
          { id: 'c', label: 'C', text: '', formula: '9\\text{ m/s}^2' },
          { id: 'd', label: 'D', text: '', formula: '12\\text{ m/s}^2' },
        ],
        hint: 'Giải v(t) = s′(t) = 0 để chọn nghiệm t > 2, sau đó tính a(t) = s″(t) tại t đó.',
        correctOptionId: 'b',
        explanation: 'Vận tốc v(t) = s′(t) = 3t² − 12t + 9 = 3(t − 1)(t − 3). Cho v(t) = 0 với t > 2 ta được t = 3 s. Gia tốc a(t) = s″(t) = 6t − 12 ⇒ a(3) = 6(3) − 12 = 6 m/s².',
      },
      {
        id: 'm11_l9_q10',
        topicTag: 'tiep_tuyen_song_song',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Phương trình các tiếp tuyến của đồ thị (C): y = (x + 2)/(x − 1) biết tiếp tuyến song song với đường thẳng d: y = −3x + 5 là:',
        formula: '(C): y = \\frac{x + 2}{x - 1}, \\quad d: y = -3x + 5',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y = -3x + 10 \\text{ và } y = -3x - 2' },
          { id: 'b', label: 'B', text: '', formula: 'y = -3x + 10 \\text{ và } y = -3x + 2' },
          { id: 'c', label: 'C', text: '', formula: 'y = -3x - 10 \\text{ và } y = -3x - 2' },
          { id: 'd', label: 'D', text: '', formula: '\\text{Chỉ có } y = -3x + 10' },
        ],
        hint: 'Giải phương trình y′(x_0) = −3 để tìm hai hoành độ tiếp điểm x_0, sau đó lập phương trình từng tiếp tuyến.',
        correctOptionId: 'a',
        explanation: 'Ta có y′ = −3/(x − 1)². Tiếp tuyến song song d nên y′(x_0) = −3 ⇔ (x_0 − 1)² = 1 ⇔ x_0 = 2 hoặc x_0 = 0. Với x_0 = 2 ⇒ y_0 = 4 ⇒ y = −3(x − 2) + 4 = −3x + 10. Với x_0 = 0 ⇒ y_0 = −2 ⇒ y = −3(x − 0) − 2 = −3x − 2. Cả hai đều không trùng d nên đều thỏa mãn.',
      },
    ],
  },

  // BÀI 10
  {
    id: 'math11_l10',
    grade: 11,
    semester: 2,
    chapterTitle: 'Chương VIII: Xác suất nâng cao',
    lessonNumber: 10,
    title: 'Biến cố Giao, Xung khắc, Độc lập và Quy tắc Cộng – Nhân Xác suất',
    estimatedMins: 24,
    rewardXp: 75,
    rewardGold: 40,
    objectives: [
      'Phân biệt chính xác biến cố giao, biến cố hợp, hai biến cố xung khắc và hai biến cố độc lập.',
      'Vận dụng thành thạo quy tắc cộng xác suất (trường hợp xung khắc và trường hợp tổng quát) cùng quy tắc nhân cho hai biến cố độc lập.',
      'Giải quyết các bài toán xác suất thực tiễn gồm bài toán "ít nhất một", bài toán "đúng một" và kết hợp tổ hợp với quy tắc xác suất.',
    ],
    markdownContent: `## I. Biến cố Hợp, Biến cố Giao và Biến cố Xung khắc
Cho hai biến cố $A$ và $B$ gắn với cùng một phép thử:
- **Biến cố hợp $A \\cup B$:** Xảy ra khi có **ít nhất một** trong hai biến cố $A$ hoặc $B$ xảy ra.
- **Biến cố giao $A \\cap B$ (hay $AB$):** Xảy ra khi **cả hai** biến cố $A$ và $B$ cùng đồng thời xảy ra.
- **Hai biến cố xung khắc:** $A$ và $B$ xung khắc khi chúng **không thể đồng thời xảy ra**, tức $A \\cap B = \\emptyset$.

## II. Quy tắc Cộng Xác suất
- **Trường hợp hai biến cố xung khắc** ($A \\cap B = \\emptyset$):
$$P(A \\cup B) = P(A) + P(B)$$
- **Trường hợp tổng quát** (với hai biến cố $A, B$ bất kỳ):
$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$
- **Biến cố đối:** Nếu $\\overline{A}$ là biến cố đối của $A$ thì $P(\\overline{A}) = 1 - P(A)$.

## III. Biến cố Độc lập và Quy tắc Nhân Xác suất
- **Hai biến cố độc lập:** $A$ và $B$ độc lập nếu việc xảy ra hay không xảy ra của biến cố này không làm ảnh hưởng đến xác suất xảy ra của biến cố kia.
- **Quy tắc nhân xác suất:** Nếu $A$ và $B$ là hai biến cố độc lập thì:
$$P(A \\cap B) = P(A) \\cdot P(B)$$
- Khi $A, B$ độc lập thì các cặp $(A, \\overline{B})$, $(\\overline{A}, B)$ và $(\\overline{A}, \\overline{B})$ cũng đôi một độc lập. Do đó:
  - Xác suất **ít nhất một** biến cố xảy ra: $P(A \\cup B) = 1 - P(\\overline{A}) \\cdot P(\\overline{B})$.
  - Xác suất **đúng một** trong hai biến cố xảy ra: $P(A)\\cdot P(\\overline{B}) + P(\\overline{A})\\cdot P(B)$.

> **Lưu ý lỗi sai thường gặp:** Không được nhầm lẫn giữa **xung khắc** ($A \\cap B = \\emptyset \\Rightarrow P(A \\cap B) = 0$) và **độc lập** ($P(A \\cap B) = P(A)\\cdot P(B)$). Trên thực tế, hai biến cố có xác suất dương mà xung khắc thì **không bao giờ** độc lập (vì $P(A)\\cdot P(B) > 0 \\neq 0$). Ngoài ra, khi hai biến cố không xung khắc, không được quên trừ đi $P(A \\cap B)$ trong công thức cộng.`,
    examples: [
      {
        id: 'ex_m11_10_1',
        title: 'Ví dụ 1: Vận dụng công thức cộng tổng quát khi gieo xúc xắc',
        problemMd: 'Gieo một con xúc xắc cân đối một lần. Gọi $A$: "Xuất hiện mặt chẵn", $B$: "Xuất hiện mặt chia hết cho 3". Tính $P(A \\cap B)$ và $P(A \\cup B)$.',
        solutionMd: `Không gian mẫu $\\Omega = \\{1, 2, 3, 4, 5, 6\\}$ có $n(\\Omega) = 6$.
- $A = \\{2, 4, 6\\} \\Rightarrow P(A) = \\frac{3}{6} = \\frac{1}{2}$.
- $B = \\{3, 6\\} \\Rightarrow P(B) = \\frac{2}{6} = \\frac{1}{3}$.
- $A \\cap B = \\{6\\} \\Rightarrow P(A \\cap B) = \\frac{1}{6}$.
Áp dụng công thức cộng xác suất tổng quát:
$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{6} = \\frac{2}{3}$$`,
      },
      {
        id: 'ex_m11_10_2',
        title: 'Ví dụ 2: Quy tắc nhân xác suất cho hai biến cố độc lập',
        problemMd: 'Hai xạ thủ bắn độc lập vào mục tiêu với xác suất trúng đích lần lượt là $0{,}7$ và $0{,}8$. Tính xác suất để: (a) cả hai cùng bắn trúng; (b) có ít nhất một người bắn trúng.',
        solutionMd: `Gọi $A, B$ lần lượt là biến cố người thứ nhất và người thứ hai bắn trúng ($A, B$ độc lập).
- (a) Xác suất cả hai cùng bắn trúng:
$$P(A \\cap B) = P(A) \\cdot P(B) = 0{,}7 \\cdot 0{,}8 = 0{,}56$$
- (b) Xác suất có ít nhất một người bắn trúng:
$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0{,}7 + 0{,}8 - 0{,}56 = 0{,}94$$
*(Hoặc dùng biến cố đối: $1 - P(\\overline{A})P(\\overline{B}) = 1 - 0{,}3 \\cdot 0{,}2 = 0{,}94$.)*`,
      },
      {
        id: 'ex_m11_10_3',
        title: 'Ví dụ 3: Quy tắc cộng cho hai biến cố xung khắc kết hợp tổ hợp',
        problemMd: 'Một hộp chứa $5$ viên bi đỏ và $4$ viên bi xanh. Lấy ngẫu nhiên đồng thời $2$ viên bi. Tính xác suất để $2$ viên bi lấy ra cùng màu.',
        solutionMd: `Số phần tử không gian mẫu: $n(\\Omega) = C_9^2 = 36$.
Gọi $A$: "Lấy được 2 bi đỏ", $B$: "Lấy được 2 bi xanh". Rõ ràng $A$ và $B$ xung khắc ($A \\cap B = \\emptyset$).
- $P(A) = \\frac{C_5^2}{36} = \\frac{10}{36}$; $\\quad P(B) = \\frac{C_4^2}{36} = \\frac{6}{36}$.
- Xác suất lấy được 2 viên bi cùng màu là:
$$P(A \\cup B) = P(A) + P(B) = \\frac{10}{36} + \\frac{6}{36} = \\frac{16}{36} = \\frac{4}{9}$$`,
      },
    ],
    exercises: [
      {
        id: 'm11_l10_q1',
        topicTag: 'dinh_nghia_xung_khac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Hai biến cố A và B được gọi là xung khắc với nhau khi và chỉ khi:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'A \\cup B = \\Omega' },
          { id: 'b', label: 'B', text: '', formula: 'A \\cap B = \\emptyset' },
          { id: 'c', label: 'C', text: '', formula: 'P(A \\cap B) = P(A) \\cdot P(B)' },
          { id: 'd', label: 'D', text: '', formula: 'P(A) = P(B)' },
        ],
        hint: 'Hai biến cố xung khắc là hai biến cố không thể đồng thời xảy ra.',
        correctOptionId: 'b',
        explanation: 'Hai biến cố A và B xung khắc khi và chỉ khi A ∩ B = ∅.',
      },
      {
        id: 'm11_l10_q2',
        topicTag: 'quy_tac_cong_xung_khac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hai biến cố xung khắc A và B với P(A) = 0,3 và P(B) = 0,45. Xác suất P(A ∪ B) bằng:',
        formula: 'P(A) = 0{,}3, \\; P(B) = 0{,}45 \\; (A \\cap B = \\emptyset)',
        options: [
          { id: 'a', label: 'A', text: '', formula: '0{,}75' },
          { id: 'b', label: 'B', text: '', formula: '0{,}135' },
          { id: 'c', label: 'C', text: '', formula: '0{,}615' },
          { id: 'd', label: 'D', text: '', formula: '0{,}15' },
        ],
        hint: 'Vì A và B xung khắc nên P(A ∪ B) = P(A) + P(B).',
        correctOptionId: 'a',
        explanation: 'Do A và B xung khắc: P(A ∪ B) = P(A) + P(B) = 0,3 + 0,45 = 0,75.',
      },
      {
        id: 'm11_l10_q3',
        topicTag: 'quy_tac_nhan_doc_lap',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hai biến cố độc lập A và B với P(A) = 0,6 và P(B) = 0,5. Xác suất P(A ∩ B) bằng:',
        formula: 'P(A) = 0{,}6, \\; P(B) = 0{,}5 \\text{ (độc lập)}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '1{,}1' },
          { id: 'b', label: 'B', text: '', formula: '0{,}1' },
          { id: 'c', label: 'C', text: '', formula: '0{,}3' },
          { id: 'd', label: 'D', text: '', formula: '0{,}8' },
        ],
        hint: 'Áp dụng quy tắc nhân cho hai biến cố độc lập P(A ∩ B) = P(A) · P(B).',
        correctOptionId: 'c',
        explanation: 'Vì A và B độc lập nên P(A ∩ B) = P(A) · P(B) = 0,6 · 0,5 = 0,3.',
      },
      {
        id: 'm11_l10_q4',
        topicTag: 'cong_thuc_cong_tong_quat',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Với hai biến cố A và B bất kỳ, công thức tính xác suất biến cố hợp P(A ∪ B) đúng là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'P(A \\cup B) = P(A) + P(B)' },
          { id: 'b', label: 'B', text: '', formula: 'P(A \\cup B) = P(A) \\cdot P(B)' },
          { id: 'c', label: 'C', text: '', formula: 'P(A \\cup B) = P(A) + P(B) + P(A \\cap B)' },
          { id: 'd', label: 'D', text: '', formula: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)' },
        ],
        hint: 'Khi cộng P(A) và P(B), phần giao A ∩ B bị đếm hai lần nên phải trừ bớt một lần.',
        correctOptionId: 'd',
        explanation: 'Công thức cộng xác suất tổng quát cho hai biến cố bất kỳ là P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
      },
      {
        id: 'm11_l10_q5',
        topicTag: 'tinh_xac_suat_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hai biến cố A, B thỏa mãn P(A) = 0,5; P(B) = 0,4 và P(A ∩ B) = 0,15. Giá trị của P(A ∪ B) bằng:',
        formula: 'P(A) = 0{,}5, \\; P(B) = 0{,}4, \\; P(A \\cap B) = 0{,}15',
        options: [
          { id: 'a', label: 'A', text: '', formula: '0{,}90' },
          { id: 'b', label: 'B', text: '', formula: '0{,}65' },
          { id: 'c', label: 'C', text: '', formula: '0{,}75' },
          { id: 'd', label: 'D', text: '', formula: '0{,}85' },
        ],
        hint: 'Thay trực tiếp các giá trị vào công thức P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
        correctOptionId: 'c',
        explanation: 'P(A ∪ B) = 0,5 + 0,4 − 0,15 = 0,75.',
      },
      {
        id: 'm11_l10_q6',
        topicTag: 'hop_cua_hai_bien_co_doc_lap',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hai biến cố độc lập A và B có P(A) = 0,4 và P(B) = 0,7. Xác suất P(A ∪ B) bằng:',
        formula: 'P(A) = 0{,}4, \\; P(B) = 0{,}7 \\text{ (độc lập)}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '0{,}28' },
          { id: 'b', label: 'B', text: '', formula: '0{,}82' },
          { id: 'c', label: 'C', text: '', formula: '0{,}72' },
          { id: 'd', label: 'D', text: '', formula: '0{,}90' },
        ],
        hint: 'Tính P(A ∩ B) = P(A) · P(B) rồi thay vào công thức cộng tổng quát.',
        correctOptionId: 'b',
        explanation: 'Vì A, B độc lập nên P(A ∩ B) = 0,4 · 0,7 = 0,28. Do đó P(A ∪ B) = 0,4 + 0,7 − 0,28 = 0,82.',
      },
      {
        id: 'm11_l10_q7',
        topicTag: 'dung_mot_bien_co_xay_ra',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hai học sinh An và Bình làm bài kiểm tra độc lập nhau. Xác suất để An giải được bài toán là 0,8; xác suất để Bình giải được là 0,75. Xác suất để có đúng một bạn giải được bài toán là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '0{,}35' },
          { id: 'b', label: 'B', text: '', formula: '0{,}60' },
          { id: 'c', label: 'C', text: '', formula: '0{,}95' },
          { id: 'd', label: 'D', text: '', formula: '0{,}20' },
        ],
        hint: 'Chia làm hai trường hợp xung khắc: "An giải được và Bình không giải được" hoặc "An không giải được và Bình giải được".',
        correctOptionId: 'a',
        explanation: 'Xác suất An trượt là 0,2 và Bình trượt là 0,25. Xác suất đúng một bạn giải được là P(A)P(B̄) + P(Ā)P(B) = 0,8 · 0,25 + 0,2 · 0,75 = 0,20 + 0,15 = 0,35.',
      },
      {
        id: 'm11_l10_q8',
        topicTag: 'xac_suat_thuc_tien_tap_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Một lớp học có 40 học sinh, trong đó 25 em thích Toán, 20 em thích Vật lý và 10 em thích cả hai môn. Chọn ngẫu nhiên 1 học sinh của lớp. Xác suất để học sinh được chọn thích ít nhất một trong hai môn Toán hoặc Vật lý là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{5}{8}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{3}{4}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{1}{4}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{7}{8}' },
        ],
        hint: 'Áp dụng công thức cộng P(T ∪ L) = P(T) + P(L) − P(T ∩ L).',
        correctOptionId: 'd',
        explanation: 'P(T ∪ L) = 25/40 + 20/40 − 10/40 = 35/40 = 7/8.',
      },
      {
        id: 'm11_l10_q9',
        topicTag: 'xac_suat_chia_het',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Chọn ngẫu nhiên một số nguyên dương từ 1 đến 30. Xác suất để số được chọn chia hết cho 3 hoặc chia hết cho 5 bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{8}{15}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{7}{15}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{1}{2}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{2}{5}' },
        ],
        hint: 'Đếm số bội của 3, số bội của 5 và số bội chung (bội của 15) trong tập {1; 2; …; 30}.',
        correctOptionId: 'b',
        explanation: 'Trong 30 số đầu tiên: có 10 số chia hết cho 3, 6 số chia hết cho 5, và 2 số chia hết cho cả 3 và 5 (là 15 và 30). Do đó P(A ∪ B) = (10 + 6 − 2)/30 = 14/30 = 7/15.',
      },
      {
        id: 'm11_l10_q10',
        topicTag: 'ba_bien_co_doc_lap',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Ba động cơ hoạt động độc lập với xác suất bị hỏng trong một ca làm việc lần lượt là 0,1; 0,2 và 0,25. Xác suất để trong một ca làm việc có đúng hai động cơ hoạt động bình thường là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '0{,}540' },
          { id: 'b', label: 'B', text: '', formula: '0{,}315' },
          { id: 'c', label: 'C', text: '', formula: '0{,}375' },
          { id: 'd', label: 'D', text: '', formula: '0{,}425' },
        ],
        hint: 'Có đúng 2 động cơ hoạt động bình thường nghĩa là có đúng 1 động cơ bị hỏng (chia 3 trường hợp xung khắc).',
        correctOptionId: 'c',
        explanation: 'Xác suất hoạt động bình thường của từng động cơ lần lượt là 0,9; 0,8; 0,75. Xác suất đúng 1 động cơ hỏng bằng tổng xác suất 3 trường hợp xung khắc: 0,1·0,8·0,75 + 0,9·0,2·0,75 + 0,9·0,8·0,25 = 0,06 + 0,135 + 0,18 = 0,375.',
      },
    ],
  },
];
