import { QuestionType } from '@studyverse/shared';
import { StudyLessonDoc } from './types';

export const GRADE_12_LESSONS: StudyLessonDoc[] = [
  // ==================== HỌC KỲ 1 ====================
  {
    id: 'math12_l1',
    grade: 12,
    semester: 1,
    chapterTitle: 'Chương I: Ứng dụng Đạo hàm',
    lessonNumber: 1,
    title: 'Tính đơn điệu, Cực trị và Đường tiệm cận của Đồ thị',
    estimatedMins: 26,
    rewardXp: 80,
    rewardGold: 40,
    objectives: [
      'Xác định được khoảng đồng biến, nghịch biến của hàm số dựa vào dấu đạo hàm bậc nhất và giải bài toán tham số đơn điệu.',
      'Tìm được điểm cực đại, điểm cực tiểu và giá trị cực trị của hàm số bằng bảng biến thiên hoặc đạo hàm cấp hai.',
      'Xác định chính xác đường tiệm cận đứng, tiệm cận ngang và tiệm cận xiên của đồ thị hàm số.',
    ],
    markdownContent: `## I. Tính đơn điệu của Hàm số
Cho hàm số $y = f(x)$ có đạo hàm trên khoảng $K$:
- Nếu $f'(x) > 0$ với mọi $x \\in K$ thì hàm số **đồng biến** trên $K$.
- Nếu $f'(x) < 0$ với mọi $x \\in K$ thì hàm số **nghịch biến** trên $K$.
- **Định lý mở rộng:** Nếu $f'(x) \\ge 0$ (hoặc $f'(x) \\le 0$) với mọi $x \\in K$ và $f'(x) = 0$ chỉ tại hữu hạn điểm thuộc $K$ thì hàm số đồng biến (hoặc nghịch biến) trên $K$.
- **Bài toán tham số với hàm bậc ba** $y = ax^3 + bx^2 + cx + d$ ($a \\neq 0$):
  - Đồng biến trên $\\mathbb{R} \\iff a > 0$ và $\\Delta_{y'} = 4b^2 - 12ac \\le 0$.
  - Nghịch biến trên $\\mathbb{R} \\iff a < 0$ và $\\Delta_{y'} = 4b^2 - 12ac \\le 0$.

## II. Cực trị của Hàm số
- **Điều kiện cần:** Nếu hàm số đạt cực trị tại $x_0$ và có đạo hàm tại $x_0$ thì $f'(x_0) = 0$. (Hàm số vẫn có thể đạt cực trị tại điểm mà $f(x)$ liên tục nhưng không có đạo hàm).
- **Quy tắc 1 (Dấu đạo hàm cấp một):**
  - $f'(x)$ đổi dấu từ **dương sang âm** khi qua $x_0 \\Rightarrow x_0$ là điểm **cực đại**.
  - $f'(x)$ đổi dấu từ **âm sang dương** khi qua $x_0 \\Rightarrow x_0$ là điểm **cực tiểu**.
- **Quy tắc 2 (Đạo hàm cấp hai):** Nếu $f'(x_0) = 0$ và $f''(x_0) < 0$ thì $x_0$ là điểm cực đại; nếu $f'(x_0) = 0$ và $f''(x_0) > 0$ thì $x_0$ là điểm cực tiểu.
- Phân biệt rõ thuật ngữ: $x_0$ là **điểm cực trị của hàm số**, $y_0 = f(x_0)$ là **giá trị cực trị**, còn $M(x_0; y_0)$ là **điểm cực trị của đồ thị hàm số**.

## III. Đường tiệm cận của Đồ thị Hàm số
- **Tiệm cận đứng (TCĐ):** Đường thẳng $x = x_0$ là TCĐ nếu thỏa mãn ít nhất một trong các giới hạn:
$$\\lim_{x \\to x_0^+} f(x) = \\pm\\infty \\quad \\text{hoặc} \\quad \\lim_{x \\to x_0^-} f(x) = \\pm\\infty$$
- **Tiệm cận ngang (TCN):** Đường thẳng $y = y_0$ là TCN nếu $\\lim_{x \\to +\\infty} f(x) = y_0$ hoặc $\\lim_{x \\to -\\infty} f(x) = y_0$.
- **Tiệm cận xiên (TCX):** Đường thẳng $y = ax + b$ ($a \\neq 0$) là TCX nếu $\\lim_{x \\to +\\infty} [f(x) - (ax+b)] = 0$ hoặc $\\lim_{x \\to -\\infty} [f(x) - (ax+b)] = 0$, trong đó:
$$a = \\lim_{x \\to \\pm\\infty} \\frac{f(x)}{x}, \\qquad b = \\lim_{x \\to \\pm\\infty} [f(x) - ax]$$
- Với hàm phân thức $y = \\frac{ax^2 + bx + c}{px + q}$ ($a, p \\neq 0$, tử không chia hết cho mẫu), ta thực hiện phép chia đa thức viết $y = Ax + B + \\frac{R}{px + q}$ để suy ra ngay TCĐ $x = -\\frac{q}{p}$ và TCX $y = Ax + B$.

> **Lưu ý lỗi sai thường gặp:** Không được dùng ký hiệu hợp ($\\cup$) để gộp các khoảng đơn điệu rời nhau (phải viết "đồng biến trên từng khoảng $K_1$ và $K_2$"). Ngoài ra, nghiệm bội chẵn của phương trình $f'(x) = 0$ không phải là điểm cực trị vì $f'(x)$ không đổi dấu qua điểm đó; và nghiệm của mẫu thức nếu triệt tiêu được với tử thức thì chưa chắc là tiệm cận đứng.`,
    examples: [
      {
        id: 'ex_m12_1_1',
        title: 'Ví dụ 1: Tìm khoảng đơn điệu và cực trị của hàm bậc ba',
        problemMd: 'Tìm các khoảng đồng biến, nghịch biến và điểm cực trị của hàm số $y = x^3 - 3x^2 + 2$.',
        solutionMd: `1. Tập xác định: $D = \\mathbb{R}$.
2. Tính đạo hàm: $y' = 3x^2 - 6x = 3x(x - 2)$.
3. Giải $y' = 0 \\iff x = 0$ hoặc $x = 2$.
4. Lập bảng xét dấu $y'$:
   - Trên $(-\\infty; 0)$ và $(2; +\\infty)$: $y' > 0 \\Rightarrow$ hàm số **đồng biến** trên các khoảng $(-\\infty; 0)$ và $(2; +\\infty)$.
   - Trên $(0; 2)$: $y' < 0 \\Rightarrow$ hàm số **nghịch biến** trên khoảng $(0; 2)$.
5. Kết luận cực trị:
   - Hàm số đạt cực đại tại $x_{CĐ} = 0$, giá trị cực đại $y_{CĐ} = 2$.
   - Hàm số đạt cực tiểu tại $x_{CT} = 2$, giá trị cực tiểu $y_{CT} = -2$.`,
      },
      {
        id: 'ex_m12_1_2',
        title: 'Ví dụ 2: Tìm đường tiệm cận đứng và tiệm cận xiên',
        problemMd: 'Tìm các đường tiệm cận của đồ thị hàm số $y = \\frac{x^2 - 2x + 2}{x - 1}$.',
        solutionMd: `1. Tập xác định: $D = \\mathbb{R} \\setminus \\{1\\}$.
2. Thực hiện phép chia đa thức:
$$y = \\frac{(x - 1)^2 + 1}{x - 1} = x - 1 + \\frac{1}{x - 1}$$
3. Xét giới hạn tại $x = 1$:
$$\\lim_{x \\to 1^+} y = +\\infty, \\quad \\lim_{x \\to 1^-} y = -\\infty \\implies \\text{TCĐ: } x = 1$$
4. Xét giới hạn khi $x \\to \\pm\\infty$:
$$\\lim_{x \\to \\pm\\infty} [y - (x - 1)] = \\lim_{x \\to \\pm\\infty} \\frac{1}{x - 1} = 0 \\implies \\text{TCX: } y = x - 1$$`,
      },
      {
        id: 'ex_m12_1_3',
        title: 'Ví dụ 3: Tìm tham số m để hàm bậc ba đồng biến trên R',
        problemMd: 'Tìm tất cả giá trị thực của tham số $m$ để hàm số $y = \\frac{1}{3}x^3 - mx^2 + (m + 2)x - 1$ đồng biến trên $\\mathbb{R}$.',
        solutionMd: `1. Tính đạo hàm: $y' = x^2 - 2mx + m + 2$.
2. Hàm số đồng biến trên $\\mathbb{R} \\iff y' \\ge 0$ với mọi $x \\in \\mathbb{R}$ (vì $y' = 0$ có tối đa 2 nghiệm).
3. Do hệ số $a = 1 > 0$, điều kiện tương đương với:
$$\\Delta' = (-m)^2 - 1 \\cdot (m + 2) \\le 0 \\iff m^2 - m - 2 \\le 0 \\iff (m + 1)(m - 2) \\le 0$$
4. Vậy $-1 \\le m \\le 2$.`,
      },
    ],
    exercises: [
      {
        id: 'm12_l1_q1',
        topicTag: 'tinh_don_dieu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Hàm số y = x³ - 3x + 1 nghịch biến trên khoảng nào dưới đây?',
        formula: 'y = x^3 - 3x + 1',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(-\\infty; -1)' },
          { id: 'b', label: 'B', text: '', formula: '(-1; 1)' },
          { id: 'c', label: 'C', text: '', formula: '(1; +\\infty)' },
          { id: 'd', label: 'D', text: '', formula: '(0; 2)' },
        ],
        hint: 'Tính y\' = 3x² - 3 và giải bất phương trình y\' < 0.',
        correctOptionId: 'b',
        explanation: 'Ta có y\' = 3x² - 3 < 0 ⇔ x² < 1 ⇔ -1 < x < 1. Do đó hàm số nghịch biến trên (-1; 1).',
      },
      {
        id: 'm12_l1_q2',
        topicTag: 'cuc_tri_ham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Số điểm cực trị của hàm số y = x⁴ - 2x² + 3 là bao nhiêu?',
        formula: 'y = x^4 - 2x^2 + 3',
        options: [
          { id: 'a', label: 'A', text: '1' },
          { id: 'b', label: 'B', text: '2' },
          { id: 'c', label: 'C', text: '3' },
          { id: 'd', label: 'D', text: '0' },
        ],
        hint: 'Giải phương trình y\' = 4x³ - 4x = 0 và đếm số nghiệm đơn.',
        correctOptionId: 'c',
        explanation: 'y\' = 4x(x² - 1) = 0 có 3 nghiệm đơn phân biệt x = -1, x = 0, x = 1 nên hàm số có 3 điểm cực trị.',
      },
      {
        id: 'm12_l1_q3',
        topicTag: 'duong_tiem_can',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Đường tiệm cận ngang và đường tiệm cận đứng của đồ thị hàm số sau lần lượt là:',
        formula: 'y = \\frac{2x - 1}{x + 3}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y = 2 \\text{ và } x = -3' },
          { id: 'b', label: 'B', text: '', formula: 'y = -3 \\text{ và } x = 2' },
          { id: 'c', label: 'C', text: '', formula: 'y = 2 \\text{ và } x = 3' },
          { id: 'd', label: 'D', text: '', formula: 'y = -1 \\text{ và } x = -3' },
        ],
        hint: 'Với y = (ax+b)/(cx+d), TCN là y = a/c và TCĐ là x = -d/c.',
        correctOptionId: 'a',
        explanation: 'lim_{x→±∞} y = 2 nên TCN là y = 2; mẫu x + 3 = 0 ⇔ x = -3 (tử bằng -7 ≠ 0) nên TCĐ là x = -3.',
      },
      {
        id: 'm12_l1_q4',
        topicTag: 'cuc_tri_ham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hàm số f(x) có đạo hàm f\'(x) = x(x - 1)²(x + 2) với mọi x ∈ ℝ. Số điểm cực trị của hàm số f(x) là:',
        formula: 'f\'(x) = x(x - 1)^2(x + 2)',
        options: [
          { id: 'a', label: 'A', text: '3' },
          { id: 'b', label: 'B', text: '2' },
          { id: 'c', label: 'C', text: '1' },
          { id: 'd', label: 'D', text: '4' },
        ],
        hint: 'Chỉ các nghiệm bội lẻ của f\'(x) = 0 mới làm f\'(x) đổi dấu.',
        correctOptionId: 'b',
        explanation: 'f\'(x) = 0 có x = 0 và x = -2 là nghiệm đơn (đổi dấu), còn x = 1 là nghiệm kép (không đổi dấu). Vậy hàm số có 2 điểm cực trị.',
      },
      {
        id: 'm12_l1_q5',
        topicTag: 'cuc_tri_ham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị cực tiểu của hàm số y = x³ - 3x² - 9x + 5 bằng bao nhiêu?',
        formula: 'y = x^3 - 3x^2 - 9x + 5',
        options: [
          { id: 'a', label: 'A', text: '3' },
          { id: 'b', label: 'B', text: '10' },
          { id: 'c', label: 'C', text: '-1' },
          { id: 'd', label: 'D', text: '-22' },
        ],
        hint: 'Tìm điểm cực tiểu x_CT rồi thay vào y để tính giá trị cực tiểu y_CT.',
        correctOptionId: 'd',
        explanation: 'y\' = 3x² - 6x - 9 = 3(x + 1)(x - 3) = 0. Qua x = 3, y\' đổi dấu từ âm sang dương nên x_CT = 3, suy ra y_CT = 3³ - 3·3² - 9·3 + 5 = -22.',
      },
      {
        id: 'm12_l1_q6',
        topicTag: 'tiem_can_xien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Đường tiệm cận xiên của đồ thị hàm số dưới đây có phương trình là:',
        formula: 'y = \\frac{2x^2 - 3x + 5}{x - 2}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y = 2x - 1' },
          { id: 'b', label: 'B', text: '', formula: 'y = 2x - 3' },
          { id: 'c', label: 'C', text: '', formula: 'y = 2x + 1' },
          { id: 'd', label: 'D', text: '', formula: 'y = 2x + 5' },
        ],
        hint: 'Thực hiện phép chia đa thức tử số cho mẫu số (x - 2).',
        correctOptionId: 'c',
        explanation: 'Ta có 2x² - 3x + 5 = (2x + 1)(x - 2) + 7, nên y = 2x + 1 + 7/(x - 2). Suy ra đường tiệm cận xiên là y = 2x + 1.',
      },
      {
        id: 'm12_l1_q7',
        topicTag: 'duong_tiem_can',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số dưới đây là:',
        formula: 'y = \\frac{x - 2}{x^2 - 4}',
        options: [
          { id: 'a', label: 'A', text: '2' },
          { id: 'b', label: 'B', text: '3' },
          { id: 'c', label: 'C', text: '1' },
          { id: 'd', label: 'D', text: '0' },
        ],
        hint: 'Rút gọn phân thức trước khi xét giới hạn tại x = 2 và x = -2.',
        correctOptionId: 'a',
        explanation: 'Với x ≠ ±2, y = 1/(x + 2). Khi x → 2 thì y → 1/4 (không là TCĐ). Khi x → -2 thì y → ±∞ (1 TCĐ: x = -2). Khi x → ±∞ thì y → 0 (1 TCN: y = 0). Tổng cộng có 2 tiệm cận.',
      },
      {
        id: 'm12_l1_q8',
        topicTag: 'tham_so_don_dieu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hàm số y = (x + m)/(x - 1) nghịch biến trên từng khoảng xác định khi và chỉ khi:',
        formula: 'y = \\frac{x + m}{x - 1}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'm \\ge -1' },
          { id: 'b', label: 'B', text: '', formula: 'm < -1' },
          { id: 'c', label: 'C', text: '', formula: 'm > 1' },
          { id: 'd', label: 'D', text: '', formula: 'm > -1' },
        ],
        hint: 'Hàm nhất biến nghịch biến trên từng khoảng xác định khi và chỉ khi ad - bc < 0 (không lấy dấu bằng).',
        correctOptionId: 'd',
        explanation: 'Ta có y\' = (-1 - m)/(x - 1)². Hàm số nghịch biến trên từng khoảng xác định khi và chỉ khi -1 - m < 0 ⇔ m > -1.',
      },
      {
        id: 'm12_l1_q9',
        topicTag: 'tham_so_don_dieu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Có bao nhiêu giá trị nguyên của tham số m để hàm số sau đồng biến trên ℝ?',
        formula: 'y = \\frac{1}{3}x^3 - (m - 1)x^2 + (m + 5)x - 2',
        options: [
          { id: 'a', label: 'A', text: '4' },
          { id: 'b', label: 'B', text: '5' },
          { id: 'c', label: 'C', text: '6' },
          { id: 'd', label: 'D', text: '7' },
        ],
        hint: 'Tính y\' và giải điều kiện Δ\' ≤ 0.',
        correctOptionId: 'c',
        explanation: 'y\' = x² - 2(m - 1)x + (m + 5) ≥ 0 ∀x ∈ ℝ ⇔ Δ\' = (m - 1)² - (m + 5) ≤ 0 ⇔ m² - 3m - 4 ≤ 0 ⇔ -1 ≤ m ≤ 4. Có 6 giá trị nguyên: -1, 0, 1, 2, 3, 4.',
      },
      {
        id: 'm12_l1_q10',
        topicTag: 'tiem_can_tham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm tất cả các giá trị thực của tham số m để đồ thị hàm số sau có đúng hai đường tiệm cận ngang:',
        formula: 'y = \\frac{x + 1}{\\sqrt{mx^2 + 1}}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'm > 0' },
          { id: 'b', label: 'B', text: '', formula: 'm \\ge 0' },
          { id: 'c', label: 'C', text: '', formula: 'm < 0' },
          { id: 'd', label: 'D', text: '', formula: 'm \\neq 0' },
        ],
        hint: 'Xét tập xác định và hai giới hạn khi x → +∞ và x → -∞ theo dấu của m.',
        correctOptionId: 'a',
        explanation: 'Nếu m < 0, TXĐ là khoảng hữu hạn nên không có TCN. Nếu m = 0, y = x + 1 không có TCN. Nếu m > 0, lim_{x→+∞} y = 1/√m và lim_{x→-∞} y = -1/√m là hai TCN phân biệt. Vậy m > 0.',
      },
    ],
  },

  {
    id: 'math12_l2',
    grade: 12,
    semester: 1,
    chapterTitle: 'Chương I: GTLN – GTNN',
    lessonNumber: 2,
    title: 'Giá trị lớn nhất, Giá trị nhỏ nhất và Bài toán Tối ưu thực tế',
    estimatedMins: 24,
    rewardXp: 80,
    rewardGold: 40,
    objectives: [
      'Nắm vững định nghĩa và quy trình tìm giá trị lớn nhất (GTLN), giá trị nhỏ nhất (GTNN) của hàm số trên một đoạn và trên một khoảng.',
      'Vận dụng bảng biến thiên và đạo hàm để giải bài toán GTLN, GTNN chứa tham số.',
      'Mô hình hóa và giải quyết được các bài toán tối ưu thực tế về hình học, vật lý và kinh tế.',
    ],
    markdownContent: `## I. Định nghĩa Giá trị lớn nhất và Giá trị nhỏ nhất
Cho hàm số $y = f(x)$ xác định trên tập $D$:
- Số $M$ là **giá trị lớn nhất (GTLN)** của $f(x)$ trên $D$, ký hiệu $M = \\max_{x \\in D} f(x)$, nếu:
$$\\begin{cases} f(x) \\le M, \\; \\forall x \\in D \\\\ \\exists x_0 \\in D \\text{ sao cho } f(x_0) = M \\end{cases}$$
- Số $m$ là **giá trị nhỏ nhất (GTNN)** của $f(x)$ trên $D$, ký hiệu $m = \\min_{x \\in D} f(x)$, nếu:
$$\\begin{cases} f(x) \\ge m, \\; \\forall x \\in D \\\\ \\exists x_1 \\in D \\text{ sao cho } f(x_1) = m \\end{cases}$$

## II. Quy trình tìm GTLN, GTNN của Hàm số
1. **Trên một đoạn $[a; b]$** (với $f(x)$ liên tục trên $[a; b]$):
   - **Bước 1:** Tính $f'(x)$ và tìm tất cả các điểm $x_1, x_2, \\dots, x_k \\in (a; b)$ tại đó $f'(x) = 0$ hoặc $f'(x)$ không xác định.
   - **Bước 2:** Tính các giá trị $f(a), f(b)$ và $f(x_1), \\dots, f(x_k)$.
   - **Bước 3:** So sánh các giá trị vừa tính: số lớn nhất là $\\max_{[a; b]} f(x)$, số nhỏ nhất là $\\min_{[a; b]} f(x)$.
   - *Đặc biệt:* Nếu hàm số luôn đồng biến (hoặc luôn nghịch biến) trên $[a; b]$ thì GTLN và GTNN đạt ngay tại hai đầu mút $a, b$.
2. **Trên một khoảng $(a; b)$ hoặc nửa khoảng:** Lập bảng biến thiên đầy đủ (kèm các giới hạn tại biên) để kết luận. Hàm số liên tục trên khoảng mở **có thể không tồn tại** GTLN hoặc GTNN.

## III. Phương pháp giải Bài toán Tối ưu thực tế
- **Bước 1 (Chọn ẩn và đặt điều kiện):** Chọn đại lượng biến thiên làm ẩn $x$ và xác định miền giá trị thực tế $D$ của $x$.
- **Bước 2 (Lập hàm mục tiêu):** Biểu diễn đại lượng cần tối ưu (diện tích, thể tích, chi phí, lợi nhuận, thời gian...) thành hàm số $y = f(x)$ trên $D$.
- **Bước 3 (Tìm cực trị / GTLN – GTNN):** Dùng đạo hàm và bảng biến thiên để tìm $x_0 \\in D$ tối ưu và kết luận theo yêu cầu thực tế.

> **Lưu ý lỗi sai thường gặp:** Học sinh thường quên loại bỏ nghiệm của $f'(x) = 0$ nằm ngoài đoạn $[a; b]$, hoặc nhầm lẫn giữa giá trị cực đại địa phương với GTLN trên toàn miền xét. Trong bài toán tối ưu thực tế, luôn kiểm tra xem nghiệm tìm được có thỏa mãn điều kiện hình học/vật lý của miền $D$ hay không.`,
    examples: [
      {
        id: 'ex_m12_2_1',
        title: 'Ví dụ 1: Tìm GTLN và GTNN trên một đoạn đóng',
        problemMd: 'Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x) = x^3 - 3x^2 - 9x + 1$ trên đoạn $[-2; 4]$.',
        solutionMd: `1. Hàm số liên tục trên $[-2; 4]$ và có đạo hàm $f'(x) = 3x^2 - 6x - 9$.
2. Giải $f'(x) = 0 \\iff x^2 - 2x - 3 = 0 \\iff x = -1 \\in (-2; 4)$ hoặc $x = 3 \\in (-2; 4)$.
3. Tính giá trị tại các điểm tới hạn và hai đầu mút:
$$f(-2) = -1, \\quad f(-1) = 6, \\quad f(3) = -26, \\quad f(4) = -19$$
4. Kết luận: $\\max_{[-2; 4]} f(x) = 6$ (đạt tại $x = -1$) và $\\min_{[-2; 4]} f(x) = -26$ (đạt tại $x = 3$).`,
      },
      {
        id: 'ex_m12_2_2',
        title: 'Ví dụ 2: Tìm GTNN trên một khoảng mở',
        problemMd: 'Tìm giá trị nhỏ nhất của hàm số $y = x + \\frac{9}{x - 1}$ trên khoảng $(1; +\\infty)$.',
        solutionMd: `1. Tính đạo hàm trên $(1; +\\infty)$:
$$y' = 1 - \\frac{9}{(x - 1)^2}$$
2. Giải $y' = 0 \\iff (x - 1)^2 = 9 \\iff x - 1 = 3$ (vì $x > 1$) $\\iff x = 4$.
3. Xét dấu $y'$ trên $(1; +\\infty)$: $y' < 0$ trên $(1; 4)$ và $y' > 0$ trên $(4; +\\infty)$.
4. Do đó hàm số đạt GTNN tại $x = 4$:
$$\\min_{(1; +\\infty)} y = y(4) = 4 + \\frac{9}{4 - 1} = 7$$`,
      },
      {
        id: 'ex_m12_2_3',
        title: 'Ví dụ 3: Bài toán tối ưu thể tích hộp không nắp',
        problemMd: 'Từ một tấm tôn hình vuông cạnh $12\\text{ cm}$, người ta cắt bỏ bốn hình vuông bằng nhau cạnh $x$ ở bốn góc rồi gập lên tạo thành một chiếc hộp không nắp. Tìm $x$ để thể tích hộp lớn nhất và tính thể tích lớn nhất đó.',
        solutionMd: `1. Điều kiện của $x$: $0 < x < 6$ (cm). Đáy hộp là hình vuông cạnh $12 - 2x$, chiều cao là $x$.
2. Hàm thể tích:
$$V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x$$
3. Tính đạo hàm: $V'(x) = 12x^2 - 96x + 144 = 12(x - 2)(x - 6)$.
4. Trên $(0; 6)$, $V'(x) = 0 \\iff x = 2$. Lập bảng biến thiên thấy $V'(x) > 0$ trên $(0; 2)$ và $V'(x) < 0$ trên $(2; 6)$.
5. Vậy thể tích đạt lớn nhất khi $x = 2\\text{ cm}$, với $V_{\\max} = 2 \\cdot (12 - 4)^2 = 128\\text{ cm}^3$.`,
      },
    ],
    exercises: [
      {
        id: 'm12_l2_q1',
        topicTag: 'gtln_gtnn_doan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Giá trị lớn nhất của hàm số y = -x² + 4x + 1 trên đoạn [0; 3] là:',
        formula: 'y = -x^2 + 4x + 1, \\quad x \\in [0; 3]',
        options: [
          { id: 'a', label: 'A', text: '1' },
          { id: 'b', label: 'B', text: '4' },
          { id: 'c', label: 'C', text: '5' },
          { id: 'd', label: 'D', text: '6' },
        ],
        hint: 'Tìm nghiệm của y\' = 0 trong (0; 3) rồi so sánh với hai đầu mút.',
        correctOptionId: 'c',
        explanation: 'y\' = -2x + 4 = 0 ⇔ x = 2 ∈ (0; 3). Ta có y(0) = 1, y(2) = 5, y(3) = 4. Vậy max = 5.',
      },
      {
        id: 'm12_l2_q2',
        topicTag: 'gtln_gtnn_doan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Giá trị nhỏ nhất của hàm số y = (2x + 1)/(x - 1) trên đoạn [2; 4] bằng:',
        formula: 'y = \\frac{2x + 1}{x - 1}, \\quad x \\in [2; 4]',
        options: [
          { id: 'a', label: 'A', text: '3' },
          { id: 'b', label: 'B', text: '5' },
          { id: 'c', label: 'C', text: '2' },
          { id: 'd', label: 'D', text: '4' },
        ],
        hint: 'Kiểm tra dấu của y\' để biết hàm số đơn điệu trên [2; 4].',
        correctOptionId: 'a',
        explanation: 'y\' = -3/(x - 1)² < 0 nên hàm số nghịch biến trên [2; 4]. Suy ra min = y(4) = (2·4 + 1)/(4 - 1) = 3.',
      },
      {
        id: 'm12_l2_q3',
        topicTag: 'gtln_gtnn_doan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Giá trị lớn nhất của hàm số f(x) = x³ - 3x + 2 trên đoạn [0; 2] là:',
        formula: 'f(x) = x^3 - 3x + 2, \\quad x \\in [0; 2]',
        options: [
          { id: 'a', label: 'A', text: '0' },
          { id: 'b', label: 'B', text: '2' },
          { id: 'c', label: 'C', text: '3' },
          { id: 'd', label: 'D', text: '4' },
        ],
        hint: 'Giải f\'(x) = 3x² - 3 = 0, chỉ lấy nghiệm thuộc (0; 2).',
        correctOptionId: 'd',
        explanation: 'f\'(x) = 0 ⇔ x = ±1; trên (0; 2) chỉ nhận x = 1. Ta có f(0) = 2, f(1) = 0, f(2) = 4. Vậy max = 4.',
      },
      {
        id: 'm12_l2_q4',
        topicTag: 'gtln_gtnn_khoang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trên khoảng (0; +∞), giá trị nhỏ nhất của hàm số y = x + 4/x bằng:',
        formula: 'y = x + \\frac{4}{x}, \\quad x \\in (0; +\\infty)',
        options: [
          { id: 'a', label: 'A', text: '2' },
          { id: 'b', label: 'B', text: '4' },
          { id: 'c', label: 'C', text: '5' },
          { id: 'd', label: 'D', text: '8' },
        ],
        hint: 'Tính y\' = 1 - 4/x² hoặc áp dụng bất đẳng thức AM-GM cho hai số dương.',
        correctOptionId: 'b',
        explanation: 'y\' = 1 - 4/x² = 0 ⇔ x = 2 (vì x > 0). Lập bảng biến thiên trên (0; +∞), hàm số đạt GTNN tại x = 2 với y(2) = 4.',
      },
      {
        id: 'm12_l2_q5',
        topicTag: 'gtln_gtnn_doan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tổng của giá trị lớn nhất và giá trị nhỏ nhất của hàm số y = x⁴ - 2x² + 3 trên đoạn [0; 2] bằng:',
        formula: 'y = x^4 - 2x^2 + 3, \\quad x \\in [0; 2]',
        options: [
          { id: 'a', label: 'A', text: '11' },
          { id: 'b', label: 'B', text: '14' },
          { id: 'c', label: 'C', text: '13' },
          { id: 'd', label: 'D', text: '5' },
        ],
        hint: 'Tính y(0), y(1), y(2) để tìm M và m rồi cộng lại.',
        correctOptionId: 'c',
        explanation: 'y\' = 4x³ - 4x = 0 ⇒ x = 1 ∈ (0; 2). Ta có y(0) = 3, y(1) = 2, y(2) = 11. Suy ra M = 11, m = 2 và M + m = 13.',
      },
      {
        id: 'm12_l2_q6',
        topicTag: 'gtln_gtnn_doan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị lớn nhất của hàm số y = √(4 - x²) trên đoạn [-1; 2] bằng:',
        formula: 'y = \\sqrt{4 - x^2}, \\quad x \\in [-1; 2]',
        options: [
          { id: 'a', label: 'A', text: '2' },
          { id: 'b', label: 'B', text: '', formula: '\\sqrt{3}' },
          { id: 'c', label: 'C', text: '4' },
          { id: 'd', label: 'D', text: '0' },
        ],
        hint: 'Tìm nghiệm y\' = -x/√(4 - x²) = 0 trên (-1; 2).',
        correctOptionId: 'a',
        explanation: 'y\' = 0 ⇔ x = 0 ∈ (-1; 2). Ta có y(-1) = √3, y(0) = 2, y(2) = 0. Vậy max = 2.',
      },
      {
        id: 'm12_l2_q7',
        topicTag: 'gtln_gtnn_mu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị lớn nhất của hàm số y = x·e⁻ˣ trên đoạn [0; 3] là:',
        formula: 'y = x e^{-x}, \\quad x \\in [0; 3]',
        options: [
          { id: 'a', label: 'A', text: '0' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{1}{e}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{3}{e^3}' },
          { id: 'd', label: 'D', text: 'e' },
        ],
        hint: 'Tính đạo hàm y\' = e⁻ˣ(1 - x) và xét dấu trên [0; 3].',
        correctOptionId: 'b',
        explanation: 'y\' = e⁻ˣ(1 - x) = 0 ⇔ x = 1 ∈ (0; 3). Vì y\' > 0 trên (0; 1) và y\' < 0 trên (1; 3) nên max = y(1) = 1/e.',
      },
      {
        id: 'm12_l2_q8',
        topicTag: 'bai_toan_toi_uu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Một mảnh vườn hình chữ nhật có chu vi bằng 40 m. Diện tích lớn nhất có thể của mảnh vườn là:',
        options: [
          { id: 'a', label: 'A', text: '80 m²' },
          { id: 'b', label: 'B', text: '120 m²' },
          { id: 'c', label: 'C', text: '160 m²' },
          { id: 'd', label: 'D', text: '100 m²' },
        ],
        hint: 'Đặt một cạnh là x (0 < x < 20), cạnh còn lại là 20 - x, lập hàm diện tích S(x) = x(20 - x).',
        correctOptionId: 'd',
        explanation: 'Nửa chu vi là 20 m nên S(x) = x(20 - x) = -x² + 20x. S\'(x) = -2x + 20 = 0 ⇔ x = 10, suy ra S_max = 10·10 = 100 m².',
      },
      {
        id: 'm12_l2_q9',
        topicTag: 'gtln_gtnn_tham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm giá trị của tham số thực m để giá trị nhỏ nhất của hàm số y = (x + m)/(x + 1) trên đoạn [1; 3] bằng 2.',
        formula: '\\min_{[1; 3]} \\frac{x + m}{x + 1} = 2',
        options: [
          { id: 'a', label: 'A', text: 'm = 3' },
          { id: 'b', label: 'B', text: 'm = 5' },
          { id: 'c', label: 'C', text: 'm = 1' },
          { id: 'd', label: 'D', text: 'm = -5' },
        ],
        hint: 'Xét hai trường hợp dấu của đạo hàm y\' = (1 - m)/(x + 1)².',
        correctOptionId: 'b',
        explanation: 'Nếu m < 1 thì y\' > 0 ⇒ min = y(1) = (1 + m)/2 = 2 ⇒ m = 3 (loại). Nếu m > 1 thì y\' < 0 ⇒ min = y(3) = (3 + m)/4 = 2 ⇒ m = 5 (thỏa mãn). Vậy m = 5.',
      },
      {
        id: 'm12_l2_q10',
        topicTag: 'bai_toan_toi_uu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Một doanh nghiệp sản xuất x sản phẩm (x > 0) với tổng chi phí C(x) = x² + 40x + 1600 (nghìn đồng). Chi phí trung bình C̄(x) = C(x)/x đạt nhỏ nhất khi số sản phẩm x bằng:',
        formula: '\\overline{C}(x) = \\frac{x^2 + 40x + 1600}{x}',
        options: [
          { id: 'a', label: 'A', text: '20' },
          { id: 'b', label: 'B', text: '30' },
          { id: 'c', label: 'C', text: '40' },
          { id: 'd', label: 'D', text: '80' },
        ],
        hint: 'Rút gọn C̄(x) = x + 40 + 1600/x rồi giải C̄\'(x) = 0 trên (0; +∞).',
        correctOptionId: 'c',
        explanation: 'C̄(x) = x + 40 + 1600/x ⇒ C̄\'(x) = 1 - 1600/x² = 0 ⇔ x = 40 (do x > 0). Qua x = 40, C̄\' đổi dấu từ âm sang dương nên chi phí trung bình nhỏ nhất tại x = 40.',
      },
    ],
  },

  {
    id: 'math12_l3',
    grade: 12,
    semester: 1,
    chapterTitle: 'Chương I: Khảo sát Đồ thị',
    lessonNumber: 3,
    title: 'Khảo sát sự biến thiên, Vẽ đồ thị và Biện luận tương giao',
    estimatedMins: 26,
    rewardXp: 85,
    rewardGold: 42,
    objectives: [
      'Thực hiện thành thạo quy trình khảo sát sự biến thiên và vẽ đồ thị các hàm số bậc ba, trùng phương và phân thức hữu tỉ.',
      'Nhận dạng chính xác đồ thị, xác định dấu các hệ số và tìm tâm đối xứng, trục đối xứng của đồ thị hàm số.',
      'Ứng dụng đồ thị và phương pháp cô lập tham số để biện luận số nghiệm phương trình và tương giao đồ thị.',
    ],
    markdownContent: `## I. Sơ đồ Khảo sát Sự biến thiên và Vẽ đồ thị Hàm số
1. **Tìm tập xác định** $D$ của hàm số.
2. **Khảo sát sự biến thiên:**
   - Tính $y'$, tìm nghiệm của $y' = 0$ và các điểm $y'$ không xác định.
   - Tìm giới hạn tại vô cực, giới hạn vô cực và xác định các đường tiệm cận (nếu có).
   - Lập bảng biến thiên, kết luận khoảng đơn điệu và cực trị.
3. **Vẽ đồ thị:** Xác định giao điểm với các trục tọa độ, điểm cực trị, tâm đối xứng hoặc trục đối xứng, sau đó phác họa đồ thị chính xác.

## II. Hình dáng và Tính đối xứng của các Hàm số thường gặp
- **Hàm bậc ba** $y = ax^3 + bx^2 + cx + d$ ($a \\neq 0$):
  - Nhánh ngoài cùng bên phải đi lên khi $a > 0$ và đi xuống khi $a < 0$.
  - Giao với trục $Oy$ tại $(0; d)$.
  - Đồ thị luôn nhận điểm uốn $I\\left(-\\frac{b}{3a}; y_I\\right)$ (nghiệm của $y'' = 0$) làm **tâm đối xứng**.
- **Hàm trùng phương** $y = ax^4 + bx^2 + c$ ($a \\neq 0$):
  - Nhận trục tung $Oy$ làm **trục đối xứng**.
  - Có 3 điểm cực trị khi $ab < 0$; có đúng 1 điểm cực trị (tại $x = 0$) khi $ab \\ge 0$.
- **Hàm phân thức bậc nhất trên bậc nhất** $y = \\frac{ax + b}{cx + d}$ ($c \\neq 0, ad - bc \\neq 0$):
  - Không có cực trị; nhận giao điểm hai tiệm cận $I\\left(-\\frac{d}{c}; \\frac{a}{c}\\right)$ làm **tâm đối xứng**.
- **Hàm phân thức bậc hai trên bậc nhất** $y = \\frac{ax^2 + bx + c}{px + q}$ ($a, p \\neq 0$, tử không chia hết cho mẫu):
  - Có một TCĐ và một TCX; nhận giao điểm của TCĐ và TCX làm **tâm đối xứng**.

## III. Ứng dụng Đồ thị để Biện luận Tương giao
- Số nghiệm thực của phương trình $f(x) = g(x)$ chính là **số giao điểm** của hai đồ thị $(C_1): y = f(x)$ và $(C_2): y = g(x)$.
- **Phương pháp cô lập tham số:** Biến đổi phương trình về dạng $h(x) = k(m)$, khảo sát hàm $y = h(x)$ trên miền xác định rồi dựa vào bảng biến thiên để biện luận số giao điểm với đường thẳng nằm ngang $y = k(m)$.

> **Lưu ý lỗi sai thường gặp:** Khi nhận dạng đồ thị hàm bậc ba, học sinh hay đọc nhầm dấu hệ số $a$ (nhớ: nhìn nhánh ngoài cùng bên phải, đi lên là $a > 0$, đi xuống là $a < 0$). Khi biện luận tương giao hàm phân thức, luôn kiểm tra điều kiện nghiệm của phương trình hoành độ giao điểm phải khác nghiệm mẫu thức.`,
    examples: [
      {
        id: 'ex_m12_3_1',
        title: 'Ví dụ 1: Khảo sát và tìm tâm đối xứng của hàm bậc ba',
        problemMd: 'Tìm các điểm cực trị và tọa độ tâm đối xứng của đồ thị hàm số $y = x^3 - 3x + 2$.',
        solutionMd: `1. Tính đạo hàm bậc nhất: $y' = 3x^2 - 3 = 0 \\iff x = -1$ hoặc $x = 1$.
   - Điểm cực đại của đồ thị: $A(-1; 4)$.
   - Điểm cực tiểu của đồ thị: $B(1; 0)$.
2. Tính đạo hàm bậc hai: $y'' = 6x = 0 \\iff x = 0 \\implies y(0) = 2$.
3. Vậy tâm đối xứng của đồ thị là điểm uốn $I(0; 2)$ (cũng là trung điểm đoạn thẳng $AB$).`,
      },
      {
        id: 'ex_m12_3_2',
        title: 'Ví dụ 2: Biện luận số giao điểm của đồ thị bậc ba và đường thẳng ngang',
        problemMd: 'Biện luận theo tham số $m$ số nghiệm thực của phương trình $x^3 - 3x^2 + 2 = m$.',
        solutionMd: `1. Xét hàm số $f(x) = x^3 - 3x^2 + 2$, có $f'(x) = 3x^2 - 6x = 0 \\iff x = 0$ hoặc $x = 2$.
2. Giá trị cực đại $y_{CĐ} = f(0) = 2$; giá trị cực tiểu $y_{CT} = f(2) = -2$.
3. Dựa vào bảng biến thiên của $f(x)$, số giao điểm với đường thẳng $y = m$ là:
   - Nếu $m > 2$ hoặc $m < -2$: phương trình có **1 nghiệm**.
   - Nếu $m = 2$ hoặc $m = -2$: phương trình có **2 nghiệm**.
   - Nếu $-2 < m < 2$: phương trình có **3 nghiệm phân biệt**.`,
      },
      {
        id: 'ex_m12_3_3',
        title: 'Ví dụ 3: Tìm tâm đối xứng của đồ thị hàm phân thức bậc hai/bậc nhất',
        problemMd: 'Tìm tọa độ tâm đối xứng của đồ thị hàm số $y = \\frac{x^2 + x - 1}{x - 1}$.',
        solutionMd: `1. Chia đa thức tử cho mẫu:
$$y = \\frac{(x + 2)(x - 1) + 1}{x - 1} = x + 2 + \\frac{1}{x - 1}$$
2. Đồ thị có tiệm cận đứng $x = 1$ và tiệm cận xiên $y = x + 2$.
3. Tâm đối xứng $I$ là giao điểm của hai đường tiệm cận: thay $x = 1$ vào $y = x + 2$ được $y = 3$.
4. Kết luận: Tâm đối xứng là $I(1; 3)$.`,
      },
    ],
    exercises: [
      {
        id: 'm12_l3_q1',
        topicTag: 'tam_doi_xung',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tâm đối xứng của đồ thị hàm số y = (2x - 3)/(x + 1) là điểm nào sau đây?',
        formula: 'y = \\frac{2x - 3}{x + 1}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'I(-1; 2)' },
          { id: 'b', label: 'B', text: '', formula: 'I(1; 2)' },
          { id: 'c', label: 'C', text: '', formula: 'I(2; -1)' },
          { id: 'd', label: 'D', text: '', formula: 'I(-1; -3)' },
        ],
        hint: 'Tâm đối xứng là giao điểm của tiệm cận đứng và tiệm cận ngang.',
        correctOptionId: 'a',
        explanation: 'Đồ thị có TCĐ x = -1 và TCN y = 2 nên tâm đối xứng là I(-1; 2).',
      },
      {
        id: 'm12_l3_q2',
        topicTag: 'nhan_dang_do_thi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Đồ thị hàm số y = x³ - 3x² + 1 cắt trục tung tại điểm có tung độ bằng bao nhiêu?',
        formula: 'y = x^3 - 3x^2 + 1',
        options: [
          { id: 'a', label: 'A', text: '-3' },
          { id: 'b', label: 'B', text: '0' },
          { id: 'c', label: 'C', text: '1' },
          { id: 'd', label: 'D', text: '2' },
        ],
        hint: 'Thay x = 0 vào công thức hàm số.',
        correctOptionId: 'c',
        explanation: 'Giao điểm với trục tung có hoành độ x = 0 ⇒ y = 0³ - 3·0² + 1 = 1.',
      },
      {
        id: 'm12_l3_q3',
        topicTag: 'nhan_dang_do_thi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Hàm số trùng phương y = ax⁴ + bx² + c (a ≠ 0) có đúng 3 điểm cực trị khi và chỉ khi:',
        formula: 'y = ax^4 + bx^2 + c \\quad (a \\neq 0)',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'ab > 0' },
          { id: 'b', label: 'B', text: '', formula: 'ab < 0' },
          { id: 'c', label: 'C', text: '', formula: 'ab \\ge 0' },
          { id: 'd', label: 'D', text: '', formula: 'ac < 0' },
        ],
        hint: 'Xét phương trình y\' = 2x(2ax² + b) = 0 có 3 nghiệm phân biệt.',
        correctOptionId: 'b',
        explanation: 'y\' = 0 ⇔ x = 0 hoặc x² = -b/(2a). Để có 3 nghiệm phân biệt thì -b/(2a) > 0 ⇔ ab < 0.',
      },
      {
        id: 'm12_l3_q4',
        topicTag: 'nhan_dang_do_thi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho đồ thị hàm số bậc ba y = ax³ + bx² + cx + d có nhánh ngoài cùng bên phải đi xuống và cắt trục tung phía trên trục hoành. Khẳng định nào sau đây đúng?',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'a > 0, \\; d > 0' },
          { id: 'b', label: 'B', text: '', formula: 'a > 0, \\; d < 0' },
          { id: 'c', label: 'C', text: '', formula: 'a < 0, \\; d < 0' },
          { id: 'd', label: 'D', text: '', formula: 'a < 0, \\; d > 0' },
        ],
        hint: 'Nhánh phải đi xuống ứng với lim_{x→+∞} y = -∞; giao với Oy tại (0; d).',
        correctOptionId: 'd',
        explanation: 'Nhánh ngoài cùng bên phải đi xuống nên a < 0; cắt trục tung tại điểm có tung độ dương nên d > 0.',
      },
      {
        id: 'm12_l3_q5',
        topicTag: 'tam_doi_xung',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tọa độ tâm đối xứng (điểm uốn) của đồ thị hàm số y = x³ - 6x² + 9x - 1 là:',
        formula: 'y = x^3 - 6x^2 + 9x - 1',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'I(2; -1)' },
          { id: 'b', label: 'B', text: '', formula: 'I(2; 1)' },
          { id: 'c', label: 'C', text: '', formula: 'I(-2; 1)' },
          { id: 'd', label: 'D', text: '', formula: 'I(1; 3)' },
        ],
        hint: 'Giải phương trình y\'\' = 0 để tìm hoành độ tâm đối xứng.',
        correctOptionId: 'b',
        explanation: 'y\' = 3x² - 12x + 9, y\'\' = 6x - 12 = 0 ⇔ x = 2. Thay vào hàm số: y(2) = 8 - 24 + 18 - 1 = 1. Vậy I(2; 1).',
      },
      {
        id: 'm12_l3_q6',
        topicTag: 'tuong_giao_do_thi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tìm tất cả các giá trị thực của m để phương trình x³ - 3x = m có đúng 3 nghiệm thực phân biệt.',
        formula: 'x^3 - 3x = m',
        options: [
          { id: 'a', label: 'A', text: '', formula: '-2 < m < 2' },
          { id: 'b', label: 'B', text: '', formula: '-2 \\le m \\le 2' },
          { id: 'c', label: 'C', text: '', formula: 'm > 2 \\text{ hoặc } m < -2' },
          { id: 'd', label: 'D', text: '', formula: '-1 < m < 1' },
        ],
        hint: 'Tìm giá trị cực đại và cực tiểu của f(x) = x³ - 3x.',
        correctOptionId: 'a',
        explanation: 'f\'(x) = 3x² - 3 = 0 ⇔ x = ±1. Ta có y_CĐ = f(-1) = 2 và y_CT = f(1) = -2. Để có 3 nghiệm phân biệt thì y_CT < m < y_CĐ ⇔ -2 < m < 2.',
      },
      {
        id: 'm12_l3_q7',
        topicTag: 'tuong_giao_do_thi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Số giao điểm của đồ thị (C): y = (2x + 1)/(x - 1) và đường thẳng d: y = x + 2 là:',
        formula: '(C): y = \\frac{2x + 1}{x - 1}, \\quad d: y = x + 2',
        options: [
          { id: 'a', label: 'A', text: '0' },
          { id: 'b', label: 'B', text: '1' },
          { id: 'c', label: 'C', text: '2' },
          { id: 'd', label: 'D', text: '3' },
        ],
        hint: 'Lập phương trình hoành độ giao điểm với điều kiện x ≠ 1.',
        correctOptionId: 'c',
        explanation: 'Với x ≠ 1, (2x + 1)/(x - 1) = x + 2 ⇔ 2x + 1 = x² + x - 2 ⇔ x² - x - 3 = 0. Phương trình có Δ = 13 > 0 và x = 1 không là nghiệm nên có 2 giao điểm.',
      },
      {
        id: 'm12_l3_q8',
        topicTag: 'tam_doi_xung',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tâm đối xứng của đồ thị hàm số y = (x² - 2x + 3)/(x + 1) có tọa độ là:',
        formula: 'y = \\frac{x^2 - 2x + 3}{x + 1}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'I(-1; -2)' },
          { id: 'b', label: 'B', text: '', formula: 'I(1; -2)' },
          { id: 'c', label: 'C', text: '', formula: 'I(-1; 4)' },
          { id: 'd', label: 'D', text: '', formula: 'I(-1; -4)' },
        ],
        hint: 'Chia tử cho mẫu để tìm phương trình TCX rồi tìm giao với TCĐ x = -1.',
        correctOptionId: 'd',
        explanation: 'Ta có y = x - 3 + 6/(x + 1). Đồ thị có TCĐ x = -1 và TCX y = x - 3. Thay x = -1 vào TCX được y = -4, nên tâm đối xứng là I(-1; -4).',
      },
      {
        id: 'm12_l3_q9',
        topicTag: 'tuong_giao_tham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Có bao nhiêu giá trị nguyên của tham số m để phương trình x⁴ - 8x² = m có đúng 4 nghiệm thực phân biệt?',
        formula: 'x^4 - 8x^2 = m',
        options: [
          { id: 'a', label: 'A', text: '14' },
          { id: 'b', label: 'B', text: '16' },
          { id: 'c', label: 'C', text: '15' },
          { id: 'd', label: 'D', text: '17' },
        ],
        hint: 'Khảo sát f(x) = x⁴ - 8x², tìm y_CĐ và y_CT rồi chọn điều kiện y_CT < m < y_CĐ.',
        correctOptionId: 'c',
        explanation: 'f\'(x) = 4x³ - 16x = 0 ⇔ x ∈ {-2, 0, 2}. Ta có y_CĐ = f(0) = 0, y_CT = f(±2) = -16. Có 4 nghiệm phân biệt ⇔ -16 < m < 0, gồm 15 giá trị nguyên từ -15 đến -1.',
      },
      {
        id: 'm12_l3_q10',
        topicTag: 'tuong_giao_tham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm giá trị của tham số m để đường thẳng d: y = 2x + m cắt đồ thị (C): y = (x + 3)/(x + 1) tại hai điểm phân biệt A, B sao cho độ dài đoạn thẳng AB đạt giá trị nhỏ nhất.',
        formula: 'd: y = 2x + m, \\quad (C): y = \\frac{x + 3}{x + 1}',
        options: [
          { id: 'a', label: 'A', text: 'm = 1' },
          { id: 'b', label: 'B', text: 'm = 3' },
          { id: 'c', label: 'C', text: 'm = -3' },
          { id: 'd', label: 'D', text: 'm = 2' },
        ],
        hint: 'Lập phương trình hoành độ giao điểm, dùng định lý Vi-ét tính AB² = 5(x₁ - x₂)².',
        correctOptionId: 'b',
        explanation: 'PTHĐGĐ (x ≠ -1): 2x² + (m + 1)x + (m - 3) = 0 có Δ = (m - 3)² + 16 > 0 ∀m. Do A, B ∈ d nên AB² = 5(x₁ - x₂)² = (5/4)[(m - 3)² + 16], đạt giá trị nhỏ nhất khi m = 3.',
      },
    ],
  },

  {
    id: 'math12_l4',
    grade: 12,
    semester: 1,
    chapterTitle: 'Hình học Không gian: Khối đa diện',
    lessonNumber: 4,
    title: 'Thể tích Khối chóp, Khối lăng trụ và Tỉ số Thể tích Simson',
    estimatedMins: 26,
    rewardXp: 85,
    rewardGold: 42,
    objectives: [
      'Nhận diện được khối đa diện, phép dời hình, phân chia – lắp ghép đa diện và 5 loại khối đa diện đều.',
      'Tính thành thạo thể tích khối chóp, khối lăng trụ và khối hộp thông qua việc xác định chiều cao và diện tích đáy.',
      'Vận dụng chính xác định lý tỉ số thể tích Simson cho khối chóp tam giác và mở rộng bằng cách chia khối chóp đa giác.',
    ],
    markdownContent: `## I. Khái niệm Khối đa diện và Năm loại Khối đa diện đều
- **Hình đa diện** là hình được tạo bởi một số hữu hạn các đa giác thỏa mãn: hai đa giác bất kỳ hoặc không có điểm chung, hoặc có một đỉnh chung, hoặc có một cạnh chung; mỗi cạnh của đa giác nào cũng là cạnh chung của đúng hai đa giác.
- **Khối đa diện** là phần không gian được giới hạn bởi một hình đa diện, kể cả hình đa diện đó. Hai khối đa diện bằng nhau nếu có một phép dời hình biến khối này thành khối kia.
- **Khối đa diện đều loại $\\{p; q\\}$** là khối đa diện lồi có mỗi mặt là đa giác đều $p$ cạnh và mỗi đỉnh là đỉnh chung của đúng $q$ mặt. Chỉ có đúng **5 loại khối đa diện đều**:
  1. Tứ diện đều $\\{3; 3\\}$: 4 đỉnh, 6 cạnh, 4 mặt.
  2. Khối lập phương $\\{4; 3\\}$: 8 đỉnh, 12 cạnh, 6 mặt.
  3. Khối bát diện đều $\\{3; 4\\}$: 6 đỉnh, 12 cạnh, 8 mặt.
  4. Khối mười hai mặt đều $\\{5; 3\\}$: 20 đỉnh, 30 cạnh, 12 mặt.
  5. Khối hai mươi mặt đều $\\{3; 5\\}$: 12 đỉnh, 30 cạnh, 20 mặt.
  - Mọi khối đa diện lồi đều thỏa mãn **công thức Euler**: $Đ - C + M = 2$.

## II. Công thức Thể tích Khối chóp và Khối lăng trụ
- **Thể tích khối chóp:**
$$V_{\\text{chóp}} = \\frac{1}{3} S_{\\text{đáy}} \\cdot h$$
- **Thể tích khối lăng trụ** (bao gồm khối hộp chữ nhật, khối lập phương):
$$V_{\\text{lăng trụ}} = S_{\\text{đáy}} \\cdot h$$
- **Các công thức đặc biệt thường dùng:**
  - Hình hộp chữ nhật kích thước $a, b, c$: $V = abc$; hình lập phương cạnh $a$: $V = a^3$.
  - Khối tứ diện $S.ABC$ có $SA, SB, SC$ đôi một vuông góc: $V = \\frac{1}{6} SA \\cdot SB \\cdot SC$.
  - Khối tứ diện đều cạnh $a$: $V = \\frac{a^3\\sqrt{2}}{12}$.

## III. Tỉ số Thể tích Khối chóp tam giác (Định lý Simson)
Cho khối chóp tam giác $S.ABC$. Trên ba tia $SA, SB, SC$ lần lượt lấy ba điểm $A', B', C'$ khác đỉnh $S$. Khi đó:
$$\\frac{V_{S.A'B'C'}}{V_{S.ABC}} = \\frac{SA'}{SA} \\cdot \\frac{SB'}{SB} \\cdot \\frac{SC'}{SC}$$
- **Mở rộng cho khối chóp có đáy là hình bình hành $S.ABCD$:** Nếu một mặt phẳng cắt các cạnh $SA, SB, SC, SD$ tại $A', B', C', D'$ và đặt $x = \\frac{SA}{SA'}, y = \\frac{SB}{SB'}, z = \\frac{SC}{SC'}, t = \\frac{SD}{SD'}$ thì $x + z = y + t$ và ta tách khối chóp thành hai khối chóp tam giác (hoặc dùng công thức $\\frac{V_{S.A'B'C'D'}}{V_{S.ABCD}} = \\frac{x + y + z + t}{4xyzt}$).

> **Lưu ý lỗi sai thường gặp:** Rất nhiều học sinh quên hệ số $\\frac{1}{3}$ khi tính thể tích khối chóp hoặc áp dụng trực tiếp công thức tích tỉ số Simson cho khối chóp tứ giác $S.ABCD$ (điều này sai — bắt buộc phải phân chia khối chóp tứ giác thành hai khối chóp tam giác trước khi áp dụng định lý Simson).`,
    examples: [
      {
        id: 'ex_m12_4_1',
        title: 'Ví dụ 1: Tính thể tích khối chóp có cạnh bên vuông góc với đáy',
        problemMd: 'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, cạnh bên $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$. Tính thể tích khối chóp $S.ABCD$.',
        solutionMd: `1. Diện tích đáy hình vuông: $S_{ABCD} = a^2$.
2. Vì $SA \\perp (ABCD)$ nên chiều cao khối chóp là $h = SA = a\\sqrt{3}$.
3. Áp dụng công thức thể tích khối chóp:
$$V_{S.ABCD} = \\frac{1}{3} S_{ABCD} \\cdot SA = \\frac{1}{3} \\cdot a^2 \\cdot a\\sqrt{3} = \\frac{a^3\\sqrt{3}}{3}$$`,
      },
      {
        id: 'ex_m12_4_2',
        title: 'Ví dụ 2: Tính thể tích khối lăng trụ đứng đáy tam giác đều',
        problemMd: 'Cho khối lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ là tam giác đều cạnh $2a$ và cạnh bên $AA\' = 3a$. Tính thể tích khối lăng trụ.',
        solutionMd: `1. Diện tích tam giác đều cạnh $2a$:
$$S_{ABC} = \\frac{(2a)^2\\sqrt{3}}{4} = a^2\\sqrt{3}$$
2. Vì là lăng trụ đứng nên chiều cao bằng cạnh bên: $h = AA' = 3a$.
3. Thể tích khối lăng trụ:
$$V = S_{ABC} \\cdot h = a^2\\sqrt{3} \\cdot 3a = 3a^3\\sqrt{3}$$`,
      },
      {
        id: 'ex_m12_4_3',
        title: 'Ví dụ 3: Ứng dụng định lý tỉ số thể tích Simson',
        problemMd: 'Cho khối chóp $S.ABC$ có thể tích $V = 24$. Gọi $M$ là trung điểm $SA$, $N \\in SB$ sao cho $SN = \\frac{2}{3}SB$, $P \\in SC$ sao cho $SP = \\frac{1}{2}SC$. Tính thể tích khối chóp $S.MNP$.',
        solutionMd: `1. Áp dụng định lý tỉ số thể tích Simson cho hai khối chóp tam giác $S.MNP$ và $S.ABC$:
$$\\frac{V_{S.MNP}}{V_{S.ABC}} = \\frac{SM}{SA} \\cdot \\frac{SN}{SB} \\cdot \\frac{SP}{SC} = \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{1}{2} = \\frac{1}{6}$$
2. Suy ra thể tích khối chóp $S.MNP$:
$$V_{S.MNP} = \\frac{1}{6} V_{S.ABC} = \\frac{24}{6} = 4$$`,
      },
    ],
    exercises: [
      {
        id: 'm12_l4_q1',
        topicTag: 'the_tich_khoi_chop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Thể tích của khối chóp có diện tích đáy B = 12 và chiều cao h = 5 bằng bao nhiêu?',
        formula: 'V = \\frac{1}{3} B h',
        options: [
          { id: 'a', label: 'A', text: '60' },
          { id: 'b', label: 'B', text: '20' },
          { id: 'c', label: 'C', text: '30' },
          { id: 'd', label: 'D', text: '15' },
        ],
        hint: 'Thay B = 12 và h = 5 vào công thức V = (1/3)Bh.',
        correctOptionId: 'b',
        explanation: 'Thể tích khối chóp là V = (1/3)·12·5 = 20.',
      },
      {
        id: 'm12_l4_q2',
        topicTag: 'the_tich_lang_tru',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Thể tích của khối lăng trụ có diện tích đáy B = 9 và chiều cao h = 4 là:',
        formula: 'V = B \\cdot h',
        options: [
          { id: 'a', label: 'A', text: '12' },
          { id: 'b', label: 'B', text: '18' },
          { id: 'c', label: 'C', text: '36' },
          { id: 'd', label: 'D', text: '24' },
        ],
        hint: 'Thể tích khối lăng trụ không có hệ số 1/3.',
        correctOptionId: 'c',
        explanation: 'Thể tích khối lăng trụ là V = B·h = 9·4 = 36.',
      },
      {
        id: 'm12_l4_q3',
        topicTag: 'khoi_da_dien_deu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Khối bát diện đều thuộc loại khối đa diện đều nào và có bao nhiêu mặt?',
        options: [
          { id: 'a', label: 'A', text: 'Loại {3; 4}, gồm 8 mặt là tam giác đều' },
          { id: 'b', label: 'B', text: 'Loại {4; 3}, gồm 8 mặt là hình vuông' },
          { id: 'c', label: 'C', text: 'Loại {3; 3}, gồm 4 mặt là tam giác đều' },
          { id: 'd', label: 'D', text: 'Loại {3; 5}, gồm 20 mặt là tam giác đều' },
        ],
        hint: 'Mỗi mặt của bát diện đều là tam giác đều (p = 3) và mỗi đỉnh có 4 mặt gặp nhau (q = 4).',
        correctOptionId: 'a',
        explanation: 'Khối bát diện đều là khối đa diện đều loại {3; 4}, có 6 đỉnh, 12 cạnh và 8 mặt là tam giác đều.',
      },
      {
        id: 'm12_l4_q4',
        topicTag: 'the_tich_khoi_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Thể tích của khối hộp chữ nhật có ba kích thước lần lượt là 3, 4, 5 bằng:',
        options: [
          { id: 'a', label: 'A', text: '20' },
          { id: 'b', label: 'B', text: '30' },
          { id: 'c', label: 'C', text: '45' },
          { id: 'd', label: 'D', text: '60' },
        ],
        hint: 'Thể tích khối hộp chữ nhật bằng tích ba kích thước.',
        correctOptionId: 'd',
        explanation: 'V = a·b·c = 3·4·5 = 60.',
      },
      {
        id: 'm12_l4_q5',
        topicTag: 'the_tich_khoi_chop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho khối chóp tam giác đều S.ABC có cạnh đáy bằng a và chiều cao h = a√3. Thể tích khối chóp S.ABC bằng:',
        formula: 'a_{\\text{đáy}} = a, \\quad h = a\\sqrt{3}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{a^3\\sqrt{3}}{4}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{a^3}{4}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{3a^3}{4}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{a^3}{12}' },
        ],
        hint: 'Diện tích tam giác đều cạnh a là S = a²√3 / 4.',
        correctOptionId: 'b',
        explanation: 'S_ABC = a²√3/4. Suy ra V = (1/3)·(a²√3/4)·(a√3) = (1/3)·(3a³/4) = a³/4.',
      },
      {
        id: 'm12_l4_q6',
        topicTag: 'the_tich_khoi_chop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho khối chóp S.ABC có các cạnh bên SA, SB, SC đôi một vuông góc và SA = 2, SB = 3, SC = 4. Thể tích khối chóp S.ABC là:',
        formula: 'SA \\perp SB \\perp SC, \\quad SA = 2, SB = 3, SC = 4',
        options: [
          { id: 'a', label: 'A', text: '4' },
          { id: 'b', label: 'B', text: '8' },
          { id: 'c', label: 'C', text: '12' },
          { id: 'd', label: 'D', text: '24' },
        ],
        hint: 'Dùng công thức nhanh V = (1/6)·SA·SB·SC.',
        correctOptionId: 'a',
        explanation: 'Vì SA, SB, SC đôi một vuông góc nên V = (1/6)·SA·SB·SC = (1/6)·2·3·4 = 4.',
      },
      {
        id: 'm12_l4_q7',
        topicTag: 'ti_so_the_tich',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho tứ diện ABCD có thể tích bằng 36. Gọi M, N lần lượt là trung điểm của AB và AC. Thể tích khối chóp A.MND bằng:',
        options: [
          { id: 'a', label: 'A', text: '18' },
          { id: 'b', label: 'B', text: '12' },
          { id: 'c', label: 'C', text: '6' },
          { id: 'd', label: 'D', text: '9' },
        ],
        hint: 'Áp dụng định lý Simson với đỉnh chung là A: V_{A.MND}/V_{A.BCD} = (AM/AB)·(AN/AC)·(AD/AD).',
        correctOptionId: 'd',
        explanation: 'Ta có V_{A.MND}/V_{A.BCD} = (1/2)·(1/2)·1 = 1/4 ⇒ V_{A.MND} = 36/4 = 9.',
      },
      {
        id: 'm12_l4_q8',
        topicTag: 'the_tich_khoi_chop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình chóp S.ABCD có đáy ABCD là hình vuông cạnh a, SA ⊥ (ABCD) và góc giữa SC với mặt phẳng đáy bằng 45°. Thể tích khối chóp S.ABCD bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{a^3}{3}' },
          { id: 'b', label: 'B', text: '', formula: 'a^3\\sqrt{2}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{a^3\\sqrt{2}}{3}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{a^3\\sqrt{2}}{6}' },
        ],
        hint: 'Hình chiếu của SC lên (ABCD) là AC = a√2, từ góc 45° suy ra SA = AC.',
        correctOptionId: 'c',
        explanation: 'Đường chéo AC = a√2. Góc giữa SC và (ABCD) là góc SCA = 45° ⇒ SA = AC·tan 45° = a√2. Vậy V = (1/3)·a²·a√2 = a³√2 / 3.',
      },
      {
        id: 'm12_l4_q9',
        topicTag: 'tu_dien_deu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Thể tích của khối tứ diện đều có độ dài cạnh bằng 2a là:',
        formula: 'V_{\\text{tứ diện đều}} \\text{ với cạnh } 2a',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{2a^3\\sqrt{2}}{3}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{a^3\\sqrt{2}}{3}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{2a^3\\sqrt{3}}{3}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{4a^3\\sqrt{2}}{3}' },
        ],
        hint: 'Dùng công thức V = x³√2 / 12 với độ dài cạnh x = 2a.',
        correctOptionId: 'a',
        explanation: 'Thể tích khối tứ diện đều cạnh x là x³√2/12. Thay x = 2a ta được V = (8a³√2)/12 = 2a³√2 / 3.',
      },
      {
        id: 'm12_l4_q10',
        topicTag: 'ti_so_the_tich',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho hình chóp S.ABCD có đáy ABCD là hình bình hành và thể tích bằng 48. Gọi M, N lần lượt là trung điểm của SA, SC. Mặt phẳng (BMN) cắt cạnh SD tại P. Thể tích khối chóp S.BMPN bằng:',
        options: [
          { id: 'a', label: 'A', text: '12' },
          { id: 'b', label: 'B', text: '6' },
          { id: 'c', label: 'C', text: '10' },
          { id: 'd', label: 'D', text: '8' },
        ],
        hint: 'Tìm tỉ số SP/SD bằng tính chất đáy hình bình hành SA/SM + SC/SN = SB/SB + SD/SP, rồi tách thành 2 chóp tam giác S.BMN và S.PMN.',
        correctOptionId: 'd',
        explanation: 'Ta có SA/SM + SC/SN = SB/SB + SD/SP ⇔ 2 + 2 = 1 + SD/SP ⇒ SP/SD = 1/3. Tách V_{S.BMPN} = V_{S.BMN} + V_{S.PMN}. Vì V_{S.BAC} = V_{S.DAC} = 24 nên V_{S.BMN} = 24·(1·1/2·1/2) = 6 và V_{S.PMN} = 24·(1/3·1/2·1/2) = 2. Tổng V_{S.BMPN} = 8.',
      },
    ],
  },

  {
    id: 'math12_l5',
    grade: 12,
    semester: 1,
    chapterTitle: 'Hình học Không gian: Khối tròn xoay',
    lessonNumber: 5,
    title: 'Diện tích và Thể tích Khối Nón, Khối Trụ, Khối Cầu',
    estimatedMins: 24,
    rewardXp: 80,
    rewardGold: 40,
    objectives: [
      'Nắm vững khái niệm mặt tròn xoay, khối tròn xoay và ghi nhớ chính xác hệ thống công thức của nón, trụ, cầu.',
      'Giải được các bài toán thiết diện qua trục, thiết diện qua đỉnh hình nón và giao tuyến mặt phẳng với mặt cầu.',
      'Vận dụng kiến thức về khối nón, khối trụ, khối cầu để giải các bài toán ngoại tiếp, nội tiếp và ứng dụng thực tế.',
    ],
    markdownContent: `## I. Hình nón và Khối nón tròn xoay
Khi quay tam giác vuông $SOM$ quanh cạnh góc vuông $SO$ cố định, ta thu được **hình nón tròn xoay** với chiều cao $h = SO$, bán kính đáy $r = OM$ và độ dài đường sinh $l = SM$:
- Hệ thức Pitago: $l^2 = r^2 + h^2$.
- **Diện tích xung quanh:** $S_{xq} = \\pi r l$.
- **Diện tích toàn phần:** $S_{tp} = \\pi r l + \\pi r^2$.
- **Thể tích khối nón:**
$$V_{\\text{nón}} = \\frac{1}{3} \\pi r^2 h$$
- Thiết diện đi qua trục của hình nón là một tam giác cân có cạnh bên bằng $l$ và cạnh đáy bằng $2r$.

## II. Hình trụ và Khối trụ tròn xoay
Khi quay hình chữ nhật $ABCD$ quanh cạnh $AD$ cố định, ta thu được **hình trụ tròn xoay** có chiều cao $h = l = AD$ và bán kính đáy $r = AB$:
- **Diện tích xung quanh:** $S_{xq} = 2\\pi r h$.
- **Diện tích toàn phần:** $S_{tp} = 2\\pi r h + 2\\pi r^2$.
- **Thể tích khối trụ:**
$$V_{\\text{trụ}} = \\pi r^2 h$$
- Thiết diện đi qua trục của hình trụ là một hình chữ nhật có kích thước $2r \\times h$.

## III. Mặt cầu và Khối cầu
Mặt cầu tâm $O$, bán kính $R$ là tập hợp các điểm $M$ trong không gian thỏa mãn $OM = R$:
- **Diện tích mặt cầu:** $S_{\\text{cầu}} = 4\\pi R^2$.
- **Thể tích khối cầu:**
$$V_{\\text{cầu}} = \\frac{4}{3} \\pi R^3$$
- **Giao của mặt phẳng $(P)$ và mặt cầu $S(O; R)$:** Gọi $d = d(O, (P))$. Nếu $d < R$ thì $(P)$ cắt mặt cầu theo một đường tròn có bán kính:
$$r = \\sqrt{R^2 - d^2}$$
- **Mặt cầu ngoại tiếp hình hộp chữ nhật** kích thước $a, b, c$ có bán kính $R = \\frac{1}{2}\\sqrt{a^2 + b^2 + c^2}$.

> **Lưu ý lỗi sai thường gặp:** Cần phân biệt rõ đường sinh $l$ và chiều cao $h$ trong hình nón ($l > h$, còn trong hình trụ thì $l = h$). Khi tính $S_{tp}$ của hình trụ phải cộng diện tích **hai** mặt đáy ($2\\pi r^2$), và tránh nhầm lẫn giữa bán kính $R$ với đường kính $2R$ khi đọc đề bài mặt cầu.`,
    examples: [
      {
        id: 'ex_m12_5_1',
        title: 'Ví dụ 1: Tính diện tích xung quanh và thể tích khối nón',
        problemMd: 'Cho hình nón có bán kính đáy $r = 3\\text{ cm}$ và chiều cao $h = 4\\text{ cm}$. Tính độ dài đường sinh, diện tích xung quanh và thể tích khối nón.',
        solutionMd: `1. Độ dài đường sinh:
$$l = \\sqrt{r^2 + h^2} = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$$
2. Diện tích xung quanh:
$$S_{xq} = \\pi r l = \\pi \\cdot 3 \\cdot 5 = 15\\pi\\text{ cm}^2$$
3. Thể tích khối nón:
$$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi \\cdot 3^2 \\cdot 4 = 12\\pi\\text{ cm}^3$$`,
      },
      {
        id: 'ex_m12_5_2',
        title: 'Ví dụ 2: Hình trụ có thiết diện qua trục là hình vuông',
        problemMd: 'Cho hình trụ có thiết diện qua trục là hình vuông cạnh $6\\text{ cm}$. Tính diện tích toàn phần và thể tích khối trụ đó.',
        solutionMd: `1. Thiết diện qua trục là hình vuông cạnh $6\\text{ cm}$ suy ra $h = 6\\text{ cm}$ và đường kính đáy $2r = 6\\text{ cm} \\Rightarrow r = 3\\text{ cm}$.
2. Diện tích toàn phần:
$$S_{tp} = 2\\pi r h + 2\\pi r^2 = 2\\pi \\cdot 3 \\cdot 6 + 2\\pi \\cdot 3^2 = 36\\pi + 18\\pi = 54\\pi\\text{ cm}^2$$
3. Thể tích khối trụ:
$$V = \\pi r^2 h = \\pi \\cdot 3^2 \\cdot 6 = 54\\pi\\text{ cm}^3$$`,
      },
      {
        id: 'ex_m12_5_3',
        title: 'Ví dụ 3: Thiết diện mặt phẳng cắt mặt cầu và thể tích khối cầu',
        problemMd: 'Cho mặt cầu tâm $O$ bán kính $R = 5$ bị cắt bởi mặt phẳng $(P)$ cách tâm $O$ một khoảng $d = 3$. Tính diện tích hình tròn giao tuyến và thể tích khối cầu.',
        solutionMd: `1. Bán kính đường tròn giao tuyến:
$$r = \\sqrt{R^2 - d^2} = \\sqrt{5^2 - 3^2} = 4$$
2. Diện tích hình tròn giao tuyến: $S_{\\text{tròn}} = \\pi r^2 = 16\\pi$.
3. Thể tích khối cầu:
$$V_{\\text{cầu}} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi \\cdot 5^3 = \\frac{500\\pi}{3}$$`,
      },
    ],
    exercises: [
      {
        id: 'm12_l5_q1',
        topicTag: 'the_tich_khoi_non',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Thể tích của khối nón có bán kính đáy r = 2 và chiều cao h = 6 bằng:',
        formula: 'V = \\frac{1}{3}\\pi r^2 h',
        options: [
          { id: 'a', label: 'A', text: '', formula: '8\\pi' },
          { id: 'b', label: 'B', text: '', formula: '24\\pi' },
          { id: 'c', label: 'C', text: '', formula: '12\\pi' },
          { id: 'd', label: 'D', text: '', formula: '4\\pi' },
        ],
        hint: 'Thay r = 2, h = 6 vào công thức V = (1/3)πr²h.',
        correctOptionId: 'a',
        explanation: 'V = (1/3)π·2²·6 = 8π.',
      },
      {
        id: 'm12_l5_q2',
        topicTag: 'dien_tich_hinh_tru',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Diện tích xung quanh của hình trụ có bán kính đáy r = 4 và chiều cao h = 5 bằng:',
        formula: 'S_{xq} = 2\\pi r h',
        options: [
          { id: 'a', label: 'A', text: '', formula: '20\\pi' },
          { id: 'b', label: 'B', text: '', formula: '80\\pi' },
          { id: 'c', label: 'C', text: '', formula: '40\\pi' },
          { id: 'd', label: 'D', text: '', formula: '72\\pi' },
        ],
        hint: 'Áp dụng công thức S_xq = 2πrh.',
        correctOptionId: 'c',
        explanation: 'S_xq = 2π·4·5 = 40π.',
      },
      {
        id: 'm12_l5_q3',
        topicTag: 'dien_tich_mat_cau',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Diện tích của mặt cầu có bán kính R = 3 bằng:',
        formula: 'S = 4\\pi R^2',
        options: [
          { id: 'a', label: 'A', text: '', formula: '12\\pi' },
          { id: 'b', label: 'B', text: '', formula: '36\\pi' },
          { id: 'c', label: 'C', text: '', formula: '9\\pi' },
          { id: 'd', label: 'D', text: '', formula: '18\\pi' },
        ],
        hint: 'Sử dụng công thức diện tích mặt cầu S = 4πR².',
        correctOptionId: 'b',
        explanation: 'S = 4π·3² = 36π.',
      },
      {
        id: 'm12_l5_q4',
        topicTag: 'the_tich_khoi_cau',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Thể tích của khối cầu có đường kính bằng 6 là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '288\\pi' },
          { id: 'b', label: 'B', text: '', formula: '18\\pi' },
          { id: 'c', label: 'C', text: '', formula: '24\\pi' },
          { id: 'd', label: 'D', text: '', formula: '36\\pi' },
        ],
        hint: 'Đường kính bằng 6 suy ra bán kính R = 3, sau đó tính V = (4/3)πR³.',
        correctOptionId: 'd',
        explanation: 'Bán kính R = 6/2 = 3. Thể tích khối cầu là V = (4/3)π·3³ = 36π.',
      },
      {
        id: 'm12_l5_q5',
        topicTag: 'the_tich_khoi_non',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình nón có bán kính đáy r = 5 và độ dài đường sinh l = 13. Thể tích khối nón bằng:',
        formula: 'r = 5, \\quad l = 13',
        options: [
          { id: 'a', label: 'A', text: '', formula: '300\\pi' },
          { id: 'b', label: 'B', text: '', formula: '100\\pi' },
          { id: 'c', label: 'C', text: '', formula: '65\\pi' },
          { id: 'd', label: 'D', text: '', formula: '120\\pi' },
        ],
        hint: 'Tính chiều cao h = √(l² - r²) trước khi áp dụng công thức thể tích.',
        correctOptionId: 'b',
        explanation: 'Chiều cao h = √(13² - 5²) = 12. Thể tích khối nón là V = (1/3)π·5²·12 = 100π.',
      },
      {
        id: 'm12_l5_q6',
        topicTag: 'dien_tich_hinh_tru',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Quay hình chữ nhật ABCD có AB = 3, AD = 4 quanh cạnh AD ta thu được khối trụ có diện tích toàn phần bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '42\\pi' },
          { id: 'b', label: 'B', text: '', formula: '24\\pi' },
          { id: 'c', label: 'C', text: '', formula: '33\\pi' },
          { id: 'd', label: 'D', text: '', formula: '56\\pi' },
        ],
        hint: 'Trục quay AD cho h = AD = 4 và bán kính đáy r = AB = 3; nhớ cộng hai đáy.',
        correctOptionId: 'a',
        explanation: 'Ta có r = 3, h = 4. Diện tích toàn phần S_tp = 2πrh + 2πr² = 2π·3·4 + 2π·9 = 24π + 18π = 42π.',
      },
      {
        id: 'm12_l5_q7',
        topicTag: 'mat_cau_giao_tuyen',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Mặt phẳng (P) cắt mặt cầu (S) bán kính R = 10 theo giao tuyến là đường tròn có chu vi bằng 12π. Khoảng cách từ tâm mặt cầu đến mặt phẳng (P) bằng:',
        options: [
          { id: 'a', label: 'A', text: '6' },
          { id: 'b', label: 'B', text: '4' },
          { id: 'c', label: 'C', text: '8' },
          { id: 'd', label: 'D', text: '', formula: '2\\sqrt{10}' },
        ],
        hint: 'Từ chu vi C = 2πr = 12π tìm bán kính giao tuyến r, rồi tính d = √(R² - r²).',
        correctOptionId: 'c',
        explanation: 'Ta có 2πr = 12π ⇒ r = 6. Suy ra d = √(R² - r²) = √(10² - 6²) = 8.',
      },
      {
        id: 'm12_l5_q8',
        topicTag: 'thiet_dien_hinh_non',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình nón có thiết diện qua trục là tam giác đều cạnh 2a. Diện tích toàn phần của hình nón bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '2\\pi a^2' },
          { id: 'b', label: 'B', text: '', formula: '4\\pi a^2' },
          { id: 'c', label: 'C', text: '', formula: '6\\pi a^2' },
          { id: 'd', label: 'D', text: '', formula: '3\\pi a^2' },
        ],
        hint: 'Thiết diện qua trục là tam giác đều cạnh 2a nên đường sinh l = 2a và đường kính đáy 2r = 2a.',
        correctOptionId: 'd',
        explanation: 'Ta có l = 2a và r = a. Diện tích toàn phần là S_tp = πrl + πr² = πa(2a) + πa² = 3πa².',
      },
      {
        id: 'm12_l5_q9',
        topicTag: 'mat_cau_ngoai_tiep',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Thể tích khối cầu ngoại tiếp hình hộp chữ nhật có ba kích thước 2, 3, 6 bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{343\\pi}{3}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{343\\pi}{6}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{49\\pi}{2}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{1372\\pi}{3}' },
        ],
        hint: 'Đường kính mặt cầu ngoại tiếp bằng đường chéo hình hộp chữ nhật: 2R = √(a² + b² + c²).',
        correctOptionId: 'b',
        explanation: 'Độ dài đường chéo là √(2² + 3² + 6²) = √49 = 7 ⇒ R = 7/2. Thể tích khối cầu V = (4/3)π·(7/2)³ = 343π/6.',
      },
      {
        id: 'm12_l5_q10',
        topicTag: 'thiet_dien_hinh_non',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho hình nón có chiều cao h = 4 và bán kính đáy r = 5. Một mặt phẳng đi qua đỉnh S của hình nón và cắt đường tròn đáy theo dây cung AB = 6. Diện tích thiết diện ΔSAB bằng:',
        options: [
          { id: 'a', label: 'A', text: '12' },
          { id: 'b', label: 'B', text: '', formula: '24\\sqrt{2}' },
          { id: 'c', label: 'C', text: '', formula: '12\\sqrt{2}' },
          { id: 'd', label: 'D', text: '24' },
        ],
        hint: 'Gọi H là trung điểm AB, tính OH = √(r² - (AB/2)²), sau đó tính SH = √(SO² + OH²) và S_SAB = (1/2)AB·SH.',
        correctOptionId: 'c',
        explanation: 'Gọi O là tâm đáy và H là trung điểm AB ⇒ OH = √(5² - 3²) = 4. Vì SO ⊥ đáy nên SH = √(SO² + OH²) = √(4² + 4²) = 4√2. Diện tích S_SAB = (1/2)·6·4√2 = 12√2.',
      },
    ],
  },

  // ==================== HỌC KỲ 2 ====================
  {
    id: 'math12_l6',
    grade: 12,
    semester: 2,
    chapterTitle: 'Chương IV: Nguyên hàm & Tích phân',
    lessonNumber: 6,
    title: 'Nguyên hàm, Tích phân và Các phương pháp tính',
    estimatedMins: 28,
    rewardXp: 90,
    rewardGold: 45,
    objectives: [
      'Ghi nhớ và áp dụng thành thạo bảng nguyên hàm của các hàm số sơ cấp cơ bản và nguyên hàm hàm hợp bậc nhất.',
      'Hiểu định nghĩa tích phân theo công thức Newton–Leibniz và vận dụng linh hoạt các tính chất tuyến tính, tách cận, đổi cận.',
      'Sử dụng thuần thục phương pháp đổi biến số và phương pháp tích phân từng phần để tính nguyên hàm và tích phân.',
    ],
    markdownContent: `## I. Nguyên hàm và Bảng Nguyên hàm cơ bản
Hàm số $F(x)$ gọi là một **nguyên hàm** của $f(x)$ trên khoảng $K$ nếu $F'(x) = f(x)$ với mọi $x \\in K$. Họ tất cả nguyên hàm ký hiệu $\\int f(x)\\,dx = F(x) + C$ ($C \\in \\mathbb{R}$).

| Hàm số $f(x)$ | Nguyên hàm $\\int f(x)\\,dx$ | Hàm hợp $f(ax + b)$ ($a \\neq 0$) |
| :--- | :--- | :--- |
| $x^\\alpha$ ($\\alpha \\neq -1$) | $\\frac{x^{\\alpha+1}}{\\alpha+1} + C$ | $\\frac{1}{a} \\cdot \\frac{(ax+b)^{\\alpha+1}}{\\alpha+1} + C$ |
| $\\frac{1}{x}$ | $\\ln|x| + C$ | $\\frac{1}{a}\\ln|ax+b| + C$ |
| $e^x$ | $e^x + C$ | $\\frac{1}{a}e^{ax+b} + C$ |
| $a^x$ ($0 < a \\neq 1$) | $\\frac{a^x}{\\ln a} + C$ | $\\frac{1}{k}\\cdot\\frac{a^{kx+b}}{\\ln a} + C$ |
| $\\sin x$ | $-\\cos x + C$ | $-\\frac{1}{a}\\cos(ax+b) + C$ |
| $\\cos x$ | $\\sin x + C$ | $\\frac{1}{a}\\sin(ax+b) + C$ |
| $\\frac{1}{\\cos^2 x}$ | $\\tan x + C$ | $\\frac{1}{a}\\tan(ax+b) + C$ |

## II. Tích phân và Công thức Newton–Leibniz
Cho $f(x)$ liên tục trên $[a; b]$ và $F(x)$ là một nguyên hàm của $f(x)$ trên $[a; b]$. Khi đó:
$$\\int_a^b f(x)\\,dx = F(x)\\Big|_a^b = F(b) - F(a)$$
- **Các tính chất quan trọng:**
  - $\\int_a^a f(x)\\,dx = 0$; $\\quad \\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$.
  - $\\int_a^b [k f(x) \\pm m g(x)]\\,dx = k\\int_a^b f(x)\\,dx \\pm m\\int_a^b g(x)\\,dx$.
  - Tách cận: $\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx$.
  - Tích phân không phụ thuộc vào ký hiệu biến số: $\\int_a^b f(x)\\,dx = \\int_a^b f(t)\\,dt$.

## III. Hai Phương pháp Tính Nguyên hàm và Tích phân
1. **Phương pháp đổi biến số:**
   - Đặt $u = u(x) \\Rightarrow du = u'(x)\\,dx$.
   - Với tích phân xác định: **bắt buộc đổi cận** ($x = a \\Rightarrow u = u(a)$, $x = b \\Rightarrow u = u(b)$) và không cần quay lại biến cũ $x$.
2. **Phương pháp từng phần:**
$$\\int u\\,dv = uv - \\int v\\,du, \\qquad \\int_a^b u\\,dv = uv\\Big|_a^b - \\int_a^b v\\,du$$
   - Thứ tự ưu tiên đặt $u$: **Nhất lô** ($\\ln x$) – **Nhì đa** (đa thức $P(x)$) – **Tam lượng** ($\\sin x, \\cos x$) – **Tứ mũ** ($e^x, a^x$).

> **Lưu ý lỗi sai thường gặp:** Quên hệ số $\\frac{1}{a}$ khi lấy nguyên hàm của hàm hợp $f(ax + b)$; quên hằng số $+C$ khi tìm họ nguyên hàm; quên dấu giá trị tuyệt đối trong $\\ln|x|$; hoặc quên đổi cận tích phân sau khi đặt biến phụ $u = u(x)$.`,
    examples: [
      {
        id: 'ex_m12_6_1',
        title: 'Ví dụ 1: Tìm nguyên hàm thỏa mãn điều kiện cho trước',
        problemMd: 'Tìm nguyên hàm $F(x)$ của hàm số $f(x) = 3x^2 - \\frac{2}{x} + e^{2x}$ trên $(0; +\\infty)$, biết $F(1) = \\frac{e^2}{2}$.',
        solutionMd: `1. Tìm họ nguyên hàm trên $(0; +\\infty)$:
$$F(x) = \\int \\left(3x^2 - \\frac{2}{x} + e^{2x}\\right)dx = x^3 - 2\\ln x + \\frac{1}{2}e^{2x} + C$$
2. Sử dụng điều kiện $F(1) = \\frac{e^2}{2}$:
$$1^3 - 2\\ln 1 + \\frac{1}{2}e^2 + C = \\frac{e^2}{2} \\iff 1 + C = 0 \\iff C = -1$$
3. Kết luận: $F(x) = x^3 - 2\\ln x + \\frac{1}{2}e^{2x} - 1$.`,
      },
      {
        id: 'ex_m12_6_2',
        title: 'Ví dụ 2: Tính tích phân bằng phương pháp đổi biến số',
        problemMd: 'Tính tích phân $I = \\int_0^1 x\\sqrt{x^2 + 1}\\,dx$.',
        solutionMd: `1. Đặt $u = \\sqrt{x^2 + 1} \\Rightarrow u^2 = x^2 + 1 \\Rightarrow 2u\\,du = 2x\\,dx \\Rightarrow x\\,dx = u\\,du$.
2. Đổi cận: $x = 0 \\Rightarrow u = 1$; $\\; x = 1 \\Rightarrow u = \\sqrt{2}$.
3. Thay vào tích phân:
$$I = \\int_1^{\\sqrt{2}} u \\cdot u\\,du = \\int_1^{\\sqrt{2}} u^2\\,du = \\left.\\frac{u^3}{3}\\right|_1^{\\sqrt{2}} = \\frac{2\\sqrt{2} - 1}{3}$$`,
      },
      {
        id: 'ex_m12_6_3',
        title: 'Ví dụ 3: Tính tích phân bằng phương pháp từng phần',
        problemMd: 'Tính tích phân $J = \\int_1^e x\\ln x\\,dx$.',
        solutionMd: `1. Theo quy tắc ưu tiên (Nhất lô – Nhì đa), đặt:
$$\\begin{cases} u = \\ln x \\\\ dv = x\\,dx \\end{cases} \\implies \\begin{cases} du = \\frac{1}{x}\\,dx \\\\ v = \\frac{x^2}{2} \\end{cases}$$
2. Áp dụng công thức tích phân từng phần:
$$J = \\left.\\frac{x^2}{2}\\ln x\\right|_1^e - \\int_1^e \\frac{x^2}{2} \\cdot \\frac{1}{x}\\,dx = \\frac{e^2}{2} - \\int_1^e \\frac{x}{2}\\,dx = \\frac{e^2}{2} - \\left.\\frac{x^2}{4}\\right|_1^e = \\frac{e^2}{2} - \\frac{e^2 - 1}{4} = \\frac{e^2 + 1}{4}$$`,
      },
    ],
    exercises: [
      {
        id: 'm12_l6_q1',
        topicTag: 'nguyen_ham_co_ban',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Họ nguyên hàm của hàm số f(x) = 4x³ + 2x là:',
        formula: '\\int (4x^3 + 2x)\\,dx',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'x^4 + x^2 + C' },
          { id: 'b', label: 'B', text: '', formula: '12x^2 + 2 + C' },
          { id: 'c', label: 'C', text: '', formula: '4x^4 + 2x^2 + C' },
          { id: 'd', label: 'D', text: '', formula: 'x^4 + 2x^2 + C' },
        ],
        hint: 'Áp dụng công thức ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C.',
        correctOptionId: 'a',
        explanation: '∫(4x³ + 2x)dx = 4·(x⁴/4) + 2·(x²/2) + C = x⁴ + x² + C.',
      },
      {
        id: 'm12_l6_q2',
        topicTag: 'nguyen_ham_ham_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Họ nguyên hàm của hàm số f(x) = cos 2x là:',
        formula: '\\int \\cos 2x\\,dx',
        options: [
          { id: 'a', label: 'A', text: '', formula: '2\\sin 2x + C' },
          { id: 'b', label: 'B', text: '', formula: '-\\frac{1}{2}\\sin 2x + C' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{1}{2}\\sin 2x + C' },
          { id: 'd', label: 'D', text: '', formula: '\\sin 2x + C' },
        ],
        hint: 'Nhớ hệ số 1/a khi lấy nguyên hàm của cos(ax).',
        correctOptionId: 'c',
        explanation: 'Ta có ∫cos(ax)dx = (1/a)sin(ax) + C, nên ∫cos 2x dx = (1/2)sin 2x + C.',
      },
      {
        id: 'm12_l6_q3',
        topicTag: 'tich_phan_co_ban',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Giá trị của tích phân sau bằng bao nhiêu?',
        formula: 'I = \\int_1^2 (3x^2 - 1)\\,dx',
        options: [
          { id: 'a', label: 'A', text: '7' },
          { id: 'b', label: 'B', text: '6' },
          { id: 'c', label: 'C', text: '5' },
          { id: 'd', label: 'D', text: '8' },
        ],
        hint: 'Tìm nguyên hàm F(x) = x³ - x rồi tính F(2) - F(1).',
        correctOptionId: 'b',
        explanation: 'I = [x³ - x]₁² = (2³ - 2) - (1³ - 1) = 6 - 0 = 6.',
      },
      {
        id: 'm12_l6_q4',
        topicTag: 'tinh_chat_tich_phan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Biết ∫₀² f(x)dx = 5 và ∫₂⁵ f(x)dx = -2. Khi đó ∫₀⁵ f(x)dx bằng:',
        formula: '\\int_0^2 f(x)\\,dx = 5, \\quad \\int_2^5 f(x)\\,dx = -2',
        options: [
          { id: 'a', label: 'A', text: '7' },
          { id: 'b', label: 'B', text: '-7' },
          { id: 'c', label: 'C', text: '-3' },
          { id: 'd', label: 'D', text: '3' },
        ],
        hint: 'Áp dụng tính chất cộng cận tích phân: ∫₀⁵ = ∫₀² + ∫₂⁵.',
        correctOptionId: 'd',
        explanation: '∫₀⁵ f(x)dx = ∫₀² f(x)dx + ∫₂⁵ f(x)dx = 5 + (-2) = 3.',
      },
      {
        id: 'm12_l6_q5',
        topicTag: 'tich_phan_doi_bien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tính giá trị của tích phân sau:',
        formula: 'I = \\int_0^{\\pi/2} \\sin x \\cdot \\cos^2 x\\,dx',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{3}' },
          { id: 'b', label: 'B', text: '', formula: '-\\frac{1}{3}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{1}{2}' },
          { id: 'd', label: 'D', text: '1' },
        ],
        hint: 'Đặt u = cos x ⇒ du = -sin x dx, và nhớ đổi cận.',
        correctOptionId: 'a',
        explanation: 'Đặt u = cos x ⇒ du = -sin x dx. Khi x = 0 thì u = 1; khi x = π/2 thì u = 0. Suy ra I = ∫₁⁰ (-u²)du = ∫₀¹ u² du = 1/3.',
      },
      {
        id: 'm12_l6_q6',
        topicTag: 'tich_phan_tung_phan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị của tích phân từng phần sau bằng:',
        formula: 'I = \\int_0^1 x e^x\\,dx',
        options: [
          { id: 'a', label: 'A', text: 'e' },
          { id: 'b', label: 'B', text: 'e - 1' },
          { id: 'c', label: 'C', text: '1' },
          { id: 'd', label: 'D', text: '2e - 1' },
        ],
        hint: 'Đặt u = x và dv = eˣ dx rồi áp dụng công thức từng phần.',
        correctOptionId: 'c',
        explanation: 'Đặt u = x ⇒ du = dx; dv = eˣ dx ⇒ v = eˣ. Khi đó I = [xeˣ]₀¹ - ∫₀¹ eˣ dx = e - (e - 1) = 1.',
      },
      {
        id: 'm12_l6_q7',
        topicTag: 'tich_phan_co_ban',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tính giá trị của tích phân dưới đây:',
        formula: 'I = \\int_1^2 \\frac{2x + 1}{x}\\,dx',
        options: [
          { id: 'a', label: 'A', text: '', formula: '1 + \\ln 2' },
          { id: 'b', label: 'B', text: '', formula: '2 + \\ln 2' },
          { id: 'c', label: 'C', text: '', formula: '2 + 2\\ln 2' },
          { id: 'd', label: 'D', text: '', formula: '4 + \\ln 2' },
        ],
        hint: 'Tách phân thức (2x + 1)/x = 2 + 1/x trước khi lấy nguyên hàm.',
        correctOptionId: 'b',
        explanation: 'I = ∫₁² (2 + 1/x)dx = [2x + ln x]₁² = (4 + ln 2) - (2 + 0) = 2 + ln 2.',
      },
      {
        id: 'm12_l6_q8',
        topicTag: 'nguyen_ham_ham_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho F(x) là một nguyên hàm của hàm số f(x) = 1/(2x - 1) trên (1/2; +∞) thỏa mãn F(1) = 3. Giá trị F(5) bằng:',
        formula: 'f(x) = \\frac{1}{2x - 1}, \\quad F(1) = 3',
        options: [
          { id: 'a', label: 'A', text: '', formula: '2\\ln 3 + 3' },
          { id: 'b', label: 'B', text: '', formula: '\\ln 9 + 3' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{1}{2}\\ln 5 + 3' },
          { id: 'd', label: 'D', text: '', formula: '\\ln 3 + 3' },
        ],
        hint: 'F(x) = (1/2)ln(2x - 1) + C; tìm C từ F(1) = 3 rồi tính F(5).',
        correctOptionId: 'd',
        explanation: 'F(x) = (1/2)ln(2x - 1) + C. Do F(1) = (1/2)ln 1 + C = 3 ⇒ C = 3. Suy ra F(5) = (1/2)ln 9 + 3 = ln 3 + 3.',
      },
      {
        id: 'm12_l6_q9',
        topicTag: 'tich_phan_ham_an',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho hàm số f(x) liên tục trên ℝ thỏa mãn ∫₀¹ f(2x + 1)dx = 6. Tính tích phân I = ∫₁³ f(t)dt.',
        formula: '\\int_0^1 f(2x + 1)\\,dx = 6 \\implies \\int_1^3 f(t)\\,dt = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '3' },
          { id: 'b', label: 'B', text: '12' },
          { id: 'c', label: 'C', text: '6' },
          { id: 'd', label: 'D', text: '24' },
        ],
        hint: 'Đặt t = 2x + 1 ⇒ dt = 2dx và đổi cận từ [0; 1] sang [1; 3].',
        correctOptionId: 'b',
        explanation: 'Đặt t = 2x + 1 ⇒ dx = (1/2)dt; x = 0 ⇒ t = 1, x = 1 ⇒ t = 3. Khi đó 6 = (1/2)∫₁³ f(t)dt ⇒ ∫₁³ f(t)dt = 12.',
      },
      {
        id: 'm12_l6_q10',
        topicTag: 'tich_phan_ham_an',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho hàm số f(x) liên tục trên ℝ thỏa mãn f(x) + f(2 - x) = 6x² - 12x + 8 với mọi x ∈ ℝ. Giá trị của I = ∫₀² f(x)dx bằng:',
        formula: 'f(x) + f(2 - x) = 6x^2 - 12x + 8',
        options: [
          { id: 'a', label: 'A', text: '8' },
          { id: 'b', label: 'B', text: '2' },
          { id: 'c', label: 'C', text: '4' },
          { id: 'd', label: 'D', text: '6' },
        ],
        hint: 'Sử dụng phép đổi biến đối xứng t = 2 - x để chứng minh ∫₀² f(2 - x)dx = ∫₀² f(x)dx = I.',
        correctOptionId: 'c',
        explanation: 'Đặt t = 2 - x ta có ∫₀² f(2 - x)dx = ∫₀² f(t)dt = I. Suy ra 2I = ∫₀² [f(x) + f(2 - x)]dx = ∫₀² (6x² - 12x + 8)dx = [2x³ - 6x² + 8x]₀² = 16 - 24 + 16 = 8 ⇒ I = 4.',
      },
    ],
  },

  {
    id: 'math12_l7',
    grade: 12,
    semester: 2,
    chapterTitle: 'Chương IV: Ứng dụng Tích phân',
    lessonNumber: 7,
    title: 'Tính Diện tích hình phẳng và Thể tích vật thể tròn xoay',
    estimatedMins: 25,
    rewardXp: 85,
    rewardGold: 42,
    objectives: [
      'Thiết lập và tính chính xác diện tích hình phẳng giới hạn bởi một hoặc nhiều đồ thị hàm số bằng tích phân.',
      'Tính được thể tích vật thể theo diện tích thiết diện $S(x)$ và thể tích khối tròn xoay khi quay quanh trục $Ox$ hoặc $Oy$.',
      'Vận dụng ứng dụng tích phân vào các bài toán thực tế như tính quãng đường chuyển động từ đồ thị vận tốc.',
    ],
    markdownContent: `## I. Tính Diện tích Hình phẳng
1. **Hình phẳng giới hạn bởi đồ thị $y = f(x)$, trục hoành $Ox$ và hai đường thẳng $x = a, x = b$ ($a < b$):**
$$S = \\int_a^b |f(x)|\\,dx$$
2. **Hình phẳng giới hạn bởi hai đồ thị $y = f(x)$, $y = g(x)$ và hai đường thẳng $x = a, x = b$ ($a < b$):**
$$S = \\int_a^b |f(x) - g(x)|\\,dx$$
- **Phương pháp phá dấu giá trị tuyệt đối:** Giải phương trình $f(x) - g(x) = 0$ để tìm tất cả các nghiệm $c_1 < c_2 < \\dots < c_k$ thuộc $(a; b)$. Trên từng khoảng con, hiệu $f(x) - g(x)$ không đổi dấu nên ta có thể đưa dấu trị tuyệt đối ra ngoài từng tích phân thành phần.

## II. Tính Thể tích Vật thể và Thể tích Khối tròn xoay
1. **Thể tích vật thể có thiết diện biết trước:** Cắt một vật thể nằm giữa hai mặt phẳng $x = a$ và $x = b$ ($a < b$) bằng mặt phẳng vuông góc với trục $Ox$ tại điểm có hoành độ $x$, được thiết diện có diện tích liên tục $S(x)$. Thể tích vật thể là:
$$V = \\int_a^b S(x)\\,dx$$
2. **Thể tích khối tròn xoay khi quay quanh trục $Ox$:** Hình phẳng giới hạn bởi $y = f(x)$, $Ox$, $x = a$, $x = b$ quay quanh trục $Ox$ tạo thành khối tròn xoay có thể tích:
$$V = \\pi \\int_a^b [f(x)]^2\\,dx$$
   - Nếu miền phẳng giới hạn bởi hai đường $y = f(x)$ và $y = g(x)$ nằm cùng phía đối với $Ox$ (chẳng hạn $f(x) \\ge g(x) \\ge 0$ trên $[a; b]$) quay quanh $Ox$:
$$V = \\pi \\int_a^b \\left([f(x)]^2 - [g(x)]^2\\right)dx$$
3. **Thể tích khối tròn xoay khi quay quanh trục $Oy$:** Hình phẳng giới hạn bởi $x = g(y)$, trục $Oy$, $y = c$, $y = d$ quay quanh trục $Oy$ có thể tích $V = \\pi \\int_c^d [g(y)]^2\\,dy$.

## III. Ứng dụng Tích phân trong Vật lý và Thực tế
- Một chất điểm chuyển động thẳng với vận tốc $v(t)$ trong khoảng thời gian $[t_1; t_2]$:
  - **Độ dịch chuyển:** $\\Delta s = \\int_{t_1}^{t_2} v(t)\\,dt$.
  - **Tổng quãng đường đi được:** $s = \\int_{t_1}^{t_2} |v(t)|\\,dt$.

> **Lưu ý lỗi sai thường gặp:** Quên dấu giá trị tuyệt đối khi tính diện tích hình phẳng hoặc tổng quãng đường (khi $f(x)$ hoặc $v(t)$ đổi dấu); quên nhân hệ số $\\pi$ hoặc quên bình phương hàm $f(x)$ trong công thức thể tích khối tròn xoay; và nhầm công thức $\\pi\\int ([f(x)]^2 - [g(x)]^2)dx$ thành $\\pi\\int [f(x) - g(x)]^2 dx$.`,
    examples: [
      {
        id: 'ex_m12_7_1',
        title: 'Ví dụ 1: Tính diện tích hình phẳng giới hạn bởi parabol và trục hoành',
        problemMd: 'Tính diện tích hình phẳng giới hạn bởi parabol $y = x^2 - 2x$ và trục hoành $Ox$.',
        solutionMd: `1. Tìm hoành độ giao điểm với trục hoành: $x^2 - 2x = 0 \\iff x = 0$ hoặc $x = 2$.
2. Trên đoạn $[0; 2]$, ta có $x^2 - 2x \\le 0$ nên $|x^2 - 2x| = 2x - x^2$.
3. Diện tích hình phẳng cần tìm:
$$S = \\int_0^2 |x^2 - 2x|\\,dx = \\int_0^2 (2x - x^2)\\,dx = \\left.\\left(x^2 - \\frac{x^3}{3}\\right)\\right|_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}$$`,
      },
      {
        id: 'ex_m12_7_2',
        title: 'Ví dụ 2: Tính thể tích khối tròn xoay quay quanh trục Ox',
        problemMd: 'Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi đồ thị $y = \\sqrt{x}$, trục hoành $Ox$ và hai đường thẳng $x = 0, x = 4$ quanh trục $Ox$.',
        solutionMd: `Áp dụng công thức thể tích khối tròn xoay quanh $Ox$:
$$V = \\pi \\int_0^4 (\\sqrt{x})^2\\,dx = \\pi \\int_0^4 x\\,dx = \\pi \\left.\\frac{x^2}{2}\\right|_0^4 = \\pi \\cdot \\frac{16}{2} = 8\\pi$$`,
      },
      {
        id: 'ex_m12_7_3',
        title: 'Ví dụ 3: Tính diện tích hình phẳng giới hạn bởi hai đồ thị',
        problemMd: 'Tính diện tích hình phẳng giới hạn bởi parabol $y = x^2$ và đường thẳng $y = 2x + 3$.',
        solutionMd: `1. Phương trình hoành độ giao điểm: $x^2 = 2x + 3 \\iff x^2 - 2x - 3 = 0 \\iff x = -1$ hoặc $x = 3$.
2. Trên $[-1; 3]$, ta có $2x + 3 \\ge x^2$.
3. Diện tích hình phẳng:
$$S = \\int_{-1}^3 (2x + 3 - x^2)\\,dx = \\left.\\left(x^2 + 3x - \\frac{x^3}{3}\\right)\\right|_{-1}^3 = (9 + 9 - 9) - \\left(1 - 3 + \\frac{1}{3}\\right) = 9 + \\frac{5}{3} = \\frac{32}{3}$$`,
      },
    ],
    exercises: [
      {
        id: 'm12_l7_q1',
        topicTag: 'dien_tich_hinh_phang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Công thức tính diện tích hình phẳng giới hạn bởi đồ thị hàm số liên tục y = f(x), trục hoành và hai đường thẳng x = a, x = b (a < b) là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'S = \\int_a^b f(x)\\,dx' },
          { id: 'b', label: 'B', text: '', formula: 'S = \\int_a^b |f(x)|\\,dx' },
          { id: 'c', label: 'C', text: '', formula: 'S = \\pi \\int_a^b |f(x)|\\,dx' },
          { id: 'd', label: 'D', text: '', formula: 'S = \\int_a^b [f(x)]^2\\,dx' },
        ],
        hint: 'Diện tích luôn không âm nên phải có dấu giá trị tuyệt đối trong tích phân.',
        correctOptionId: 'b',
        explanation: 'Diện tích hình phẳng giới hạn bởi y = f(x), Ox, x = a, x = b là S = ∫ₐᵇ |f(x)|dx.',
      },
      {
        id: 'm12_l7_q2',
        topicTag: 'the_tich_tron_xoay',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Thể tích khối tròn xoay sinh ra khi quay hình phẳng giới hạn bởi y = f(x), trục Ox và hai đường thẳng x = a, x = b (a < b) quanh trục Ox là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'V = \\pi \\int_a^b [f(x)]^2\\,dx' },
          { id: 'b', label: 'B', text: '', formula: 'V = \\int_a^b [f(x)]^2\\,dx' },
          { id: 'c', label: 'C', text: '', formula: 'V = \\pi \\int_a^b |f(x)|\\,dx' },
          { id: 'd', label: 'D', text: '', formula: 'V = 2\\pi \\int_a^b [f(x)]^2\\,dx' },
        ],
        hint: 'Mỗi lát cắt vuông góc với Ox là hình tròn bán kính |f(x)| có diện tích π[f(x)]².',
        correctOptionId: 'a',
        explanation: 'Theo công thức thể tích khối tròn xoay quay quanh Ox: V = π∫ₐᵇ [f(x)]² dx.',
      },
      {
        id: 'm12_l7_q3',
        topicTag: 'dien_tich_hinh_phang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Diện tích hình phẳng giới hạn bởi đồ thị y = x², trục hoành và hai đường thẳng x = 0, x = 3 bằng:',
        formula: 'y = x^2, \\quad Ox, \\quad x = 0, \\quad x = 3',
        options: [
          { id: 'a', label: 'A', text: '3' },
          { id: 'b', label: 'B', text: '27' },
          { id: 'c', label: 'C', text: '9' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{9}{2}' },
        ],
        hint: 'Trên [0; 3], x² ≥ 0 nên S = ∫₀³ x² dx.',
        correctOptionId: 'c',
        explanation: 'S = ∫₀³ x² dx = [x³/3]₀³ = 27/3 = 9.',
      },
      {
        id: 'm12_l7_q4',
        topicTag: 'the_tich_tron_xoay',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi y = 2x, trục Ox, x = 0, x = 2 quanh trục Ox bằng:',
        formula: 'y = 2x, \\quad x \\in [0; 2]',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{16\\pi}{3}' },
          { id: 'b', label: 'B', text: '', formula: '16\\pi' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{32}{3}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{32\\pi}{3}' },
        ],
        hint: 'Tính V = π∫₀² (2x)² dx.',
        correctOptionId: 'd',
        explanation: 'V = π∫₀² 4x² dx = π[4x³/3]₀² = 32π/3.',
      },
      {
        id: 'm12_l7_q5',
        topicTag: 'dien_tich_hinh_phang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Diện tích hình phẳng giới hạn bởi đường cong y = x² - 4 và trục hoành Ox bằng:',
        formula: 'y = x^2 - 4, \\quad y = 0',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{16}{3}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{32}{3}' },
          { id: 'c', label: 'C', text: '8' },
          { id: 'd', label: 'D', text: '16' },
        ],
        hint: 'Tìm hai nghiệm x = ±2 rồi tính ∫₋₂² (4 - x²)dx.',
        correctOptionId: 'b',
        explanation: 'Giao điểm với Ox là x = -2 và x = 2. Trên [-2; 2] thì x² - 4 ≤ 0 nên S = ∫₋₂² (4 - x²)dx = 2[4x - x³/3]₀² = 2(8 - 8/3) = 32/3.',
      },
      {
        id: 'm12_l7_q6',
        topicTag: 'dien_tich_hinh_phang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Diện tích hình phẳng giới hạn bởi hai đồ thị y = x³ và y = x bằng:',
        formula: 'y = x^3, \\quad y = x',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{2}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{1}{4}' },
          { id: 'c', label: 'C', text: '1' },
          { id: 'd', label: 'D', text: '0' },
        ],
        hint: 'Giải x³ - x = 0 có 3 nghiệm -1, 0, 1; tách cận trên [-1; 0] và [0; 1] hoặc dùng tính đối xứng.',
        correctOptionId: 'a',
        explanation: 'Nghiệm giao điểm x ∈ {-1, 0, 1}. Do hàm |x³ - x| chẵn nên S = 2∫₀¹ (x - x³)dx = 2[x²/2 - x⁴/4]₀¹ = 2(1/2 - 1/4) = 1/2.',
      },
      {
        id: 'm12_l7_q7',
        topicTag: 'the_tich_vat_the',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tính thể tích vật thể nằm giữa hai mặt phẳng x = 0 và x = 2, biết thiết diện của vật thể bị cắt bởi mặt phẳng vuông góc với trục Ox tại điểm có hoành độ x là một hình vuông cạnh bằng 3x.',
        formula: 'S(x) = (3x)^2, \\quad x \\in [0; 2]',
        options: [
          { id: 'a', label: 'A', text: '12' },
          { id: 'b', label: 'B', text: '18' },
          { id: 'c', label: 'C', text: '24' },
          { id: 'd', label: 'D', text: '', formula: '24\\pi' },
        ],
        hint: 'Dùng V = ∫₀² S(x)dx (lưu ý đây là thiết diện hình vuông, không nhân thêm π).',
        correctOptionId: 'c',
        explanation: 'Diện tích thiết diện S(x) = (3x)² = 9x². Thể tích vật thể là V = ∫₀² 9x² dx = [3x³]₀² = 24.',
      },
      {
        id: 'm12_l7_q8',
        topicTag: 'the_tich_tron_xoay',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi y = sin x, trục Ox, x = 0 và x = π quanh trục Ox bằng:',
        formula: 'V = \\pi \\int_0^{\\pi} \\sin^2 x\\,dx',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\pi' },
          { id: 'b', label: 'B', text: '', formula: '\\pi^2' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{\\pi}{2}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{\\pi^2}{2}' },
        ],
        hint: 'Áp dụng công thức hạ bậc sin²x = (1 - cos 2x)/2.',
        correctOptionId: 'd',
        explanation: 'V = π∫₀^π (1 - cos 2x)/2 dx = π[x/2 - (sin 2x)/4]₀^π = π·(π/2) = π²/2.',
      },
      {
        id: 'm12_l7_q9',
        topicTag: 'the_tich_tron_xoay',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Thể tích khối tròn xoay sinh ra khi quay miền phẳng giới hạn bởi hai đường y = x² và y = x quanh trục Ox bằng:',
        formula: 'y = x^2, \\quad y = x',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{2\\pi}{15}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{\\pi}{30}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{\\pi}{6}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{4\\pi}{15}' },
        ],
        hint: 'Trên [0; 1] ta có x ≥ x² ≥ 0 nên V = π∫₀¹ (x² - (x²)²)dx.',
        correctOptionId: 'a',
        explanation: 'Hai đồ thị cắt nhau tại x = 0 và x = 1. Trên [0; 1], x ≥ x² ≥ 0 nên V = π∫₀¹ (x² - x⁴)dx = π[x³/3 - x⁵/5]₀¹ = π(1/3 - 1/5) = 2π/15.',
      },
      {
        id: 'm12_l7_q10',
        topicTag: 'ung_dung_vat_ly',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Một chất điểm chuyển động thẳng với vận tốc v(t) = 3t² - 6t (m/s). Tổng quãng đường chất điểm đi được trong khoảng thời gian từ t = 0 đến t = 3 giây bằng:',
        formula: 'v(t) = 3t^2 - 6t, \\quad t \\in [0; 3]',
        options: [
          { id: 'a', label: 'A', text: '0 m' },
          { id: 'b', label: 'B', text: '4 m' },
          { id: 'c', label: 'C', text: '8 m' },
          { id: 'd', label: 'D', text: '12 m' },
        ],
        hint: 'Tổng quãng đường là ∫₀³ |v(t)|dt; chú ý v(t) đổi dấu tại t = 2.',
        correctOptionId: 'c',
        explanation: 'v(t) = 0 ⇔ t = 0 hoặc t = 2. Suy ra s = ∫₀² (6t - 3t²)dt + ∫₂³ (3t² - 6t)dt = [3t² - t³]₀² + [t³ - 3t²]₂³ = 4 + (0 - (-4)) = 8 m.',
      },
    ],
  },

  {
    id: 'math12_l8',
    grade: 12,
    semester: 2,
    chapterTitle: 'Chương VI: Xác suất có điều kiện',
    lessonNumber: 8,
    title: 'Xác suất có điều kiện, Xác suất toàn phần và Công thức Bayes',
    estimatedMins: 25,
    rewardXp: 85,
    rewardGold: 42,
    objectives: [
      'Hiểu bản chất và tính được xác suất có điều kiện $P(A|B)$ cùng công thức nhân xác suất cho hai biến cố bất kỳ.',
      'Vận dụng thành thạo sơ đồ hình cây và công thức xác suất toàn phần để tính xác suất biến cố qua hệ đầy đủ.',
      'Áp dụng chính xác công thức Bayes để tính xác suất hậu nghiệm trong các bài toán kiểm định chất lượng và y học.',
    ],
    markdownContent: `## I. Xác suất có điều kiện và Công thức nhân Xác suất
- **Định nghĩa:** Cho hai biến cố $A$ và $B$ với $P(B) > 0$. Xác suất của biến cố $A$ với điều kiện biến cố $B$ đã xảy ra, ký hiệu $P(A|B)$, được tính bởi:
$$P(A|B) = \\frac{P(A \\cap B)}{P(B)}$$
- **Công thức nhân xác suất:**
$$P(A \\cap B) = P(B) \\cdot P(A|B) = P(A) \\cdot P(B|A)$$
- **Trường hợp hai biến cố độc lập:** $A$ và $B$ độc lập khi và chỉ khi $P(A|B) = P(A)$ (tương đương $P(A \\cap B) = P(A) \\cdot P(B)$).

## II. Công thức Xác suất toàn phần
Cho biến cố $B$ với $0 < P(B) < 1$. Với mọi biến cố $A$, ta có:
$$P(A) = P(B) \\cdot P(A|B) + P(\\overline{B}) \\cdot P(A|\\overline{B})$$
- **Tổng quát:** Nếu $B_1, B_2, \\dots, B_n$ là một **hệ đầy đủ các biến cố** (đôi một xung khắc và hợp của chúng là không gian mẫu $\\Omega$, với $P(B_i) > 0$) thì:
$$P(A) = \\sum_{i=1}^{n} P(B_i) \\cdot P(A|B_i)$$
- **Kỹ thuật sơ đồ hình cây:** Biểu diễn tầng nhánh thứ nhất theo các giả thuyết $B_i$ và tầng nhánh thứ hai theo $A, \\overline{A}$ để dễ dàng nhân dọc theo từng nhánh và cộng các nhánh cùng dẫn tới biến cố $A$.

## III. Công thức Bayes
Với hai biến cố $A, B$ thỏa mãn $P(A) > 0, P(B) > 0$:
$$P(B|A) = \\frac{P(B) \\cdot P(A|B)}{P(A)} = \\frac{P(B) \\cdot P(A|B)}{P(B) \\cdot P(A|B) + P(\\overline{B}) \\cdot P(A|\\overline{B})}$$
- Công thức Bayes cho phép **cập nhật xác suất của nguyên nhân/giả thuyết $B$** sau khi đã quan sát được kết quả thực nghiệm $A$ (xác suất hậu nghiệm), rất phổ biến trong chẩn đoán y khoa, kiểm định sản phẩm và khoa học dữ liệu.

> **Lưu ý lỗi sai thường gặp:** Tuyệt đối không nhầm lẫn $P(A|B)$ với $P(B|A)$ (ví dụ: xác suất xét nghiệm dương tính khi có bệnh khác hẳn xác suất thực sự có bệnh khi xét nghiệm dương tính). Ngoài ra, chỉ được dùng $P(A \\cap B) = P(A)P(B)$ khi đề bài cho hoặc chứng minh được $A, B$ độc lập.`,
    examples: [
      {
        id: 'ex_m12_8_1',
        title: 'Ví dụ 1: Tính xác suất có điều kiện trong phép thử gieo xúc xắc',
        problemMd: 'Gieo một con xúc xắc cân đối và đồng chất. Tính xác suất để mặt xuất hiện có số chấm là số nguyên tố, biết rằng mặt xuất hiện có số chấm là số lẻ.',
        solutionMd: `1. Gọi $B$ là biến cố "mặt xuất hiện là số lẻ": $B = \\{1; 3; 5\\} \\Rightarrow P(B) = \\frac{3}{6} = \\frac{1}{2}$.
2. Gọi $A$ là biến cố "mặt xuất hiện là số nguyên tố": $A = \\{2; 3; 5\\}$.
3. Giao của hai biến cố: $A \\cap B = \\{3; 5\\} \\Rightarrow P(A \\cap B) = \\frac{2}{6} = \\frac{1}{3}$.
4. Xác suất có điều kiện cần tìm:
$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{1/3}{1/2} = \\frac{2}{3}$$`,
      },
      {
        id: 'ex_m12_8_2',
        title: 'Ví dụ 2: Vận dụng công thức xác suất toàn phần',
        problemMd: 'Có hai hộp bi: Hộp I gồm 4 bi đỏ và 6 bi xanh; Hộp II gồm 7 bi đỏ và 3 bi xanh. Chọn ngẫu nhiên một hộp rồi rút ngẫu nhiên một viên bi từ hộp đó. Tính xác suất rút được viên bi màu đỏ.',
        solutionMd: `1. Gọi $H_1, H_2$ lần lượt là biến cố chọn được Hộp I, Hộp II: $P(H_1) = P(H_2) = 0{,}5$.
2. Gọi $D$ là biến cố rút được bi đỏ: $P(D|H_1) = \\frac{4}{10} = 0{,}4$ và $P(D|H_2) = \\frac{7}{10} = 0{,}7$.
3. Theo công thức xác suất toàn phần:
$$P(D) = P(H_1)P(D|H_1) + P(H_2)P(D|H_2) = 0{,}5 \\cdot 0{,}4 + 0{,}5 \\cdot 0{,}7 = 0{,}55 = \\frac{11}{20}$$`,
      },
      {
        id: 'ex_m12_8_3',
        title: 'Ví dụ 3: Vận dụng công thức Bayes tính xác suất hậu nghiệm',
        problemMd: 'Trong bài toán ở Ví dụ 2, giả sử viên bi rút ra có màu đỏ. Tính xác suất để viên bi đỏ đó được rút ra từ Hộp II.',
        solutionMd: `Áp dụng công thức Bayes với $P(D) = 0{,}55$, $P(H_2) = 0{,}5$, $P(D|H_2) = 0{,}7$:
$$P(H_2|D) = \\frac{P(H_2) \\cdot P(D|H_2)}{P(D)} = \\frac{0{,}5 \\cdot 0{,}7}{0{,}55} = \\frac{0{,}35}{0{,}55} = \\frac{7}{11}$$`,
      },
    ],
    exercises: [
      {
        id: 'm12_l8_q1',
        topicTag: 'xac_suat_dieu_kien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hai biến cố A và B có P(B) = 0,5 và P(A ∩ B) = 0,2. Giá trị của P(A|B) bằng:',
        formula: 'P(A|B) = \\frac{P(A \\cap B)}{P(B)}',
        options: [
          { id: 'a', label: 'A', text: '0,1' },
          { id: 'b', label: 'B', text: '0,4' },
          { id: 'c', label: 'C', text: '0,25' },
          { id: 'd', label: 'D', text: '0,7' },
        ],
        hint: 'Chia P(A ∩ B) cho P(B).',
        correctOptionId: 'b',
        explanation: 'P(A|B) = P(A ∩ B)/P(B) = 0,2/0,5 = 0,4.',
      },
      {
        id: 'm12_l8_q2',
        topicTag: 'cong_thuc_nhan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hai biến cố A, B thỏa mãn P(A) = 0,6 và P(B|A) = 0,5. Xác suất P(A ∩ B) bằng:',
        formula: 'P(A) = 0{,}6, \\quad P(B|A) = 0{,}5',
        options: [
          { id: 'a', label: 'A', text: '0,3' },
          { id: 'b', label: 'B', text: '0,1' },
          { id: 'c', label: 'C', text: '0,83' },
          { id: 'd', label: 'D', text: '0,55' },
        ],
        hint: 'Sử dụng công thức nhân xác suất P(A ∩ B) = P(A)·P(B|A).',
        correctOptionId: 'a',
        explanation: 'P(A ∩ B) = P(A)·P(B|A) = 0,6·0,5 = 0,3.',
      },
      {
        id: 'm12_l8_q3',
        topicTag: 'bien_co_doc_lap',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Nếu A và B là hai biến cố độc lập với P(A) = 0,4 và P(B) = 0,7 thì P(A|B) bằng:',
        options: [
          { id: 'a', label: 'A', text: '0,28' },
          { id: 'b', label: 'B', text: '0,7' },
          { id: 'c', label: 'C', text: '0,4' },
          { id: 'd', label: 'D', text: '0,57' },
        ],
        hint: 'Khi A và B độc lập, việc B xảy ra không làm thay đổi xác suất của A.',
        correctOptionId: 'c',
        explanation: 'Vì A và B độc lập nên P(A|B) = P(A) = 0,4.',
      },
      {
        id: 'm12_l8_q4',
        topicTag: 'xac_suat_toan_phan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Với hai biến cố A và B (0 < P(B) < 1), công thức xác suất toàn phần nào dưới đây là ĐÚNG?',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'P(A) = P(A|B) + P(A|\\overline{B})' },
          { id: 'b', label: 'B', text: '', formula: 'P(A) = P(B)P(B|A) + P(\\overline{B})P(\\overline{B}|A)' },
          { id: 'c', label: 'C', text: '', formula: 'P(A) = P(B)P(A|\\overline{B}) + P(\\overline{B})P(A|B)' },
          { id: 'd', label: 'D', text: '', formula: 'P(A) = P(B)P(A|B) + P(\\overline{B})P(A|\\overline{B})' },
        ],
        hint: 'Phân hoạch biến cố A thành hai phần xung khắc (A ∩ B) và (A ∩ B̄).',
        correctOptionId: 'd',
        explanation: 'Theo công thức xác suất toàn phần: P(A) = P(A ∩ B) + P(A ∩ B̄) = P(B)P(A|B) + P(B̄)P(A|B̄).',
      },
      {
        id: 'm12_l8_q5',
        topicTag: 'xac_suat_dieu_kien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Một hộp chứa 5 viên bi trắng và 3 viên bi đen. Rút ngẫu nhiên lần lượt từng viên (không hoàn lại). Xác suất để viên thứ hai màu trắng, biết viên thứ nhất màu trắng, là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{4}{7}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{5}{8}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{5}{14}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{1}{2}' },
        ],
        hint: 'Xét không gian mẫu thu gọn còn lại trong hộp sau khi đã rút đi 1 viên bi trắng.',
        correctOptionId: 'a',
        explanation: 'Sau khi rút 1 bi trắng không hoàn lại, trong hộp còn 4 bi trắng và 3 bi đen (tổng 7 viên). Do đó xác suất rút được bi trắng ở lần hai là 4/7.',
      },
      {
        id: 'm12_l8_q6',
        topicTag: 'xac_suat_dieu_kien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Một lớp có 40 học sinh, trong đó có 24 học sinh thích Toán, 18 học sinh thích Lý và 10 học sinh thích cả hai môn. Chọn ngẫu nhiên một học sinh thích Toán, xác suất học sinh đó cũng thích Lý bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{4}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{5}{9}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{5}{12}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{3}{5}' },
        ],
        hint: 'Tính P(L|T) = n(L ∩ T) / n(T).',
        correctOptionId: 'c',
        explanation: 'Trong 24 học sinh thích Toán có 10 học sinh thích cả Lý nên P(L|T) = 10/24 = 5/12.',
      },
      {
        id: 'm12_l8_q7',
        topicTag: 'xac_suat_toan_phan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hai máy cùng sản xuất một loại linh kiện. Máy I sản xuất 60% sản lượng với tỉ lệ phế phẩm 2%; Máy II sản xuất 40% sản lượng với tỉ lệ phế phẩm 5%. Chọn ngẫu nhiên 1 linh kiện, xác suất linh kiện đó là phế phẩm bằng:',
        options: [
          { id: 'a', label: 'A', text: '0,035' },
          { id: 'b', label: 'B', text: '0,032' },
          { id: 'c', label: 'C', text: '0,070' },
          { id: 'd', label: 'D', text: '0,028' },
        ],
        hint: 'Áp dụng công thức xác suất toàn phần: P(F) = 0,6·0,02 + 0,4·0,05.',
        correctOptionId: 'b',
        explanation: 'P(F) = P(M₁)P(F|M₁) + P(M₂)P(F|M₂) = 0,6·0,02 + 0,4·0,05 = 0,012 + 0,020 = 0,032.',
      },
      {
        id: 'm12_l8_q8',
        topicTag: 'cong_thuc_bayes',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Với dữ kiện của bài toán hai máy sản xuất ở câu trên, biết rằng linh kiện chọn ngẫu nhiên là phế phẩm. Xác suất phế phẩm đó do Máy II sản xuất là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{3}{8}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{2}{5}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{5}{7}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{5}{8}' },
        ],
        hint: 'Áp dụng công thức Bayes: P(M₂|F) = P(M₂)P(F|M₂) / P(F).',
        correctOptionId: 'd',
        explanation: 'Theo công thức Bayes: P(M₂|F) = (0,4·0,05)/0,032 = 0,020/0,032 = 20/32 = 5/8.',
      },
      {
        id: 'm12_l8_q9',
        topicTag: 'cong_thuc_bayes',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tỉ lệ mắc bệnh X trong cộng đồng là 1%. Một xét nghiệm cho kết quả dương tính đúng 99% đối với người mắc bệnh và dương tính giả 2% đối với người không mắc bệnh. Nếu một người được chọn ngẫu nhiên có kết quả xét nghiệm dương tính, xác suất người đó thực sự mắc bệnh là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{3}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{2}{3}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{99}{101}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{1}{2}' },
        ],
        hint: 'Tính P(+) = 0,01·0,99 + 0,99·0,02 rồi áp dụng công thức Bayes cho P(B|+).',
        correctOptionId: 'a',
        explanation: 'P(+) = 0,01·0,99 + 0,99·0,02 = 0,0099 + 0,0198 = 0,0297. Theo công thức Bayes: P(B|+) = 0,0099 / 0,0297 = 1/3.',
      },
      {
        id: 'm12_l8_q10',
        topicTag: 'xac_suat_toan_phan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Hộp I có 3 bi đỏ và 2 bi trắng; Hộp II có 2 bi đỏ và 4 bi trắng. Lấy ngẫu nhiên 1 viên bi từ Hộp I bỏ sang Hộp II, sau đó rút ngẫu nhiên 1 viên bi từ Hộp II. Xác suất để viên bi rút ra từ Hộp II có màu đỏ là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{11}{35}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{2}{5}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{13}{35}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{17}{35}' },
        ],
        hint: 'Xét hai trường hợp viên bi chuyển từ Hộp I sang Hộp II là đỏ (3/5) hoặc trắng (2/5), sau đó dùng xác suất toàn phần.',
        correctOptionId: 'c',
        explanation: 'Nếu chuyển bi đỏ (P = 3/5), Hộp II có 3 đỏ, 4 trắng nên P(Đ₂|Đ₁) = 3/7. Nếu chuyển bi trắng (P = 2/5), Hộp II có 2 đỏ, 5 trắng nên P(Đ₂|T₁) = 2/7. Vậy P(Đ₂) = (3/5)(3/7) + (2/5)(2/7) = 13/35.',
      },
    ],
  },

  {
    id: 'math12_l9',
    grade: 12,
    semester: 2,
    chapterTitle: 'Chương V: Tọa độ Oxyz',
    lessonNumber: 9,
    title: 'Hệ tọa độ Oxyz, Tích có hướng và Phương trình Mặt phẳng',
    estimatedMins: 26,
    rewardXp: 90,
    rewardGold: 45,
    objectives: [
      'Thực hiện thành thạo các phép toán tọa độ vectơ, tính độ dài, khoảng cách và góc giữa hai vectơ trong không gian Oxyz.',
      'Tính chính xác tích có hướng của hai vectơ và vận dụng tính diện tích tam giác, thể tích tứ diện, điều kiện đồng phẳng.',
      'Viết được phương trình tổng quát, phương trình đoạn chắn của mặt phẳng, tính khoảng cách từ điểm đến mặt phẳng và góc giữa hai mặt phẳng.',
    ],
    markdownContent: `## I. Hệ tọa độ Oxyz và Các phép toán Vectơ
Trong không gian $Oxyz$, cho $\\vec{u} = (x_1; y_1; z_1)$, $\\vec{v} = (x_2; y_2; z_2)$ và hai điểm $A(x_A; y_A; z_A)$, $B(x_B; y_B; z_B)$:
- $\\vec{u} \\pm \\vec{v} = (x_1 \\pm x_2;\\; y_1 \\pm y_2;\\; z_1 \\pm z_2)$, $\\quad k\\vec{u} = (kx_1;\\; ky_1;\\; kz_1)$.
- **Tích vô hướng:** $\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 + z_1 z_2$; $\\quad \\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.
- **Độ dài và góc:** $|\\vec{u}| = \\sqrt{x_1^2 + y_1^2 + z_1^2}$; $\\quad \\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| \\cdot |\\vec{v}|}$.
- **Trung điểm $I$ của $AB$:** $I\\left(\\frac{x_A+x_B}{2};\\; \\frac{y_A+y_B}{2};\\; \\frac{z_A+z_B}{2}\\right)$. **Khoảng cách:** $AB = \\sqrt{(x_B-x_A)^2 + (y_B-y_A)^2 + (z_B-z_A)^2}$.

## II. Tích có hướng của Hai vectơ và Ứng dụng
Tích có hướng của $\\vec{u} = (x_1; y_1; z_1)$ và $\\vec{v} = (x_2; y_2; z_2)$ là một vectơ vuông góc với cả $\\vec{u}$ và $\\vec{v}$:
$$[\\vec{u}, \\vec{v}] = \\left( \\begin{vmatrix} y_1 & z_1 \\\\ y_2 & z_2 \\end{vmatrix};\\; \\begin{vmatrix} z_1 & x_1 \\\\ z_2 & x_2 \\end{vmatrix};\\; \\begin{vmatrix} x_1 & y_1 \\\\ x_2 & y_2 \\end{vmatrix} \\right) = (y_1 z_2 - z_1 y_2;\\; z_1 x_2 - x_1 z_2;\\; x_1 y_2 - y_1 x_2)$$
- **Diện tích tam giác $ABC$:** $S_{\\triangle ABC} = \\frac{1}{2}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}]\\right|$.
- **Thể tích khối hộp** dựng trên $\\vec{a}, \\vec{b}, \\vec{c}$: $V_{\\text{hộp}} = \\left|[\\vec{a}, \\vec{b}] \\cdot \\vec{c}\\right|$.
- **Thể tích khối tứ diện $ABCD$:** $V_{ABCD} = \\frac{1}{6}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}] \\cdot \\overrightarrow{AD}\\right|$.
- **Điều kiện đồng phẳng:** Ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ đồng phẳng $\\iff [\\vec{a}, \\vec{b}] \\cdot \\vec{c} = 0$.

## III. Phương trình Mặt phẳng trong Không gian Oxyz
- Mặt phẳng $(P)$ đi qua $M_0(x_0; y_0; z_0)$ và có vectơ pháp tuyến $\\vec{n} = (A; B; C) \\neq \\vec{0}$ có phương trình tổng quát:
$$A(x - x_0) + B(y - y_0) + C(z - z_0) = 0 \\iff Ax + By + Cz + D = 0$$
- **Phương trình mặt phẳng theo đoạn chắn** đi qua $A(a; 0; 0)$, $B(0; b; 0)$, $C(0; 0; c)$ ($abc \\neq 0$):
$$\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$$
- **Khoảng cách từ điểm $M(x_0; y_0; z_0)$ đến $(P)$:**
$$d(M, (P)) = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$$
- **Góc giữa hai mặt phẳng $(P), (Q)$** có VTPT $\\vec{n}_1, \\vec{n}_2$: $\\cos((P), (Q)) = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| \\cdot |\\vec{n}_2|}$. Hai mặt phẳng vuông góc khi $\\vec{n}_1 \\cdot \\vec{n}_2 = 0$.

> **Lưu ý lỗi sai thường gặp:** Rất dễ nhầm dấu ở hoành độ giữa (tọa độ $y$) khi tính tích có hướng (phải là $z_1 x_2 - x_1 z_2$, không phải $x_1 z_2 - z_1 x_2$). Sau khi tính xong $[\\vec{u}, \\vec{v}]$, nên nhẩm nhanh tích vô hướng với $\\vec{u}$ và $\\vec{v}$ để chắc chắn cả hai đều bằng $0$. Ngoài ra, đừng quên hệ số $\\frac{1}{6}$ trong công thức thể tích tứ diện và dấu trị tuyệt đối trong công thức khoảng cách, góc giữa hai mặt phẳng.`,
    examples: [
      {
        id: 'ex_m12_9_1',
        title: 'Ví dụ 1: Tính tích có hướng và kiểm chứng tính vuông góc',
        problemMd: 'Trong không gian $Oxyz$, cho $\\vec{u} = (1; -2; 3)$ và $\\vec{v} = (2; 1; -1)$. Tính tọa độ vectơ $\\vec{w} = [\\vec{u}, \\vec{v}]$.',
        solutionMd: `1. Tính từng thành phần của tích có hướng:
   - Hoành độ: $(-2)(-1) - 3 \\cdot 1 = 2 - 3 = -1$.
   - Tung độ: $3 \\cdot 2 - 1 \\cdot (-1) = 6 + 1 = 7$.
   - Cao độ: $1 \\cdot 1 - (-2) \\cdot 2 = 1 + 4 = 5$.
2. Vậy $\\vec{w} = (-1; 7; 5)$.
3. Kiểm tra nhanh: $\\vec{w} \\cdot \\vec{u} = -1 - 14 + 15 = 0$ và $\\vec{w} \\cdot \\vec{v} = -2 + 7 - 5 = 0$ (chính xác).`,
      },
      {
        id: 'ex_m12_9_2',
        title: 'Ví dụ 2: Viết phương trình mặt phẳng đi qua ba điểm không thẳng hàng',
        problemMd: 'Viết phương trình tổng quát của mặt phẳng $(ABC)$ biết $A(1; 0; 2)$, $B(2; 1; 0)$, $C(0; -1; 3)$.',
        solutionMd: `1. Tính hai vectơ chỉ phương: $\\overrightarrow{AB} = (1; 1; -2)$ và $\\overrightarrow{AC} = (-1; -1; 1)$.
2. Vectơ pháp tuyến của $(ABC)$:
$$\\vec{n} = [\\overrightarrow{AB}, \\overrightarrow{AC}] = (1 \\cdot 1 - (-2)(-1);\\; (-2)(-1) - 1 \\cdot 1;\\; 1(-1) - 1(-1)) = (-1; 1; 0)$$
3. Phương trình mặt phẳng đi qua $A(1; 0; 2)$ nhận $\\vec{n} = (-1; 1; 0)$ làm VTPT:
$$-1(x - 1) + 1(y - 0) + 0(z - 2) = 0 \\iff x - y - 1 = 0$$`,
      },
      {
        id: 'ex_m12_9_3',
        title: 'Ví dụ 3: Tính khoảng cách từ điểm đến mặt phẳng và góc giữa hai mặt phẳng',
        problemMd: 'Cho điểm $M(1; -2; 3)$ và hai mặt phẳng $(P): 2x - y + 2z - 1 = 0$, $(Q): x + 2y + 2z + 5 = 0$. Tính $d(M, (P))$ và $\\cos((P), (Q))$.',
        solutionMd: `1. Khoảng cách từ $M$ đến $(P)$:
$$d(M, (P)) = \\frac{|2 \\cdot 1 - (-2) + 2 \\cdot 3 - 1|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|2 + 2 + 6 - 1|}{3} = \\frac{9}{3} = 3$$
2. Hai VTPT là $\\vec{n}_P = (2; -1; 2)$ ($|\\vec{n}_P| = 3$) và $\\vec{n}_Q = (1; 2; 2)$ ($|\\vec{n}_Q| = 3$).
3. Côsin góc giữa hai mặt phẳng:
$$\\cos((P), (Q)) = \\frac{|2 \\cdot 1 + (-1) \\cdot 2 + 2 \\cdot 2|}{3 \\cdot 3} = \\frac{4}{9}$$`,
      },
    ],
    exercises: [
      {
        id: 'm12_l9_q1',
        topicTag: 'toa_do_diem_vecto',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong không gian Oxyz, cho hai điểm A(1; 2; -1) và B(3; 0; 5). Tọa độ trung điểm I của đoạn thẳng AB là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'I(2; 1; 2)' },
          { id: 'b', label: 'B', text: '', formula: 'I(4; 2; 4)' },
          { id: 'c', label: 'C', text: '', formula: 'I(1; -1; 3)' },
          { id: 'd', label: 'D', text: '', formula: 'I(2; 1; 3)' },
        ],
        hint: 'Tọa độ trung điểm bằng trung bình cộng tọa độ hai đầu mút.',
        correctOptionId: 'a',
        explanation: 'I((1 + 3)/2; (2 + 0)/2; (-1 + 5)/2) = (2; 1; 2).',
      },
      {
        id: 'm12_l9_q2',
        topicTag: 'phuong_trinh_mat_phang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong không gian Oxyz, mặt phẳng (P): 3x - 2y + z - 5 = 0 có một vectơ pháp tuyến là:',
        formula: '(P): 3x - 2y + z - 5 = 0',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\vec{n} = (3; 2; 1)' },
          { id: 'b', label: 'B', text: '', formula: '\\vec{n} = (3; -2; -5)' },
          { id: 'c', label: 'C', text: '', formula: '\\vec{n} = (3; -2; 1)' },
          { id: 'd', label: 'D', text: '', formula: '\\vec{n} = (-2; 1; -5)' },
        ],
        hint: 'Các hệ số đứng trước x, y, z tạo thành tọa độ một vectơ pháp tuyến.',
        correctOptionId: 'c',
        explanation: 'Mặt phẳng Ax + By + Cz + D = 0 có VTPT n⃗ = (A; B; C) = (3; -2; 1).',
      },
      {
        id: 'm12_l9_q3',
        topicTag: 'tich_vo_huong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hai vectơ a⃗ = (1; 2; -2) và b⃗ = (2; -1; 0). Tích vô hướng a⃗ · b⃗ bằng:',
        formula: '\\vec{a} = (1; 2; -2), \\quad \\vec{b} = (2; -1; 0)',
        options: [
          { id: 'a', label: 'A', text: '4' },
          { id: 'b', label: 'B', text: '0' },
          { id: 'c', label: 'C', text: '-2' },
          { id: 'd', label: 'D', text: '2' },
        ],
        hint: 'Tính a⃗ · b⃗ = x₁x₂ + y₁y₂ + z₁z₂.',
        correctOptionId: 'b',
        explanation: 'a⃗ · b⃗ = 1·2 + 2·(-1) + (-2)·0 = 2 - 2 + 0 = 0 (hai vectơ vuông góc với nhau).',
      },
      {
        id: 'm12_l9_q4',
        topicTag: 'khoang_cach_mat_phang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Khoảng cách từ điểm M(1; 2; -1) đến mặt phẳng (P): x + 2y - 2z + 2 = 0 bằng:',
        formula: 'M(1; 2; -1), \\quad (P): x + 2y - 2z + 2 = 0',
        options: [
          { id: 'a', label: 'A', text: '1' },
          { id: 'b', label: 'B', text: '9' },
          { id: 'c', label: 'C', text: '2' },
          { id: 'd', label: 'D', text: '3' },
        ],
        hint: 'Thay tọa độ M vào vế trái (P), lấy trị tuyệt đối rồi chia cho √(1² + 2² + (-2)²).',
        correctOptionId: 'd',
        explanation: 'd(M, (P)) = |1 + 2·2 - 2·(-1) + 2| / √(1 + 4 + 4) = |1 + 4 + 2 + 2| / 3 = 9/3 = 3.',
      },
      {
        id: 'm12_l9_q5',
        topicTag: 'tich_co_huong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho u⃗ = (2; -1; 1) và v⃗ = (1; 0; -2). Tọa độ tích có hướng [u⃗, v⃗] là:',
        formula: '\\vec{u} = (2; -1; 1), \\quad \\vec{v} = (1; 0; -2)',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(2; 5; 1)' },
          { id: 'b', label: 'B', text: '', formula: '(2; -5; 1)' },
          { id: 'c', label: 'C', text: '', formula: '(-2; 5; 1)' },
          { id: 'd', label: 'D', text: '', formula: '(2; 5; -1)' },
        ],
        hint: 'Tính từng định thức cấp hai và kiểm tra lại bằng tích vô hướng với u⃗, v⃗.',
        correctOptionId: 'a',
        explanation: '[u⃗, v⃗] = ((-1)(-2) - 1·0; 1·1 - 2(-2); 2·0 - (-1)·1) = (2; 5; 1). Kiểm tra: 2·2 + 5(-1) + 1·1 = 0 và 2·1 + 5·0 + 1(-2) = 0.',
      },
      {
        id: 'm12_l9_q6',
        topicTag: 'phuong_trinh_mat_phang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Mặt phẳng đi qua ba điểm A(2; 0; 0), B(0; -3; 0), C(0; 0; 6) có phương trình tổng quát là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '3x + 2y + z - 6 = 0' },
          { id: 'b', label: 'B', text: '', formula: '3x - 2y + z - 6 = 0' },
          { id: 'c', label: 'C', text: '', formula: '2x - 3y + 6z - 6 = 0' },
          { id: 'd', label: 'D', text: '', formula: '3x - 2y + z + 6 = 0' },
        ],
        hint: 'Viết phương trình theo đoạn chắn x/2 + y/(-3) + z/6 = 1 rồi quy đồng mẫu số.',
        correctOptionId: 'b',
        explanation: 'Phương trình đoạn chắn: x/2 + y/(-3) + z/6 = 1. Nhân cả hai vế với 6 ta được 3x - 2y + z - 6 = 0.',
      },
      {
        id: 'm12_l9_q7',
        topicTag: 'tich_co_huong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Diện tích tam giác ABC với A(1; 0; 0), B(1; 2; 0), C(1; 0; 3) bằng:',
        options: [
          { id: 'a', label: 'A', text: '6' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{3}{2}' },
          { id: 'c', label: 'C', text: '3' },
          { id: 'd', label: 'D', text: '', formula: '\\sqrt{13}' },
        ],
        hint: 'Tính vectơ AB, AC rồi dùng S = (1/2)|[AB, AC]|.',
        correctOptionId: 'c',
        explanation: 'AB⃗ = (0; 2; 0), AC⃗ = (0; 0; 3) ⇒ [AB⃗, AC⃗] = (6; 0; 0). Suy ra S_ABC = (1/2)·6 = 3.',
      },
      {
        id: 'm12_l9_q8',
        topicTag: 'vi_tri_tuong_doi_mp',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tìm giá trị của tham số m để hai mặt phẳng (P): 2x - y + mz - 1 = 0 và (Q): x + 4y - 2z + 3 = 0 vuông góc với nhau.',
        formula: '(P) \\perp (Q)',
        options: [
          { id: 'a', label: 'A', text: 'm = 1' },
          { id: 'b', label: 'B', text: 'm = 3' },
          { id: 'c', label: 'C', text: 'm = -3' },
          { id: 'd', label: 'D', text: 'm = -1' },
        ],
        hint: 'Hai mặt phẳng vuông góc khi và chỉ khi tích vô hướng hai VTPT bằng 0.',
        correctOptionId: 'd',
        explanation: 'n⃗_P · n⃗_Q = 2·1 + (-1)·4 + m·(-2) = 0 ⇔ -2 - 2m = 0 ⇔ m = -1.',
      },
      {
        id: 'm12_l9_q9',
        topicTag: 'tich_co_huong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Trong không gian Oxyz, thể tích khối tứ diện ABCD với A(1; 0; 0), B(2; 1; 0), C(1; 2; 1), D(0; 1; 3) bằng:',
        options: [
          { id: 'a', label: 'A', text: '4' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{2}{3}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{4}{3}' },
          { id: 'd', label: 'D', text: '2' },
        ],
        hint: 'Tính AB⃗, AC⃗, AD⃗ rồi áp dụng V = (1/6)|[AB⃗, AC⃗] · AD⃗|.',
        correctOptionId: 'b',
        explanation: 'AB⃗ = (1; 1; 0), AC⃗ = (0; 2; 1), AD⃗ = (-1; 1; 3). Ta có [AB⃗, AC⃗] = (1; -1; 2). Tích hỗn tạp: 1(-1) + (-1)(1) + 2(3) = 4. Vậy V = (1/6)|4| = 2/3.',
      },
      {
        id: 'm12_l9_q10',
        topicTag: 'khoang_cach_mat_phang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Trong không gian Oxyz, cho điểm A(1; 2; 3) và mặt phẳng (P): x - 2y + 2z + m = 0. Tổng tất cả các giá trị của tham số m để khoảng cách từ A đến (P) bằng 4 là:',
        formula: 'd(A, (P)) = 4',
        options: [
          { id: 'a', label: 'A', text: '6' },
          { id: 'b', label: 'B', text: '0' },
          { id: 'c', label: 'C', text: '-6' },
          { id: 'd', label: 'D', text: '-12' },
        ],
        hint: 'Giải phương trình chứa giá trị tuyệt đối |m + 3| / 3 = 4.',
        correctOptionId: 'c',
        explanation: 'd(A, (P)) = |1 - 4 + 6 + m|/√(1 + 4 + 4) = |m + 3|/3 = 4 ⇔ |m + 3| = 12 ⇔ m = 9 hoặc m = -15. Tổng các giá trị của m là 9 + (-15) = -6.',
      },
    ],
  },

  {
    id: 'math12_l10',
    grade: 12,
    semester: 2,
    chapterTitle: 'Chương V: Đường thẳng & Mặt cầu Oxyz',
    lessonNumber: 10,
    title: 'Phương trình Đường thẳng, Góc – Khoảng cách và Phương trình Mặt cầu',
    estimatedMins: 28,
    rewardXp: 95,
    rewardGold: 48,
    objectives: [
      'Viết được phương trình tham số và phương trình chính tắc của đường thẳng trong không gian Oxyz.',
      'Xét được vị trí tương đối, tính góc và khoảng cách liên quan đến đường thẳng và mặt phẳng.',
      'Nhận diện, lập phương trình mặt cầu (dạng chính tắc, tổng quát) và giải bài toán tương giao giữa mặt phẳng với mặt cầu.',
    ],
    markdownContent: `## I. Phương trình Đường thẳng trong Không gian Oxyz
Đường thẳng $d$ đi qua điểm $M_0(x_0; y_0; z_0)$ và có vectơ chỉ phương (VTCP) $\\vec{u} = (a; b; c) \\neq \\vec{0}$:
- **Phương trình tham số:**
$$\\begin{cases} x = x_0 + at \\\\ y = y_0 + bt \\\\ z = z_0 + ct \\end{cases} \\quad (t \\in \\mathbb{R})$$
- **Phương trình chính tắc** (khi $abc \\neq 0$):
$$\\frac{x - x_0}{a} = \\frac{y - y_0}{b} = \\frac{z - z_0}{c}$$

## II. Vị trí tương đối, Góc và Khoảng cách
- **Góc giữa hai đường thẳng $d_1, d_2$** có VTCP $\\vec{u}_1, \\vec{u}_2$:
$$\\cos(d_1, d_2) = \\frac{|\\vec{u}_1 \\cdot \\vec{u}_2|}{|\\vec{u}_1| \\cdot |\\vec{u}_2|}$$
- **Góc giữa đường thẳng $d$ và mặt phẳng $(P)$** (với VTCP $\\vec{u}_d$ và VTPT $\\vec{n}_P$):
$$\\sin(d, (P)) = \\frac{|\\vec{u}_d \\cdot \\vec{n}_P|}{|\\vec{u}_d| \\cdot |\\vec{n}_P|}$$
- **Khoảng cách từ điểm $M$ đến đường thẳng $d$** (qua $M_0$, VTCP $\\vec{u}$):
$$d(M, d) = \\frac{\\left|[\\overrightarrow{M_0M}, \\vec{u}]\\right|}{|\\vec{u}|}$$
- **Khoảng cách giữa hai đường thẳng chéo nhau $d_1, d_2$** (qua $M_1, M_2$ có VTCP $\\vec{u}_1, \\vec{u}_2$):
$$d(d_1, d_2) = \\frac{\\left|[\\vec{u}_1, \\vec{u}_2] \\cdot \\overrightarrow{M_1M_2}\\right|}{\\left|[\\vec{u}_1, \\vec{u}_2]\\right|}$$

## III. Phương trình Mặt cầu trong Không gian Oxyz
- **Dạng chính tắc** của mặt cầu $(S)$ tâm $I(a; b; c)$, bán kính $R$:
$$(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$$
- **Dạng tổng quát:**
$$x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$$
  - Điều kiện để phương trình là phương trình mặt cầu: $a^2 + b^2 + c^2 - d > 0$.
  - Khi đó tâm là $I(a; b; c)$ và bán kính $R = \\sqrt{a^2 + b^2 + c^2 - d}$.
- **Vị trí tương đối của mặt phẳng $(P)$ và mặt cầu $(S)$** (đặt $h = d(I, (P))$):
  - $h < R$: $(P)$ cắt $(S)$ theo đường tròn bán kính $r = \\sqrt{R^2 - h^2}$.
  - $h = R$: $(P)$ tiếp xúc với $(S)$.
  - $h > R$: $(P)$ và $(S)$ không có điểm chung.

> **Lưu ý lỗi sai thường gặp:** Góc giữa đường thẳng và mặt phẳng dùng công thức **sin** (không phải cos!). Khi đọc tâm mặt cầu từ dạng tổng quát $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$, phải chia hệ số của $x, y, z$ cho **$-2$** và kiểm tra kỹ điều kiện $a^2 + b^2 + c^2 - d > 0$.`,
    examples: [
      {
        id: 'ex_m12_10_1',
        title: 'Ví dụ 1: Lập phương trình đường thẳng vuông góc với mặt phẳng',
        problemMd: 'Viết phương trình tham số và phương trình chính tắc của đường thẳng $d$ đi qua $A(1; -2; 3)$ và vuông góc với mặt phẳng $(P): 2x + y - 3z + 5 = 0$.',
        solutionMd: `1. Vì $d \\perp (P)$ nên $d$ nhận VTPT của $(P)$ làm vectơ chỉ phương: $\\vec{u}_d = \\vec{n}_P = (2; 1; -3)$.
2. Phương trình tham số của $d$:
$$\\begin{cases} x = 1 + 2t \\\\ y = -2 + t \\\\ z = 3 - 3t \\end{cases} \\quad (t \\in \\mathbb{R})$$
3. Phương trình chính tắc của $d$:
$$\\frac{x - 1}{2} = \\frac{y + 2}{1} = \\frac{z - 3}{-3}$$`,
      },
      {
        id: 'ex_m12_10_2',
        title: 'Ví dụ 2: Xác định tâm và bán kính mặt cầu dạng tổng quát',
        problemMd: 'Tìm tọa độ tâm $I$ và bán kính $R$ của mặt cầu $(S): x^2 + y^2 + z^2 - 4x + 6y - 2z + 5 = 0$.',
        solutionMd: `1. Chia các hệ số của $x, y, z$ cho $-2$:
$$a = \\frac{-4}{-2} = 2, \\quad b = \\frac{6}{-2} = -3, \\quad c = \\frac{-2}{-2} = 1, \\quad d = 5$$
2. Suy ra tâm mặt cầu là $I(2; -3; 1)$.
3. Kiểm tra điều kiện và tính bán kính:
$$R = \\sqrt{a^2 + b^2 + c^2 - d} = \\sqrt{2^2 + (-3)^2 + 1^2 - 5} = \\sqrt{4 + 9 + 1 - 5} = \\sqrt{9} = 3$$`,
      },
      {
        id: 'ex_m12_10_3',
        title: 'Ví dụ 3: Tìm giao điểm và tính góc giữa đường thẳng với mặt phẳng',
        problemMd: 'Cho đường thẳng $d: \\frac{x - 1}{2} = \\frac{y + 1}{-1} = \\frac{z}{1}$ và mặt phẳng $(P): x + 2y + z - 5 = 0$. Tìm tọa độ giao điểm $M = d \\cap (P)$ và tính $\\sin(d, (P))$.',
        solutionMd: `1. Chuyển $d$ sang dạng tham số: $x = 1 + 2t, \\; y = -1 - t, \\; z = t$.
2. Thay vào phương trình $(P)$:
$$(1 + 2t) + 2(-1 - t) + t - 5 = 0 \\iff t - 6 = 0 \\iff t = 6$$
   Suy ra giao điểm là $M(13; -7; 6)$.
3. Ta có $\\vec{u}_d = (2; -1; 1)$ ($|\\vec{u}_d| = \\sqrt{6}$) và $\\vec{n}_P = (1; 2; 1)$ ($|\\vec{n}_P| = \\sqrt{6}$).
4. Sin của góc giữa $d$ và $(P)$:
$$\\sin(d, (P)) = \\frac{|2 \\cdot 1 + (-1) \\cdot 2 + 1 \\cdot 1|}{\\sqrt{6} \\cdot \\sqrt{6}} = \\frac{1}{6}$$`,
      },
    ],
    exercises: [
      {
        id: 'm12_l10_q1',
        topicTag: 'phuong_trinh_duong_thang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong không gian Oxyz, đường thẳng d có phương trình chính tắc dưới đây nhận vectơ nào làm vectơ chỉ phương?',
        formula: 'd: \\frac{x - 2}{3} = \\frac{y + 1}{-2} = \\frac{z - 4}{5}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\vec{u} = (2; -1; 4)' },
          { id: 'b', label: 'B', text: '', formula: '\\vec{u} = (3; -2; 5)' },
          { id: 'c', label: 'C', text: '', formula: '\\vec{u} = (-2; 1; -4)' },
          { id: 'd', label: 'D', text: '', formula: '\\vec{u} = (3; 2; 5)' },
        ],
        hint: 'Các mẫu số của phương trình chính tắc tạo thành tọa độ vectơ chỉ phương.',
        correctOptionId: 'b',
        explanation: 'Từ phương trình chính tắc (x - 2)/3 = (y + 1)/(-2) = (z - 4)/5 suy ra VTCP u⃗ = (3; -2; 5).',
      },
      {
        id: 'm12_l10_q2',
        topicTag: 'phuong_trinh_mat_cau',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Mặt cầu (S): (x - 1)² + (y + 2)² + (z - 3)² = 16 có tâm I và bán kính R là:',
        formula: '(S): (x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 16',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'I(1; -2; 3), \\; R = 4' },
          { id: 'b', label: 'B', text: '', formula: 'I(-1; 2; -3), \\; R = 4' },
          { id: 'c', label: 'C', text: '', formula: 'I(1; -2; 3), \\; R = 16' },
          { id: 'd', label: 'D', text: '', formula: 'I(1; 2; 3), \\; R = 4' },
        ],
        hint: 'Đối chiếu với dạng chuẩn (x - a)² + (y - b)² + (z - c)² = R².',
        correctOptionId: 'a',
        explanation: 'Mặt cầu có tâm I(1; -2; 3) và bán kính R = √16 = 4.',
      },
      {
        id: 'm12_l10_q3',
        topicTag: 'phuong_trinh_mat_cau',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong các phương trình sau, phương trình nào là phương trình của một mặt cầu trong không gian Oxyz?',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'x^2 + y^2 + z^2 - 2x + 4y - 6z + 15 = 0' },
          { id: 'b', label: 'B', text: '', formula: 'x^2 + y^2 + z^2 - 2x + 2y + 4z + 6 = 0' },
          { id: 'c', label: 'C', text: '', formula: 'x^2 + y^2 + z^2 - 4x + 2y - 2z + 2 = 0' },
          { id: 'd', label: 'D', text: '', formula: 'x^2 + y^2 + 2z^2 - 2x + 4y - 1 = 0' },
        ],
        hint: 'Hệ số của x², y², z² phải bằng nhau và thỏa mãn điều kiện a² + b² + c² - d > 0.',
        correctOptionId: 'c',
        explanation: 'Xét đáp án C: a = 2, b = -1, c = 1, d = 2 ⇒ a² + b² + c² - d = 4 + 1 + 1 - 2 = 4 > 0 (thỏa mãn, R = 2). Đáp án A cho -1 < 0, B cho 0, D có hệ số z² khác 1.',
      },
      {
        id: 'm12_l10_q4',
        topicTag: 'phuong_trinh_duong_thang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Điểm nào sau đây thuộc đường thẳng d: x = 1 + 2t, y = 2 - t, z = 3 + t?',
        formula: 'd: \\begin{cases} x = 1 + 2t \\\\ y = 2 - t \\\\ z = 3 + t \\end{cases}',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'M(2; -1; 1)' },
          { id: 'b', label: 'B', text: '', formula: 'N(3; 3; 4)' },
          { id: 'c', label: 'C', text: '', formula: 'P(-1; 1; 2)' },
          { id: 'd', label: 'D', text: '', formula: 'Q(3; 1; 4)' },
        ],
        hint: 'Thử chọn giá trị tham số t (ví dụ t = 1) rồi kiểm tra tọa độ.',
        correctOptionId: 'd',
        explanation: 'Thay t = 1 vào phương trình tham số ta được x = 3, y = 1, z = 4. Do đó Q(3; 1; 4) ∈ d.',
      },
      {
        id: 'm12_l10_q5',
        topicTag: 'phuong_trinh_mat_cau',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Phương trình mặt cầu có đường kính AB với A(1; 2; -1) và B(3; 0; 3) là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(x - 2)^2 + (y - 1)^2 + (z - 1)^2 = 24' },
          { id: 'b', label: 'B', text: '', formula: '(x - 2)^2 + (y - 1)^2 + (z - 1)^2 = 6' },
          { id: 'c', label: 'C', text: '', formula: '(x + 2)^2 + (y + 1)^2 + (z + 1)^2 = 6' },
          { id: 'd', label: 'D', text: '', formula: '(x - 2)^2 + (y - 1)^2 + (z - 1)^2 = \\sqrt{6}' },
        ],
        hint: 'Tâm I là trung điểm của AB và bán kính R = IA.',
        correctOptionId: 'b',
        explanation: 'Trung điểm AB là I(2; 1; 1). Bán kính R = IA = √((1 - 2)² + (2 - 1)² + (-1 - 1)²) = √6 ⇒ R² = 6. Vậy (S): (x - 2)² + (y - 1)² + (z - 1)² = 6.',
      },
      {
        id: 'm12_l10_q6',
        topicTag: 'goc_duong_thang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Góc giữa hai đường thẳng d₁ có VTCP u⃗₁ = (1; 1; 0) và d₂ có VTCP u⃗₂ = (0; 1; 1) bằng:',
        formula: '\\vec{u}_1 = (1; 1; 0), \\quad \\vec{u}_2 = (0; 1; 1)',
        options: [
          { id: 'a', label: 'A', text: '', formula: '60^\\circ' },
          { id: 'b', label: 'B', text: '', formula: '30^\\circ' },
          { id: 'c', label: 'C', text: '', formula: '45^\\circ' },
          { id: 'd', label: 'D', text: '', formula: '90^\\circ' },
        ],
        hint: 'Áp dụng công thức cos(d₁, d₂) = |u⃗₁ · u⃗₂| / (|u⃗₁| · |u⃗₂|).',
        correctOptionId: 'a',
        explanation: 'cos(d₁, d₂) = |1·0 + 1·1 + 0·1| / (√2 · √2) = 1/2 ⇒ góc giữa hai đường thẳng bằng 60°.',
      },
      {
        id: 'm12_l10_q7',
        topicTag: 'vi_tri_tuong_doi_dt_mp',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tọa độ giao điểm của đường thẳng d: (x - 1)/1 = (y - 2)/(-1) = (z + 1)/2 và mặt phẳng (P): 2x + y + z - 6 = 0 là:',
        formula: 'd: \\frac{x - 1}{1} = \\frac{y - 2}{-1} = \\frac{z + 1}{2}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(1; 2; -1)' },
          { id: 'b', label: 'B', text: '', formula: '(3; 0; 3)' },
          { id: 'c', label: 'C', text: '', formula: '(2; 1; 1)' },
          { id: 'd', label: 'D', text: '', formula: '(0; 3; -3)' },
        ],
        hint: 'Đưa d về dạng tham số (1 + t; 2 - t; -1 + 2t) rồi thay vào (P) tìm t.',
        correctOptionId: 'c',
        explanation: 'Thay x = 1 + t, y = 2 - t, z = -1 + 2t vào (P): 2(1 + t) + (2 - t) + (-1 + 2t) - 6 = 0 ⇔ 3t - 3 = 0 ⇔ t = 1. Giao điểm là (2; 1; 1).',
      },
      {
        id: 'm12_l10_q8',
        topicTag: 'tuong_giao_mp_mc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho mặt cầu (S): (x - 1)² + (y + 2)² + (z - 2)² = 25 và mặt phẳng (P): 2x - y + 2z + 1 = 0. Bán kính r của đường tròn giao tuyến giữa (P) và (S) bằng:',
        options: [
          { id: 'a', label: 'A', text: '3' },
          { id: 'b', label: 'B', text: '5' },
          { id: 'c', label: 'C', text: '', formula: '\\sqrt{34}' },
          { id: 'd', label: 'D', text: '4' },
        ],
        hint: 'Tính khoảng cách h = d(I, (P)) rồi áp dụng r = √(R² - h²).',
        correctOptionId: 'd',
        explanation: 'Mặt cầu có tâm I(1; -2; 2), R = 5. Ta có h = d(I, (P)) = |2·1 - (-2) + 2·2 + 1|/√(4 + 1 + 4) = 9/3 = 3. Suy ra r = √(5² - 3²) = 4.',
      },
      {
        id: 'm12_l10_q9',
        topicTag: 'khoang_cach_duong_thang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Trong không gian Oxyz, khoảng cách từ điểm M(1; 2; 3) đến đường thẳng d: (x - 2)/1 = (y - 1)/2 = (z - 1)/2 bằng:',
        formula: 'd: \\frac{x - 2}{1} = \\frac{y - 1}{2} = \\frac{z - 1}{2}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{\\sqrt{29}}{9}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{\\sqrt{29}}{3}' },
          { id: 'c', label: 'C', text: '', formula: '\\sqrt{29}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{5}{3}' },
        ],
        hint: 'Lấy M₀(2; 1; 1) ∈ d và u⃗ = (1; 2; 2), tính d(M, d) = |[M₀M⃗, u⃗]| / |u⃗|.',
        correctOptionId: 'b',
        explanation: 'M₀(2; 1; 1) ∈ d ⇒ M₀M⃗ = (-1; 1; 2), u⃗ = (1; 2; 2) với |u⃗| = 3. Tích có hướng [M₀M⃗, u⃗] = (-2; 4; -3) có độ dài √(4 + 16 + 9) = √29. Vậy d(M, d) = √29 / 3.',
      },
      {
        id: 'm12_l10_q10',
        topicTag: 'khoang_cach_cheo_nhau',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Khoảng cách giữa hai đường thẳng chéo nhau d₁: (x - 1)/1 = y/2 = (z - 1)/(-1) và d₂: x/1 = (y - 1)/(-1) = (z - 2)/1 bằng:',
        formula: 'd_1: \\frac{x - 1}{1} = \\frac{y}{2} = \\frac{z - 1}{-1}, \\quad d_2: \\frac{x}{1} = \\frac{y - 1}{-1} = \\frac{z - 2}{1}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{3\\sqrt{14}}{7}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{6}{7}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{\\sqrt{14}}{7}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{6\\sqrt{14}}{7}' },
        ],
        hint: 'Chọn M₁(1; 0; 1) ∈ d₁, M₂(0; 1; 2) ∈ d₂ rồi áp dụng d(d₁, d₂) = |[u⃗₁, u⃗₂] · M₁M₂⃗| / |[u⃗₁, u⃗₂]|.',
        correctOptionId: 'a',
        explanation: 'u⃗₁ = (1; 2; -1), u⃗₂ = (1; -1; 1) ⇒ [u⃗₁, u⃗₂] = (1; -2; -3), độ dài √14. M₁M₂⃗ = (-1; 1; 1) ⇒ [u⃗₁, u⃗₂]·M₁M₂⃗ = -1 - 2 - 3 = -6. Vậy d(d₁, d₂) = |-6|/√14 = 3√14 / 7.',
      },
    ],
  },
];
