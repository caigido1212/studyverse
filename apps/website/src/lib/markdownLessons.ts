import { QuestionType } from '@studyverse/shared';
import { DemoBattleQuestion } from '@/lib/sampleWorld';

export interface WorkedExample {
  id: string;
  title: string;
  problemMd: string;
  solutionMd: string;
}

export interface StudyLessonDoc {
  id: string;
  grade: 10 | 11 | 12;
  chapterTitle: string;
  lessonNumber: number;
  title: string;
  estimatedMins: number;
  rewardXp: number;
  rewardGold: number;
  objectives: string[];
  markdownContent: string;
  examples: WorkedExample[];
  exercises: DemoBattleQuestion[];
  isCustom?: boolean;
}

export const STUDY_LESSONS: StudyLessonDoc[] = [
  // ==================== TOÁN LỚP 10 ====================
  {
    id: 'math10_l1',
    grade: 10,
    chapterTitle: 'Chương I: Mệnh đề và Tập hợp',
    lessonNumber: 1,
    title: 'Mệnh đề logic, Phủ định và Lượng từ',
    estimatedMins: 18,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Phân biệt được mệnh đề, mệnh đề chứa biến và câu cảm thán/câu hỏi.',
      'Lập chính xác mệnh đề phủ định, mệnh đề kéo theo và mệnh đề đảo.',
      'Sử dụng thành thạo ký hiệu với mọi (∀) và tồn tại (∃) cùng quy tắc phủ định.',
    ],
    markdownContent: `## I. Khái niệm Mệnh đề và Mệnh đề chứa biến
- **Mệnh đề toán học** là một câu khẳng định có tính đúng hoặc sai xác định. Một mệnh đề **không thể** vừa đúng vừa sai.
- Các câu hỏi, câu cảm thán, câu mệnh lệnh **không phải** là mệnh đề.
- **Mệnh đề chứa biến** $P(x)$ là khẳng định chứa biến $x$; chưa xác định được tính đúng sai cho tới khi gán cho $x$ một giá trị cụ thể.

## II. Mệnh đề Phủ định, Kéo theo và Tương đương
- **Phủ định của $P$** ký hiệu là $\\overline{P}$. Nếu $P$ đúng thì $\\overline{P}$ sai và ngược lại.
- **Mệnh đề kéo theo** $P \\Rightarrow Q$ chỉ **sai** khi $P$ đúng và $Q$ sai. Trong định lý $P \\Rightarrow Q$, $P$ là **điều kiện đủ** để có $Q$, còn $Q$ là **điều kiện cần** để có $P$.
- **Mệnh đề tương đương** $P \\Leftrightarrow Q$ đúng khi cả $P \\Rightarrow Q$ và $Q \\Rightarrow P$ cùng đúng (khi đó $P$ là **điều kiện cần và đủ** để có $Q$).

## III. Ký hiệu Lượng từ và Quy tắc Phủ định
- Ký hiệu $\\forall$ đọc là **với mọi**; ký hiệu $\\exists$ đọc là **tồn tại (có ít nhất một)**.
- Quy tắc phủ định mệnh đề chứa lượng từ:

$$\\overline{\\forall x \\in X, \\; P(x)} \\;\\equiv\\; \\exists x \\in X, \\; \\overline{P(x)}$$

$$\\overline{\\exists x \\in X, \\; P(x)} \\;\\equiv\\; \\forall x \\in X, \\; \\overline{P(x)}$$

> **Lưu ý lỗi sai thường gặp:** Khi phủ định dấu bất đẳng thức, phủ định của $>$ là $\\le$ (không phải $<$), và phủ định của $\\ge$ là $<$ (không phải $\\le$).`,
    examples: [
      {
        id: 'ex_m10_1_1',
        title: 'Ví dụ 1: Lập mệnh đề phủ định và xét tính đúng sai',
        problemMd: 'Lập mệnh đề phủ định của $P: \\; \\forall x \\in \\mathbb{R}, \\; x^2 - 2x + 2 > 0$ và cho biết tính đúng sai của $P$.',
        solutionMd: `1. Đổi lượng từ $\\forall$ thành $\\exists$ và đảo dấu $>$ thành $\\le$:
$$\\overline{P}: \\; \\exists x \\in \\mathbb{R}, \\; x^2 - 2x + 2 \\le 0$$
2. Xét tính đúng sai của $P$: ta viết $x^2 - 2x + 2 = (x - 1)^2 + 1 \\ge 1 > 0$ với mọi $x \\in \\mathbb{R}$.
3. Kết luận: Mệnh đề $P$ **đúng**, suy ra $\\overline{P}$ **sai**.`,
      },
      {
        id: 'ex_m10_1_2',
        title: 'Ví dụ 2: Xét tính đúng sai của mệnh đề kéo theo và mệnh đề đảo',
        problemMd: 'Cho hai mệnh đề $P$: "$n$ chia hết cho 6" và $Q$: "$n$ chia hết cho 3" ($n \\in \\mathbb{Z}$). Hãy xét tính đúng sai của $P \\Rightarrow Q$ và mệnh đề đảo $Q \\Rightarrow P$.',
        solutionMd: `- Mệnh đề $P \\Rightarrow Q$: "Nếu $n$ chia hết cho 6 thì $n$ chia hết cho 3" là **đúng** (vì $6 = 2 \\times 3$).
- Mệnh đề đảo $Q \\Rightarrow P$: "Nếu $n$ chia hết cho 3 thì $n$ chia hết cho 6" là **sai** (phản ví dụ: $n = 9$ chia hết cho 3 nhưng không chia hết cho 6).`,
      },
      {
        id: 'ex_m10_1_3',
        title: 'Ví dụ 3: Kiểm chứng mệnh đề chứa lượng từ tồn tại',
        problemMd: 'Xét tính đúng sai của mệnh đề $R: \\; \\exists x \\in \\mathbb{Q}, \\; 2x^2 - 5x + 2 = 0$.',
        solutionMd: `Giải phương trình $2x^2 - 5x + 2 = 0$:
$$\\Delta = (-5)^2 - 4 \\cdot 2 \\cdot 2 = 9 \\implies x_1 = 2 \\in \\mathbb{Q}, \\quad x_2 = \\frac{1}{2} \\in \\mathbb{Q}$$
Vì tồn tại ít nhất một số hữu tỉ thỏa mãn phương trình nên mệnh đề $R$ **đúng**.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l1_e1',
        topicTag: 'menh_de_phu_dinh',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Phủ định của mệnh đề P: "∀x ∈ ℝ, x² + 4 > 0" là mệnh đề nào?',
        formula: 'P: \\; \\forall x \\in \\mathbb{R}, \\; x^2 + 4 > 0',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\exists x \\in \\mathbb{R}, \\; x^2 + 4 \\le 0' },
          { id: 'b', label: 'B', text: '', formula: '\\forall x \\in \\mathbb{R}, \\; x^2 + 4 \\le 0' },
          { id: 'c', label: 'C', text: '', formula: '\\exists x \\in \\mathbb{R}, \\; x^2 + 4 < 0' },
          { id: 'd', label: 'D', text: '', formula: '\\forall x \\in \\mathbb{R}, \\; x^2 + 4 < 0' },
        ],
        hint: 'Đổi ∀ thành ∃ và đổi dấu > thành ≤.',
        correctOptionId: 'a',
        explanation: 'Theo quy tắc phủ định lượng từ: ∀ → ∃ và (x² + 4 > 0) thành (x² + 4 ≤ 0).',
      },
      {
        id: 'm10_l1_e2',
        topicTag: 'menh_de_keo_theo',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Mệnh đề kéo theo P ⇒ Q chỉ nhận giá trị SAI trong trường hợp nào sau đây?',
        options: [
          { id: 'a', label: 'A', text: 'P sai và Q sai' },
          { id: 'b', label: 'B', text: 'P đúng và Q sai' },
          { id: 'c', label: 'C', text: 'P sai và Q đúng' },
          { id: 'd', label: 'D', text: 'P đúng và Q đúng' },
        ],
        hint: 'Nhớ bảng chân trị cơ bản của phép kéo theo.',
        correctOptionId: 'b',
        explanation: 'Mệnh đề P ⇒ Q chỉ sai khi giả thiết P đúng nhưng kết luận Q sai.',
      },
      {
        id: 'm10_l1_e3',
        topicTag: 'dieu_kien_can_du',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Với số thực x, điều kiện "x > 3" là điều kiện gì để "x² > 9"?',
        options: [
          { id: 'a', label: 'A', text: 'Điều kiện cần và đủ' },
          { id: 'b', label: 'B', text: 'Điều kiện đủ nhưng không cần' },
          { id: 'c', label: 'C', text: 'Điều kiện cần nhưng không đủ' },
          { id: 'd', label: 'D', text: 'Không phải điều kiện cần cũng không đủ' },
        ],
        hint: 'Kiểm tra hai chiều: x > 3 có suy ra x² > 9 không? Chiều ngược lại với x = -4 thì sao?',
        correctOptionId: 'b',
        explanation: 'x > 3 ⇒ x² > 9 đúng, nhưng chiều ngược lại sai (vì x = -4 có x² = 16 > 9 nhưng x < 3).',
      },
      {
        id: 'm10_l1_e4',
        topicTag: 'luong_tu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Trong các mệnh đề sau, mệnh đề nào ĐÚNG?',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\forall n \\in \\mathbb{N}, \\; n^2 > n' },
          { id: 'b', label: 'B', text: '', formula: '\\exists x \\in \\mathbb{R}, \\; x^2 + 1 = 0' },
          { id: 'c', label: 'C', text: '', formula: '\\exists n \\in \\mathbb{N}, \\; n^2 = n' },
          { id: 'd', label: 'D', text: '', formula: '\\forall x \\in \\mathbb{R}, \\; x^2 > 0' },
        ],
        hint: 'Thử các giá trị đặc biệt như n = 0, n = 1, x = 0.',
        correctOptionId: 'c',
        explanation: 'Với n = 0 hoặc n = 1 thì n² = n, nên mệnh đề C đúng. Các câu A, B, D đều sai.',
      },
    ],
  },
  {
    id: 'math10_l2',
    grade: 10,
    chapterTitle: 'Chương I: Mệnh đề và Tập hợp',
    lessonNumber: 2,
    title: 'Tập hợp và Các phép toán trên Tập số thực',
    estimatedMins: 20,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Biểu diễn được các khoảng, đoạn, nửa khoảng trên trục số thực ℝ.',
      'Thực hiện chính xác phép giao (∩), hợp (∪), hiệu (\\) và phần bù (C_ℝ A).',
      'Vận dụng công thức đếm số phần tử hợp hai tập hợp giải bài toán thực tế bằng sơ đồ Ven.',
    ],
    markdownContent: `## I. Các tập con thường dùng của tập số thực $\\mathbb{R}$
- **Khoảng:** $(a; b) = \\{x \\in \\mathbb{R} \\mid a < x < b\\}$ — không lấy hai đầu mút.
- **Đoạn:** $[a; b] = \\{x \\in \\mathbb{R} \\mid a \\le x \\le b\\}$ — lấy cả hai đầu mút.
- **Nửa khoảng:** $[a; b)$, $(a; b]$, $(-\\infty; a]$, $[a; +\\infty)$.

## II. Bốn phép toán cốt lõi trên Tập hợp
$$A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}, \\qquad A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}$$

$$A \\setminus B = \\{x \\mid x \\in A \\text{ và } x \\notin B\\}, \\qquad C_{\\mathbb{R}} A = \\mathbb{R} \\setminus A$$

## III. Công thức Sơ đồ Ven (Bài toán thực tế)
Với hai tập hợp hữu hạn $A$ và $B$, số phần tử của hợp hai tập hợp là:
$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$

> **Kinh nghiệm làm bài trục số:** Khi lấy phần bù $C_{\\mathbb{R}} A$ hoặc phép hiệu $A \\setminus B$, dấu ngoặc vuông $[$ tại điểm bị loại sẽ đổi thành ngoặc tròn $($, và ngược lại ngoặc tròn $($ đổi thành ngoặc vuông $[$.`,
    examples: [
      {
        id: 'ex_m10_2_1',
        title: 'Ví dụ 1: Tìm giao và hợp của hai nửa khoảng',
        problemMd: 'Cho $A = [-2; 5)$ và $B = (1; 8]$. Tìm $A \\cap B$ và $A \\cup B$.',
        solutionMd: `Biểu diễn trên trục số theo thứ tự $-2 < 1 < 5 < 8$:
- Phần chung của cả $A$ và $B$ chạy từ $1$ đến $5$ (không lấy $1$ và không lấy $5$):
$$A \\cap B = (1; 5)$$
- Hợp tất cả các phần tử thuộc $A$ hoặc $B$ kéo dài từ $-2$ đến $8$:
$$A \\cup B = [-2; 8]$$`,
      },
      {
        id: 'ex_m10_2_2',
        title: 'Ví dụ 2: Tìm hiệu và phần bù trong ℝ',
        problemMd: 'Cho $A = [-3; 4)$. Tìm phần bù $C_{\\mathbb{R}} A = \\mathbb{R} \\setminus A$.',
        solutionMd: `Loại bỏ các số $x$ thỏa $-3 \\le x < 4$ khỏi tập $\\mathbb{R}$:
- Vì $-3 \\in A$ nên $-3 \\notin C_{\\mathbb{R}} A$ (ngoặc tròn).
- Vì $4 \\notin A$ nên $4 \\in C_{\\mathbb{R}} A$ (ngoặc vuông).
$$C_{\\mathbb{R}} A = (-\\infty; -3) \\cup [4; +\\infty)$$`,
      },
      {
        id: 'ex_m10_2_3',
        title: 'Ví dụ 3: Ứng dụng sơ đồ Ven giải bài toán lớp học',
        problemMd: 'Lớp 10A có 42 học sinh, trong đó 26 bạn giỏi Toán, 22 bạn giỏi Lý và 12 bạn giỏi cả hai môn. Hỏi có bao nhiêu bạn chưa giỏi môn nào trong hai môn trên?',
        solutionMd: `Gọi $T$ là tập học sinh giỏi Toán, $L$ là tập học sinh giỏi Lý.
1. Số học sinh giỏi ít nhất một môn:
$$n(T \\cup L) = 26 + 22 - 12 = 36$$
2. Số học sinh chưa giỏi môn nào trong hai môn: $42 - 36 = 6$ học sinh.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l2_e1',
        topicTag: 'giao_tap_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tìm giao của hai tập hợp A và B:',
        formula: 'A = [-1; 4), \\quad B = (2; 7] \\implies A \\cap B = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[2; 4]' },
          { id: 'b', label: 'B', text: '', formula: '(2; 4)' },
          { id: 'c', label: 'C', text: '', formula: '[-1; 7]' },
          { id: 'd', label: 'D', text: '', formula: '(2; 4]' },
        ],
        hint: '2 không thuộc B (ngoặc tròn), 4 không thuộc A (ngoặc tròn).',
        correctOptionId: 'b',
        explanation: 'Miền chung chạy từ 2 đến 4 không lấy cả hai đầu mút nên A ∩ B = (2; 4).',
      },
      {
        id: 'm10_l2_e2',
        topicTag: 'hieu_tap_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tìm tập hiệu A \\ B biết:',
        formula: 'A = [-2; 5], \\quad B = (1; 7) \\implies A \\setminus B = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[-2; 1)' },
          { id: 'b', label: 'B', text: '', formula: '[-2; 1]' },
          { id: 'c', label: 'C', text: '', formula: '(5; 7)' },
          { id: 'd', label: 'D', text: '', formula: '(1; 5]' },
        ],
        hint: '1 không thuộc B nên khi bỏ B khỏi A, số 1 vẫn còn lại trong A \\ B.',
        correctOptionId: 'b',
        explanation: 'Bỏ khoảng (1; 7) khỏi [-2; 5] ta còn lại đoạn [-2; 1].',
      },
      {
        id: 'm10_l2_e3',
        topicTag: 'phan_bu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Phần bù của tập A = (-∞; 3] trong tập số thực ℝ là:',
        formula: 'C_{\\mathbb{R}}(-\\infty; 3]',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[3; +\\infty)' },
          { id: 'b', label: 'B', text: '', formula: '(3; +\\infty)' },
          { id: 'c', label: 'C', text: '', formula: '(-\\infty; 3)' },
          { id: 'd', label: 'D', text: '', formula: '(0; 3)' },
        ],
        hint: 'Số 3 đã thuộc A nên phần bù không chứa 3.',
        correctOptionId: 'b',
        explanation: 'ℝ \\ (-∞; 3] = (3; +∞).',
      },
      {
        id: 'm10_l2_e4',
        topicTag: 'so_do_ven',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Một câu lạc bộ có 40 học sinh: 25 bạn chơi cờ vua, 20 bạn chơi bóng bàn, 10 bạn chơi cả hai. Có bao nhiêu bạn không chơi môn nào?',
        options: [
          { id: 'a', label: 'A', text: '5 học sinh' },
          { id: 'b', label: 'B', text: '10 học sinh' },
          { id: 'c', label: 'C', text: '15 học sinh' },
          { id: 'd', label: 'D', text: '0 học sinh' },
        ],
        hint: 'Tính n(A ∪ B) = 25 + 20 - 10 rồi lấy 40 trừ đi.',
        correctOptionId: 'a',
        explanation: 'Số bạn chơi ít nhất 1 môn là 35 → số bạn không chơi môn nào là 40 - 35 = 5.',
      },
    ],
  },
  {
    id: 'math10_l3',
    grade: 10,
    chapterTitle: 'Chương III & VI: Hàm số bậc hai và Tam thức bậc hai',
    lessonNumber: 3,
    title: 'Hàm số bậc hai, Đồ thị Parabol và Dấu Tam thức bậc hai',
    estimatedMins: 22,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Xác định nhanh tọa độ đỉnh, trục đối xứng và chiều biến thiên của Parabol y = ax² + bx + c.',
      'Nắm vững định lý về dấu của tam thức bậc hai theo biệt thức Δ.',
      'Giải thành thạo bất phương trình bậc hai một ẩn và bài toán tìm tham số m.',
    ],
    markdownContent: `## I. Hàm số bậc hai và Đồ thị Parabol
Hàm số bậc hai có dạng $y = ax^2 + bx + c$ ($a \\neq 0$), đồ thị là một **Parabol $(P)$**:
- **Tọa độ đỉnh:** $I\\left(-\\frac{b}{2a}; \\; -\\frac{\\Delta}{4a}\\right)$ với $\\Delta = b^2 - 4ac$.
- **Trục đối xứng:** Đường thẳng $x = -\\frac{b}{2a}$.
- **Bề lõm:** Nếu $a > 0$ parabol quay bề lõm lên trên (đạt GTNN tại đỉnh); nếu $a < 0$ parabol quay bề lõm xuống dưới (đạt GTLN tại đỉnh).

## II. Định lý về Dấu của Tam thức bậc hai $f(x) = ax^2 + bx + c$
- Nếu $\\Delta < 0$: $f(x)$ **luôn cùng dấu với hệ số $a$** với mọi $x \\in \\mathbb{R}$.
- Nếu $\\Delta = 0$: $f(x)$ cùng dấu với $a$ với mọi $x \\neq -\\frac{b}{2a}$.
- Nếu $\\Delta > 0$: $f(x)$ có hai nghiệm phân biệt $x_1 < x_2$. Quy tắc ghi nhớ: **"Trong trái — Ngoài cùng"** (trong khoảng $(x_1; x_2)$ trái dấu với $a$; ngoài khoảng hai nghiệm cùng dấu với $a$).

> **Điều kiện tam thức luôn dương với mọi $x \\in \\mathbb{R}$:**
> $$ax^2 + bx + c > 0, \\; \\forall x \\in \\mathbb{R} \\iff \\begin{cases} a > 0 \\\\ \\Delta < 0 \\end{cases}$$`,
    examples: [
      {
        id: 'ex_m10_3_1',
        title: 'Ví dụ 1: Tìm đỉnh, trục đối xứng và khoảng đồng biến',
        problemMd: 'Cho parabol $(P): y = 2x^2 - 8x + 5$. Tìm tọa độ đỉnh $I$, trục đối xứng và khoảng đồng biến.',
        solutionMd: `1. Hoành độ đỉnh: $x_I = -\\frac{-8}{2 \\cdot 2} = 2$.
2. Tung độ đỉnh: $y_I = 2(2)^2 - 8(2) + 5 = -3 \\implies I(2; -3)$.
3. Trục đối xứng là $x = 2$. Vì $a = 2 > 0$ nên hàm số **đồng biến** trên $(2; +\\infty)$ và nghịch biến trên $(-\\infty; 2)$.`,
      },
      {
        id: 'ex_m10_3_2',
        title: 'Ví dụ 2: Giải bất phương trình bậc hai',
        problemMd: 'Giải bất phương trình $x^2 - 5x + 6 \\le 0$.',
        solutionMd: `Tam thức $f(x) = x^2 - 5x + 6$ có $a = 1 > 0$ và hai nghiệm $x_1 = 2, x_2 = 3$.
Áp dụng quy tắc "Trong trái, ngoài cùng", $f(x) \\le 0$ khi $x$ nằm trong đoạn hai nghiệm:
$$S = [2; 3]$$`,
      },
      {
        id: 'ex_m10_3_3',
        title: 'Ví dụ 3: Tìm tham số m để tam thức luôn dương',
        problemMd: 'Tìm tất cả giá trị của $m$ để $x^2 - 2mx + m + 6 > 0$ với mọi $x \\in \\mathbb{R}$.',
        solutionMd: `Vì hệ số $a = 1 > 0$, yêu cầu bài toán tương đương $\\Delta' < 0$:
$$\\Delta' = (-m)^2 - 1 \\cdot (m + 6) = m^2 - m - 6 < 0$$
Giải bất phương trình bậc hai ẩn $m$ (nghiệm $-2$ và $3$) ta được $-2 < m < 3$.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l3_e1',
        topicTag: 'dinh_parabol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tọa độ đỉnh I của parabol y = x² - 6x + 10 là:',
        formula: 'y = x^2 - 6x + 10',
        options: [
          { id: 'a', label: 'A', text: 'I(3; 1)' },
          { id: 'b', label: 'B', text: 'I(-3; 37)' },
          { id: 'c', label: 'C', text: 'I(3; 10)' },
          { id: 'd', label: 'D', text: 'I(6; 10)' },
        ],
        hint: 'Tính x = -b / (2a) = 3, sau đó thay x = 3 vào phương trình.',
        correctOptionId: 'a',
        explanation: 'x = 6/2 = 3 → y = 9 - 18 + 10 = 1 → I(3; 1).',
      },
      {
        id: 'm10_l3_e2',
        topicTag: 'bpt_bac_hai',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tập nghiệm của bất phương trình x² - 4x + 3 < 0 là:',
        formula: 'x^2 - 4x + 3 < 0',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(1; 3)' },
          { id: 'b', label: 'B', text: '', formula: '[1; 3]' },
          { id: 'c', label: 'C', text: '', formula: '(-\\infty; 1) \\cup (3; +\\infty)' },
          { id: 'd', label: 'D', text: '', formula: '(-3; -1)' },
        ],
        hint: 'a = 1 > 0, nghiệm là 1 và 3; lấy khoảng trong trái dấu với a.',
        correctOptionId: 'a',
        explanation: 'Theo quy tắc trong trái ngoài cùng, x² - 4x + 3 < 0 ⇔ 1 < x < 3.',
      },
      {
        id: 'm10_l3_e3',
        topicTag: 'bien_thien_parabol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hàm số y = -x² + 4x - 1 đạt giá trị lớn nhất bằng bao nhiêu?',
        formula: 'y = -x^2 + 4x - 1',
        options: [
          { id: 'a', label: 'A', text: '2' },
          { id: 'b', label: 'B', text: '3' },
          { id: 'c', label: 'C', text: '-1' },
          { id: 'd', label: 'D', text: '4' },
        ],
        hint: 'Vì a = -1 < 0, hàm đạt GTLN tại hoành độ đỉnh x = 2.',
        correctOptionId: 'b',
        explanation: 'Thay x = 2 vào hàm số: y = -4 + 8 - 1 = 3.',
      },
      {
        id: 'm10_l3_e4',
        topicTag: 'tham_so_tam_thuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Điều kiện để x² + 2x + m > 0 với mọi x ∈ ℝ là:',
        formula: 'x^2 + 2x + m > 0, \\; \\forall x \\in \\mathbb{R}',
        options: [
          { id: 'a', label: 'A', text: 'm > 1' },
          { id: 'b', label: 'B', text: 'm ≥ 1' },
          { id: 'c', label: 'C', text: 'm < 1' },
          { id: 'd', label: 'D', text: 'm > 0' },
        ],
        hint: 'Xét Δ\' = 1 - m < 0.',
        correctOptionId: 'a',
        explanation: 'Vì a = 1 > 0, cần Δ\' = 1² - m < 0 ⇔ m > 1.',
      },
    ],
  },
  {
    id: 'math10_l4',
    grade: 10,
    chapterTitle: 'Chương IV & VIII: Vectơ Oxy và Đại số Tổ hợp',
    lessonNumber: 4,
    title: 'Tọa độ Vectơ, Tích vô hướng và Tổ hợp – Xác suất',
    estimatedMins: 22,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Tính thành thạo độ dài, tích vô hướng và góc giữa hai vectơ theo tọa độ Oxy.',
      'Phân biệt chính xác Hoán vị ($P_n$), Chỉnh hợp ($A_n^k$) và Tổ hợp ($C_n^k$).',
      'Tính được xác suất cổ điển của biến cố đơn giản.',
    ],
    markdownContent: `## I. Tọa độ Vectơ và Tích vô hướng trong mặt phẳng $Oxy$
Cho $\\vec{a} = (x_1; y_1)$ và $\\vec{b} = (x_2; y_2)$:
- **Tích vô hướng:** $\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2$.
- **Điều kiện vuông góc:** $\\vec{a} \\perp \\vec{b} \\iff x_1 x_2 + y_1 y_2 = 0$.
- **Độ dài và góc giữa hai vectơ:**
$$|\\vec{a}| = \\sqrt{x_1^2 + y_1^2}, \\qquad \\cos(\\vec{a}, \\vec{b}) = \\frac{x_1 x_2 + y_1 y_2}{\\sqrt{x_1^2 + y_1^2}\\cdot\\sqrt{x_2^2 + y_2^2}}$$

## II. Phân biệt Hoán vị, Chỉnh hợp và Tổ hợp
- **Hoán vị ($P_n = n!$):** Sắp xếp toàn bộ $n$ phần tử khác nhau theo thứ tự.
- **Chỉnh hợp ($A_n^k = \\frac{n!}{(n-k)!}$):** Chọn $k$ phần tử từ $n$ phần tử và **có sắp thứ tự**.
- **Tổ hợp ($C_n^k = \\frac{n!}{k!(n-k)!}$):** Chọn $k$ phần tử từ $n$ phần tử và **không phân biệt thứ tự**.

> **Mẹo phân biệt nhanh:** Cứ thấy chọn "ban cán sự gồm Lớp trưởng, Lớp phó" hoặc "lập số tự nhiên" là **Chỉnh hợp** (có thứ tự); còn chọn "một nhóm trực nhật" hoặc "chọn 3 bạn ngẫu nhiên" là **Tổ hợp** (không có thứ tự).`,
    examples: [
      {
        id: 'ex_m10_4_1',
        title: 'Ví dụ 1: Tìm tham số để hai vectơ vuông góc',
        problemMd: 'Cho $\\vec{u} = (3; -2)$ và $\\vec{v} = (m; 6)$. Tìm $m$ để $\\vec{u} \\perp \\vec{v}$.',
        solutionMd: `Hai vectơ vuông góc khi và chỉ khi tích vô hướng bằng $0$:
$$\\vec{u} \\cdot \\vec{v} = 3m + (-2) \\cdot 6 = 0 \\iff 3m = 12 \\iff m = 4$$`,
      },
      {
        id: 'ex_m10_4_2',
        title: 'Ví dụ 2: Chọn tổ hợp vs chỉnh hợp',
        problemMd: 'Từ 8 học sinh, có bao nhiêu cách: (a) Chọn 3 bạn làm trực nhật? (b) Chọn 1 lớp trưởng và 1 lớp phó?',
        solutionMd: `- (a) Không phân biệt thứ tự nên dùng tổ hợp: $C_8^3 = \\frac{8 \\cdot 7 \\cdot 6}{6} = 56$ cách.
- (b) Có phân biệt chức vụ (có thứ tự) nên dùng chỉnh hợp: $A_8^2 = 8 \\cdot 7 = 56$ cách.`,
      },
      {
        id: 'ex_m10_4_3',
        title: 'Ví dụ 3: Tính xác suất cổ điển',
        problemMd: 'Gieo một con xúc xắc cân đối đồng chất một lần. Tính xác suất để mặt xuất hiện có số chấm là số nguyên tố.',
        solutionMd: `Không gian mẫu $\\Omega = \\{1; 2; 3; 4; 5; 6\\} \\implies n(\\Omega) = 6$.
Biến cố $A = \\{2; 3; 5\\} \\implies n(A) = 3$.
Vậy $P(A) = \\frac{3}{6} = \\frac{1}{2}$.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l4_e1',
        topicTag: 'tich_vo_huong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho u = (2; -5) và v = (4; 2). Giá trị tích vô hướng u · v bằng:',
        formula: '\\vec{u} = (2; -5), \\; \\vec{v} = (4; 2)',
        options: [
          { id: 'a', label: 'A', text: '-2' },
          { id: 'b', label: 'B', text: '18' },
          { id: 'c', label: 'C', text: '2' },
          { id: 'd', label: 'D', text: '-18' },
        ],
        hint: 'Tính 2×4 + (-5)×2.',
        correctOptionId: 'a',
        explanation: 'u · v = 8 - 10 = -2.',
      },
      {
        id: 'm10_l4_e2',
        topicTag: 'vecto_vuong_goc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hai vectơ a = (2; m) và b = (3; -6) vuông góc khi m bằng:',
        options: [
          { id: 'a', label: 'A', text: 'm = 1' },
          { id: 'b', label: 'B', text: 'm = -1' },
          { id: 'c', label: 'C', text: 'm = 4' },
          { id: 'd', label: 'D', text: 'm = -4' },
        ],
        hint: 'Giải 2×3 + m×(-6) = 0.',
        correctOptionId: 'a',
        explanation: '6 - 6m = 0 ⇔ m = 1.',
      },
      {
        id: 'm10_l4_e3',
        topicTag: 'to_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Số cách chọn 3 học sinh từ nhóm 7 học sinh để đi dự hội thảo là:',
        formula: 'C_7^3',
        options: [
          { id: 'a', label: 'A', text: '21' },
          { id: 'b', label: 'B', text: '35' },
          { id: 'c', label: 'C', text: '210' },
          { id: 'd', label: 'D', text: '42' },
        ],
        hint: 'Tính C(7, 3) = (7 × 6 × 5) / 6.',
        correctOptionId: 'b',
        explanation: 'C(7, 3) = 35 cách.',
      },
      {
        id: 'm10_l4_e4',
        topicTag: 'chinh_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Từ các chữ số 1, 2, 3, 4, 5 lập được bao nhiêu số tự nhiên có 2 chữ số khác nhau?',
        formula: 'A_5^2',
        options: [
          { id: 'a', label: 'A', text: '10' },
          { id: 'b', label: 'B', text: '20' },
          { id: 'c', label: 'C', text: '25' },
          { id: 'd', label: 'D', text: '15' },
        ],
        hint: 'Có thứ tự giữa hàng chục và hàng đơn vị → A(5, 2) = 5 × 4.',
        correctOptionId: 'b',
        explanation: 'A(5, 2) = 5 × 4 = 20 số.',
      },
    ],
  },
  {
    id: 'math10_l5',
    grade: 10,
    chapterTitle: 'Chương VII: Phương pháp tọa độ trong mặt phẳng Oxy',
    lessonNumber: 5,
    title: 'Đường thẳng, Khoảng cách và Đường tròn trong Oxy',
    estimatedMins: 24,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Viết được phương trình tham số và phương trình tổng quát của đường thẳng trong Oxy.',
      'Vận dụng chính xác công thức khoảng cách từ một điểm đến đường thẳng.',
      'Xác định tâm, bán kính và viết phương trình tiếp tuyến của đường tròn.',
    ],
    markdownContent: `## I. Đường thẳng trong mặt phẳng tọa độ $Oxy$
- **Phương trình tổng quát:** $\\Delta: ax + by + c = 0$ nhận $\\vec{n} = (a; b)$ làm **vectơ pháp tuyến (VTPT)** và $\\vec{u} = (-b; a)$ làm **vectơ chỉ phương (VTCP)**.
- **Khoảng cách từ điểm $M(x_0; y_0)$ đến đường thẳng $\\Delta: ax + by + c = 0$:**
$$d(M, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$$

## II. Đường tròn trong mặt phẳng tọa độ
- **Dạng chính tắc:** $(x - a)^2 + (y - b)^2 = R^2$ có tâm $I(a; b)$ và bán kính $R$.
- **Dạng tổng quát:** $x^2 + y^2 - 2ax - 2by + c = 0$ (điều kiện $a^2 + b^2 - c > 0$) có tâm $I(a; b)$ và bán kính:
$$R = \\sqrt{a^2 + b^2 - c}$$`,
    examples: [
      {
        id: 'ex_m10_5_1',
        title: 'Ví dụ 1: Tính khoảng cách từ điểm đến đường thẳng',
        problemMd: 'Tính khoảng cách từ $M(2; -1)$ đến đường thẳng $\\Delta: 3x - 4y + 5 = 0$.',
        solutionMd: `$$d(M, \\Delta) = \\frac{|3(2) - 4(-1) + 5|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 + 4 + 5|}{5} = \\frac{15}{5} = 3$$`,
      },
      {
        id: 'ex_m10_5_2',
        title: 'Ví dụ 2: Tìm tâm và bán kính đường tròn tổng quát',
        problemMd: 'Tìm tâm $I$ và bán kính $R$ của đường tròn $(C): x^2 + y^2 - 6x + 4y - 12 = 0$.',
        solutionMd: `Chia hệ số của $x, y$ cho $-2$ được $a = 3, b = -2 \\implies I(3; -2)$.
Bán kính: $R = \\sqrt{3^2 + (-2)^2 - (-12)} = \\sqrt{9 + 4 + 12} = 5$.`,
      },
      {
        id: 'ex_m10_5_3',
        title: 'Ví dụ 3: Viết phương trình tổng quát đường thẳng qua 1 điểm và có VTPT',
        problemMd: 'Viết phương trình tổng quát đường thẳng đi qua $A(1; 3)$ và có VTPT $\\vec{n} = (2; -5)$.',
        solutionMd: `$$2(x - 1) - 5(y - 3) = 0 \\iff 2x - 5y + 13 = 0$$`,
      },
    ],
    exercises: [
      {
        id: 'm10_l5_e1',
        topicTag: 'duong_thang_oxy',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Vectơ pháp tuyến của đường thẳng Δ: 4x - 3y + 7 = 0 là:',
        options: [
          { id: 'a', label: 'A', text: '(4; -3)' },
          { id: 'b', label: 'B', text: '(3; 4)' },
          { id: 'c', label: 'C', text: '(4; 7)' },
          { id: 'd', label: 'D', text: '(-3; 7)' },
        ],
        hint: 'Lấy hệ số trước x và y.',
        correctOptionId: 'a',
        explanation: 'Đường thẳng ax + by + c = 0 có VTPT n = (a; b) = (4; -3).',
      },
      {
        id: 'm10_l5_e2',
        topicTag: 'khoang_cach_oxy',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Khoảng cách từ gốc tọa độ O(0; 0) đến đường thẳng Δ: 3x + 4y - 10 = 0 bằng:',
        formula: 'd(O, \\Delta) = \\frac{|-10|}{\\sqrt{3^2 + 4^2}}',
        options: [
          { id: 'a', label: 'A', text: '2' },
          { id: 'b', label: 'B', text: '10' },
          { id: 'c', label: 'C', text: '5' },
          { id: 'd', label: 'D', text: '2,5' },
        ],
        hint: 'Tính |-10| / 5.',
        correctOptionId: 'a',
        explanation: 'd(O, Δ) = 10 / 5 = 2.',
      },
      {
        id: 'm10_l5_e3',
        topicTag: 'duong_tron_oxy',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tâm I và bán kính R của đường tròn (x - 2)² + (y + 5)² = 36 là:',
        options: [
          { id: 'a', label: 'A', text: 'I(2; -5), R = 6' },
          { id: 'b', label: 'B', text: 'I(-2; 5), R = 6' },
          { id: 'c', label: 'C', text: 'I(2; -5), R = 36' },
          { id: 'd', label: 'D', text: 'I(-2; -5), R = 6' },
        ],
        hint: 'Đổi dấu trong ngoặc và lấy căn bậc hai của 36.',
        correctOptionId: 'a',
        explanation: 'Tâm I(2; -5) và bán kính R = √36 = 6.',
      },
      {
        id: 'm10_l5_e4',
        topicTag: 'duong_tron_oxy',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Bán kính của đường tròn x² + y² - 4x - 2y - 4 = 0 là:',
        options: [
          { id: 'a', label: 'A', text: '3' },
          { id: 'b', label: 'B', text: '9' },
          { id: 'c', label: 'C', text: '4' },
          { id: 'd', label: 'D', text: '2' },
        ],
        hint: 'a = 2, b = 1, c = -4 → R = √(a² + b² - c).',
        correctOptionId: 'a',
        explanation: 'R = √(4 + 1 - (-4)) = √9 = 3.',
      },
    ],
  },
  {
    id: 'math10_l6',
    grade: 10,
    chapterTitle: 'Chương VII & Hệ bậc nhất ba ẩn: Ba đường Conic và Nhị thức Newton',
    lessonNumber: 6,
    title: 'Ba đường Conic (Elip, Hypebol, Parabol) và Nhị thức Newton',
    estimatedMins: 22,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Nhận diện phương trình chính tắc của Elip, Hypebol và Parabol.',
      'Tính chính xác tiêu cự, độ dài trục lớn, trục nhỏ và đường chuẩn của các đường Conic.',
      'Khai triển Nhị thức Newton (a + b)ⁿ với n = 4, n = 5 và tìm hệ số số hạng.',
    ],
    markdownContent: `## I. Phương trình chính tắc của Ba đường Conic
- **Đường Elip $(E)$:** $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b > 0$), tiêu cự $2c = 2\\sqrt{a^2 - b^2}$, trục lớn $2a$, trục nhỏ $2b$.
- **Đường Hypebol $(H)$:** $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ ($a, b > 0$), tiêu cự $2c = 2\\sqrt{a^2 + b^2}$, trục thực $2a$, trục ảo $2b$.
- **Đường Parabol $(P)$:** $y^2 = 2px$ ($p > 0$), tiêu điểm $F\\left(\\frac{p}{2}; 0\\right)$ và đường chuẩn $\\Delta: x = -\\frac{p}{2}$.

## II. Khai triển Nhị thức Newton ($n = 4, 5$)
$$(a + b)^4 = C_4^0 a^4 + C_4^1 a^3 b + C_4^2 a^2 b^2 + C_4^3 a b^3 + C_4^4 b^4$$
$$(a + b)^5 = a^5 + 5a^4b + 10a^3b^2 + 10a^2b^3 + 5ab^4 + b^5$$`,
    examples: [
      {
        id: 'ex_m10_6_1',
        title: 'Ví dụ 1: Tìm tiêu cự và trục lớn của Elip',
        problemMd: 'Cho Elip $(E): \\frac{x^2}{25} + \\frac{y^2}{9} = 1$. Tìm độ dài trục lớn và tiêu cự.',
        solutionMd: `Ta có $a^2 = 25 \\implies a = 5$ và $b^2 = 9 \\implies b = 3$.
- Độ dài trục lớn: $2a = 10$.
- $c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9} = 4 \\implies$ tiêu cự $2c = 8$.`,
      },
      {
        id: 'ex_m10_6_2',
        title: 'Ví dụ 2: Tìm tiêu điểm và đường chuẩn của Parabol',
        problemMd: 'Cho Parabol $(P): y^2 = 8x$. Tìm tọa độ tiêu điểm $F$ và phương trình đường chuẩn.',
        solutionMd: `Ta có $2p = 8 \\implies p = 4$.
- Tiêu điểm $F\\left(\\frac{p}{2}; 0\\right) = (2; 0)$.
- Đường chuẩn: $x = -\\frac{p}{2} = -2$.`,
      },
      {
        id: 'ex_m10_6_3',
        title: 'Ví dụ 3: Tìm hệ số trong khai triển Nhị thức Newton',
        problemMd: 'Tìm hệ số của $x^2$ trong khai triển $(x + 2)^4$.',
        solutionMd: `Số hạng chứa $x^2$ là $C_4^2 x^2 \\cdot 2^2 = 6 \\cdot 4 x^2 = 24x^2$. Vậy hệ số là $24$.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l6_e1',
        topicTag: 'elip',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tiêu cự của Elip (E): x²/169 + y²/144 = 1 bằng:',
        formula: '\\frac{x^2}{169} + \\frac{y^2}{144} = 1',
        options: [
          { id: 'a', label: 'A', text: '10' },
          { id: 'b', label: 'B', text: '5' },
          { id: 'c', label: 'C', text: '26' },
          { id: 'd', label: 'D', text: '24' },
        ],
        hint: 'c = √(169 - 144) = 5 → tiêu cự là 2c.',
        correctOptionId: 'a',
        explanation: 'c = 5 nên tiêu cự 2c = 10.',
      },
      {
        id: 'm10_l6_e2',
        topicTag: 'parabol_conic',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Đường chuẩn của Parabol (P): y² = 12x là:',
        options: [
          { id: 'a', label: 'A', text: 'x = -3' },
          { id: 'b', label: 'B', text: 'x = 3' },
          { id: 'c', label: 'C', text: 'x = -6' },
          { id: 'd', label: 'D', text: 'y = -3' },
        ],
        hint: '2p = 12 ⇒ p = 6 ⇒ đường chuẩn x = -p/2.',
        correctOptionId: 'a',
        explanation: 'p = 6 nên x = -6/2 = -3.',
      },
      {
        id: 'm10_l6_e3',
        topicTag: 'hypebol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tiêu cự của Hypebol (H): x²/9 - y²/16 = 1 bằng:',
        options: [
          { id: 'a', label: 'A', text: '10' },
          { id: 'b', label: 'B', text: '5' },
          { id: 'c', label: 'C', text: '6' },
          { id: 'd', label: 'D', text: '8' },
        ],
        hint: 'Với Hypebol: c² = a² + b² = 9 + 16 = 25.',
        correctOptionId: 'a',
        explanation: 'c = 5 ⇒ tiêu cự 2c = 10.',
      },
      {
        id: 'm10_l6_e4',
        topicTag: 'nhi_thuc_newton',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Khai triển (a + b)⁵ có tất cả bao nhiêu số hạng?',
        options: [
          { id: 'a', label: 'A', text: '6 số hạng' },
          { id: 'b', label: 'B', text: '5 số hạng' },
          { id: 'c', label: 'C', text: '4 số hạng' },
          { id: 'd', label: 'D', text: '10 số hạng' },
        ],
        hint: 'Khai triển (a + b)ⁿ luôn có n + 1 số hạng.',
        correctOptionId: 'a',
        explanation: 'Với n = 5, khai triển có 5 + 1 = 6 số hạng.',
      },
    ],
  },

  // ==================== TOÁN LỚP 11 ====================
  {
    id: 'math11_l1',
    grade: 11,
    chapterTitle: 'Chương I: Hàm số lượng giác và Phương trình lượng giác',
    lessonNumber: 1,
    title: 'Công thức Lượng giác và Phương trình Lượng giác cơ bản',
    estimatedMins: 22,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Ghi nhớ và vận dụng các công thức cộng, công thức nhân đôi.',
      'Giải chính xác 4 phương trình lượng giác cơ bản (sin, cos, tan, cot).',
      'Xác định đúng chu kỳ và tập xác định của hàm số lượng giác.',
    ],
    markdownContent: `## I. Hệ thức lượng giác cơ bản và Công thức nhân đôi
$$\\sin^2 x + \\cos^2 x = 1, \\qquad 1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$$

$$\\sin 2x = 2\\sin x\\cos x, \\qquad \\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$$

## II. Phương trình lượng giác cơ bản
- $\\sin x = \\sin \\alpha \\iff x = \\alpha + k2\\pi$ hoặc $x = \\pi - \\alpha + k2\\pi$ ($k \\in \\mathbb{Z}$).
- $\\cos x = \\cos \\alpha \\iff x = \\pm \\alpha + k2\\pi$ ($k \\in \\mathbb{Z}$).
- $\\tan x = \\tan \\alpha \\iff x = \\alpha + k\\pi$ ($k \\in \\mathbb{Z}$, điều kiện $x \\neq \\frac{\\pi}{2} + m\\pi$).

> **Lưu ý quan trọng:** Chu kỳ tuần hoàn của $\\sin x, \\cos x$ là $2\\pi$, còn chu kỳ của $\\tan x, \\cot x$ là $\\pi$. Không quên điều kiện $|m| \\le 1$ khi giải $\\sin x = m$ hoặc $\\cos x = m$.`,
    examples: [
      {
        id: 'ex_m11_1_1',
        title: 'Ví dụ 1: Tính cos 2α khi biết sin α',
        problemMd: 'Biết $\\sin \\alpha = \\frac{3}{5}$. Tính giá trị $\\cos 2\\alpha$.',
        solutionMd: `Áp dụng công thức nhân đôi $\\cos 2\\alpha = 1 - 2\\sin^2 \\alpha$:
$$\\cos 2\\alpha = 1 - 2\\left(\\frac{3}{5}\\right)^2 = 1 - \\frac{18}{25} = \\frac{7}{25}$$`,
      },
      {
        id: 'ex_m11_1_2',
        title: 'Ví dụ 2: Giải phương trình sin cơ bản',
        problemMd: 'Giải phương trình $2\\sin x - \\sqrt{3} = 0$.',
        solutionMd: `Ta có $\\sin x = \\frac{\\sqrt{3}}{2} = \\sin\\frac{\\pi}{3}$.
Suy ra hai họ nghiệm ($k \\in \\mathbb{Z}$):
$$x = \\frac{\\pi}{3} + k2\\pi \\quad \\text{hoặc} \\quad x = \\frac{2\\pi}{3} + k2\\pi$$`,
      },
      {
        id: 'ex_m11_1_3',
        title: 'Ví dụ 3: Tìm tập giá trị của hàm lượng giác',
        problemMd: 'Tìm giá trị lớn nhất và nhỏ nhất của $y = 3\\cos x - 2$.',
        solutionMd: `Vì $-1 \\le \\cos x \\le 1$ với mọi $x \\in \\mathbb{R}$, nhân hai vế với 3 rồi trừ 2:
$$-5 \\le 3\\cos x - 2 \\le 1$$
Vậy GTLN là $1$ và GTNN là $-5$.`,
      },
    ],
    exercises: [
      {
        id: 'm11_l1_e1',
        topicTag: 'luong_giac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho sin α = 1/3. Giá trị của cos 2α bằng:',
        formula: '\\cos 2\\alpha = 1 - 2\\sin^2\\alpha',
        options: [
          { id: 'a', label: 'A', text: '7/9' },
          { id: 'b', label: 'B', text: '5/9' },
          { id: 'c', label: 'C', text: '1/9' },
          { id: 'd', label: 'D', text: '8/9' },
        ],
        hint: 'Thay sin α = 1/3 vào 1 - 2sin²α.',
        correctOptionId: 'a',
        explanation: 'cos 2α = 1 - 2(1/9) = 7/9.',
      },
      {
        id: 'm11_l1_e2',
        topicTag: 'pt_luong_giac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Phương trình cos x = 2 có bao nhiêu nghiệm trên đoạn [0; 2π]?',
        options: [
          { id: 'a', label: 'A', text: 'Vô nghiệm (0 nghiệm)' },
          { id: 'b', label: 'B', text: '1 nghiệm' },
          { id: 'c', label: 'C', text: '2 nghiệm' },
          { id: 'd', label: 'D', text: 'Vô số nghiệm' },
        ],
        hint: 'Tập giá trị của cos x là [-1; 1].',
        correctOptionId: 'a',
        explanation: 'Vì 2 > 1 nên phương trình cos x = 2 vô nghiệm.',
      },
      {
        id: 'm11_l1_e3',
        topicTag: 'gtln_luong_giac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị lớn nhất của hàm số y = 4sin(2x) + 1 là:',
        options: [
          { id: 'a', label: 'A', text: '4' },
          { id: 'b', label: 'B', text: '5' },
          { id: 'c', label: 'C', text: '3' },
          { id: 'd', label: 'D', text: '9' },
        ],
        hint: 'Giá trị lớn nhất của sin(2x) là 1.',
        correctOptionId: 'b',
        explanation: 'max y = 4(1) + 1 = 5.',
      },
      {
        id: 'm11_l1_e4',
        topicTag: 'pt_tan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Nghiệm của phương trình tan x = 1 là (k ∈ ℤ):',
        formula: '\\tan x = 1',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'x = \\frac{\\pi}{4} + k\\pi' },
          { id: 'b', label: 'B', text: '', formula: 'x = \\frac{\\pi}{4} + k2\\pi' },
          { id: 'c', label: 'C', text: '', formula: 'x = \\frac{\\pi}{2} + k\\pi' },
          { id: 'd', label: 'D', text: '', formula: 'x = \\pm\\frac{\\pi}{4} + k2\\pi' },
        ],
        hint: 'Chu kỳ của hàm tan x là π.',
        correctOptionId: 'a',
        explanation: 'tan x = tan(π/4) ⇔ x = π/4 + kπ.',
      },
    ],
  },
  {
    id: 'math11_l2',
    grade: 11,
    chapterTitle: 'Chương II: Dãy số, Cấp số cộng và Cấp số nhân',
    lessonNumber: 2,
    title: 'Cấp số cộng và Cấp số nhân',
    estimatedMins: 20,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Nhận diện cấp số cộng và cấp số nhân qua công sai d và công bội q.',
      'Tính nhanh số hạng tổng quát và tổng n số hạng đầu tiên.',
      'Giải bài toán lãi kép và tăng trưởng thực tế bằng cấp số nhân.',
    ],
    markdownContent: `## I. Cấp số cộng (CSC)
Dãy số $(u_n)$ là CSC với công sai $d$ nếu $u_{n+1} = u_n + d$ với mọi $n \\ge 1$:
- **Số hạng tổng quát:** $u_n = u_1 + (n - 1)d$.
- **Tổng $n$ số hạng đầu:**
$$S_n = \\frac{n(u_1 + u_n)}{2} = \\frac{n[2u_1 + (n - 1)d]}{2}$$

## II. Cấp số nhân (CSN)
Dãy số $(u_n)$ là CSN với công bội $q$ nếu $u_{n+1} = u_n \\cdot q$:
- **Số hạng tổng quát:** $u_n = u_1 \\cdot q^{n-1}$.
- **Tổng $n$ số hạng đầu ($q \\neq 1$):**
$$S_n = u_1 \\cdot \\frac{1 - q^n}{1 - q}$$

> **Tính chất 3 số hạng liên tiếp:** Với CSC: $u_{k-1} + u_{k+1} = 2u_k$; với CSN: $u_{k-1} \\cdot u_{k+1} = u_k^2$.`,
    examples: [
      {
        id: 'ex_m11_2_1',
        title: 'Ví dụ 1: Tính số hạng và tổng cấp số cộng',
        problemMd: 'Cho CSC có $u_1 = 2$ và công sai $d = 5$. Tính $u_{10}$ và $S_{10}$.',
        solutionMd: `1. $u_{10} = u_1 + 9d = 2 + 9 \\cdot 5 = 47$.
2. $S_{10} = \\frac{10(u_1 + u_{10})}{2} = 5(2 + 47) = 245$.`,
      },
      {
        id: 'ex_m11_2_2',
        title: 'Ví dụ 2: Tìm công bội của cấp số nhân',
        problemMd: 'Cho CSN có $u_1 = 3$ và $u_4 = 24$. Tìm công bội $q$ và tính $u_5$.',
        solutionMd: `Ta có $u_4 = u_1 q^3 \\implies 24 = 3 q^3 \\implies q^3 = 8 \\implies q = 2$.
Suy ra $u_5 = u_4 \\cdot q = 24 \\cdot 2 = 48$.`,
      },
      {
        id: 'ex_m11_2_3',
        title: 'Ví dụ 3: Tìm x để 3 số lập thành cấp số cộng',
        problemMd: 'Tìm $x$ sao cho ba số $2x - 1; \\; x + 3; \\; 5x + 1$ theo thứ tự lập thành một cấp số cộng.',
        solutionMd: `Áp dụng $u_1 + u_3 = 2u_2$:
$$(2x - 1) + (5x + 1) = 2(x + 3) \\iff 7x = 2x + 6 \\iff x = \\frac{6}{5}$$`,
      },
    ],
    exercises: [
      {
        id: 'm11_l2_e1',
        topicTag: 'cap_so_cong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho CSC có u₁ = 4 và d = 3. Số hạng u₆ bằng:',
        options: [
          { id: 'a', label: 'A', text: '19' },
          { id: 'b', label: 'B', text: '22' },
          { id: 'c', label: 'C', text: '16' },
          { id: 'd', label: 'D', text: '25' },
        ],
        hint: 'u₆ = u₁ + 5d.',
        correctOptionId: 'a',
        explanation: 'u₆ = 4 + 5×3 = 19.',
      },
      {
        id: 'm11_l2_e2',
        topicTag: 'cap_so_nhan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho CSN có u₁ = 2 và công bội q = 3. Tổng 4 số hạng đầu S₄ bằng:',
        formula: 'S_4 = u_1 \\frac{1 - q^4}{1 - q}',
        options: [
          { id: 'a', label: 'A', text: '80' },
          { id: 'b', label: 'B', text: '54' },
          { id: 'c', label: 'C', text: '60' },
          { id: 'd', label: 'D', text: '26' },
        ],
        hint: '4 số hạng là 2, 6, 18, 54 → cộng lại hoặc dùng công thức.',
        correctOptionId: 'a',
        explanation: 'S₄ = 2 + 6 + 18 + 54 = 80.',
      },
      {
        id: 'm11_l2_e3',
        topicTag: 'tong_csc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tổng 10 số nguyên dương lẻ đầu tiên (1 + 3 + 5 + ... + 19) bằng:',
        options: [
          { id: 'a', label: 'A', text: '90' },
          { id: 'b', label: 'B', text: '100' },
          { id: 'c', label: 'C', text: '110' },
          { id: 'd', label: 'D', text: '95' },
        ],
        hint: 'S₁₀ = 10 × (1 + 19) / 2.',
        correctOptionId: 'b',
        explanation: 'S₁₀ = 10 × 20 / 2 = 100.',
      },
      {
        id: 'm11_l2_e4',
        topicTag: 'tinh_chat_csn',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Ba số dương 2; x; 18 lập thành một cấp số nhân thì x bằng:',
        options: [
          { id: 'a', label: 'A', text: '10' },
          { id: 'b', label: 'B', text: '6' },
          { id: 'c', label: 'C', text: '9' },
          { id: 'd', label: 'D', text: '8' },
        ],
        hint: 'x² = 2 × 18 = 36 và x > 0.',
        correctOptionId: 'b',
        explanation: 'x = √(2 × 18) = 6.',
      },
    ],
  },
  {
    id: 'math11_l3',
    grade: 11,
    chapterTitle: 'Chương III & VI: Giới hạn và Hàm số Mũ – Logarit',
    lessonNumber: 3,
    title: 'Giới hạn Dãy số và Biến đổi Logarit – Mũ',
    estimatedMins: 22,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Tính nhanh giới hạn dãy số phân thức hữu tỉ và dãy chứa lũy thừa.',
      'Áp dụng thành thạo các quy tắc tính logarit (tích, thương, lũy thừa, đổi cơ số).',
      'Giải được phương trình mũ và phương trình logarit cơ bản.',
    ],
    markdownContent: `## I. Giới hạn Dãy số quan trọng
- $\\lim \\frac{1}{n^k} = 0$ ($k > 0$) và $\\lim q^n = 0$ nếu $|q| < 1$.
- Với phân thức đa thức cùng bậc $k$:
$$\\lim_{n \\to +\\infty} \\frac{a_k n^k + \\dots + a_0}{b_k n^k + \\dots + b_0} = \\frac{a_k}{b_k}$$

## II. Quy tắc Biến đổi Logarit ($a > 0, a \\neq 1; \\; x, y > 0$)
$$\\log_a(xy) = \\log_a x + \\log_a y, \\qquad \\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y$$

$$\\log_a(x^\\alpha) = \\alpha\\log_a x, \\qquad \\log_{a^\\beta}(x) = \\frac{1}{\\beta}\\log_a x$$

> **Lưu ý điều kiện xác định:** Biểu thức $\\log_a f(x)$ chỉ có nghĩa khi $f(x) > 0$. Khi giải phương trình logarit luôn đặt điều kiện trước khi biến đổi!`,
    examples: [
      {
        id: 'ex_m11_3_1',
        title: 'Ví dụ 1: Tính giới hạn phân thức bậc hai',
        problemMd: 'Tính $L = \\lim_{n \\to +\\infty} \\frac{6n^2 - 3n + 1}{2n^2 + 5n}$.',
        solutionMd: `Chia cả tử và mẫu cho $n^2$:
$$L = \\lim \\frac{6 - \\frac{3}{n} + \\frac{1}{n^2}}{2 + \\frac{5}{n}} = \\frac{6}{2} = 3$$`,
      },
      {
        id: 'ex_m11_3_2',
        title: 'Ví dụ 2: Rút gọn biểu thức logarit',
        problemMd: 'Tính $P = \\log_2 48 - \\log_2 3 + \\log_3 27$.',
        solutionMd: `$$P = \\log_2\\left(\\frac{48}{3}\\right) + \\log_3(3^3) = \\log_2(16) + 3 = 4 + 3 = 7$$`,
      },
      {
        id: 'ex_m11_3_3',
        title: 'Ví dụ 3: Giải phương trình logarit cơ bản',
        problemMd: 'Giải phương trình $\\log_3(2x - 1) = 2$.',
        solutionMd: `Điều kiện: $2x - 1 > 0 \\iff x > \\frac{1}{2}$.
Phương trình tương đương: $2x - 1 = 3^2 = 9 \\iff 2x = 10 \\iff x = 5$ (thỏa mãn).`,
      },
    ],
    exercises: [
      {
        id: 'm11_l3_e1',
        topicTag: 'gioi_han_day_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tính giới hạn sau:',
        formula: '\\lim_{n \\to +\\infty} \\frac{9n - 2}{3n + 4}',
        options: [
          { id: 'a', label: 'A', text: '3' },
          { id: 'b', label: 'B', text: '-1/2' },
          { id: 'c', label: 'C', text: '9' },
          { id: 'd', label: 'D', text: '0' },
        ],
        hint: 'Tỉ số hệ số bậc cao nhất 9/3.',
        correctOptionId: 'a',
        explanation: 'Chia tử và mẫu cho n được 9/3 = 3.',
      },
      {
        id: 'm11_l3_e2',
        topicTag: 'logarit',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị của biểu thức log₂(24) - log₂(3) bằng:',
        formula: '\\log_2 24 - \\log_2 3',
        options: [
          { id: 'a', label: 'A', text: '3' },
          { id: 'b', label: 'B', text: '8' },
          { id: 'c', label: 'C', text: '21' },
          { id: 'd', label: 'D', text: '4' },
        ],
        hint: 'Gộp hiệu logarit thành log₂(24/3) = log₂(8).',
        correctOptionId: 'a',
        explanation: 'log₂(24/3) = log₂(8) = log₂(2³) = 3.',
      },
      {
        id: 'm11_l3_e3',
        topicTag: 'pt_mu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Nghiệm của phương trình 2^(3x - 1) = 16 là:',
        formula: '2^{3x - 1} = 16',
        options: [
          { id: 'a', label: 'A', text: 'x = 5/3' },
          { id: 'b', label: 'B', text: 'x = 1' },
          { id: 'c', label: 'C', text: 'x = 2' },
          { id: 'd', label: 'D', text: 'x = 3' },
        ],
        hint: 'Viết 16 = 2⁴ rồi cho hai số mũ bằng nhau.',
        correctOptionId: 'a',
        explanation: '3x - 1 = 4 ⇔ x = 5/3.',
      },
      {
        id: 'm11_l3_e4',
        topicTag: 'pt_logarit',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Nghiệm của phương trình log₂(x + 3) = 3 là:',
        options: [
          { id: 'a', label: 'A', text: 'x = 5' },
          { id: 'b', label: 'B', text: 'x = 6' },
          { id: 'c', label: 'C', text: 'x = 3' },
          { id: 'd', label: 'D', text: 'x = 11' },
        ],
        hint: 'x + 3 = 2³ = 8.',
        correctOptionId: 'a',
        explanation: 'x + 3 = 8 ⇔ x = 5 (thỏa x > -3).',
      },
    ],
  },
  {
    id: 'math11_l4',
    grade: 11,
    chapterTitle: 'Chương IX: Đạo hàm',
    lessonNumber: 4,
    title: 'Quy tắc tính Đạo hàm và Phương trình Tiếp tuyến',
    estimatedMins: 22,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Nắm chắc bảng đạo hàm các hàm sơ cấp cơ bản và đạo hàm hàm hợp.',
      'Áp dụng quy tắc đạo hàm của tổng, tích, thương.',
      'Viết được phương trình tiếp tuyến của đồ thị hàm số tại một điểm.',
    ],
    markdownContent: `## I. Bảng Đạo hàm Cơ bản
- $(C)' = 0$, $(x^n)' = n x^{n-1}$, $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$.
- $(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$, $(e^x)' = e^x$, $(\\ln x)' = \\frac{1}{x}$.
- **Quy tắc hàm hợp:** $[f(u(x))]' = f'(u) \\cdot u'(x)$.

## II. Quy tắc Đạo hàm Tích và Thương
$$(u \\cdot v)' = u'v + uv', \\qquad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$$

## III. Phương trình Tiếp tuyến tại điểm $M(x_0; y_0)$
$$y = f'(x_0)(x - x_0) + y_0$$
Trong đó hệ số góc của tiếp tuyến là $k = f'(x_0)$.`,
    examples: [
      {
        id: 'ex_m11_4_1',
        title: 'Ví dụ 1: Đạo hàm hàm đa thức',
        problemMd: 'Tính $f\'(1)$ biết $f(x) = x^4 - 3x^2 + 5x - 7$.',
        solutionMd: `Ta có $f'(x) = 4x^3 - 6x + 5$.
Thay $x = 1$: $f'(1) = 4(1) - 6(1) + 5 = 3$.`,
      },
      {
        id: 'ex_m11_4_2',
        title: 'Ví dụ 2: Viết phương trình tiếp tuyến tại điểm',
        problemMd: 'Viết phương trình tiếp tuyến của đồ thị $y = x^3 - 2x$ tại điểm có hoành độ $x_0 = 2$.',
        solutionMd: `1. $y_0 = 2^3 - 2(2) = 4$.
2. $y' = 3x^2 - 2 \\implies k = y'(2) = 3(4) - 2 = 10$.
3. Phương trình tiếp tuyến: $y = 10(x - 2) + 4 \\iff y = 10x - 16$.`,
      },
      {
        id: 'ex_m11_4_3',
        title: 'Ví dụ 3: Đạo hàm hàm phân thức bậc nhất',
        problemMd: 'Tính đạo hàm của $y = \\frac{2x + 1}{x - 3}$.',
        solutionMd: `Áp dụng công thức nhanh $\\left(\\frac{ax + b}{cx + d}\\right)' = \\frac{ad - bc}{(cx + d)^2}$:
$$y' = \\frac{2(-3) - 1 \\cdot 1}{(x - 3)^2} = \\frac{-7}{(x - 3)^2}$$`,
      },
    ],
    exercises: [
      {
        id: 'm11_l4_e1',
        topicTag: 'dao_ham_11',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Đạo hàm của hàm số y = x³ - 4x² + 2x - 1 tại x = 1 bằng:',
        options: [
          { id: 'a', label: 'A', text: '-3' },
          { id: 'b', label: 'B', text: '3' },
          { id: 'c', label: 'C', text: '-1' },
          { id: 'd', label: 'D', text: '5' },
        ],
        hint: 'y\' = 3x² - 8x + 2, thay x = 1.',
        correctOptionId: 'a',
        explanation: 'y\'(1) = 3 - 8 + 2 = -3.',
      },
      {
        id: 'm11_l4_e2',
        topicTag: 'tiep_tuyen',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hệ số góc k của tiếp tuyến đồ thị y = x² + 3x tại x₀ = 2 là:',
        options: [
          { id: 'a', label: 'A', text: 'k = 7' },
          { id: 'b', label: 'B', text: 'k = 10' },
          { id: 'c', label: 'C', text: 'k = 5' },
          { id: 'd', label: 'D', text: 'k = 4' },
        ],
        hint: 'k = y\'(2) với y\' = 2x + 3.',
        correctOptionId: 'a',
        explanation: 'y\'(2) = 2(2) + 3 = 7.',
      },
      {
        id: 'm11_l4_e3',
        topicTag: 'dao_ham_phan_thuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Đạo hàm của y = (3x - 1) / (x + 1) là:',
        formula: 'y = \\frac{3x - 1}{x + 1}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{4}{(x+1)^2}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{2}{(x+1)^2}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{-4}{(x+1)^2}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{3}{(x+1)^2}' },
        ],
        hint: 'Tính ad - bc = 3×1 - (-1)×1 = 4.',
        correctOptionId: 'a',
        explanation: 'y\' = (3·1 - (-1)·1) / (x + 1)² = 4 / (x + 1)².',
      },
      {
        id: 'm11_l4_e4',
        topicTag: 'dao_ham_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Đạo hàm của hàm số y = sin(3x) là:',
        options: [
          { id: 'a', label: 'A', text: 'cos(3x)' },
          { id: 'b', label: 'B', text: '3cos(3x)' },
          { id: 'c', label: 'C', text: '-3cos(3x)' },
          { id: 'd', label: 'D', text: '3sin(3x)' },
        ],
        hint: 'Đừng quên nhân thêm u\' = (3x)\' = 3.',
        correctOptionId: 'b',
        explanation: '(sin 3x)\' = cos(3x) · (3x)\' = 3cos(3x).',
      },
    ],
  },
  {
    id: 'math11_l5',
    grade: 11,
    chapterTitle: 'Chương IV & VII: Quan hệ Song song và Vuông góc trong Không gian',
    lessonNumber: 5,
    title: 'Quan hệ Song song, Vuông góc và Khoảng cách Không gian',
    estimatedMins: 24,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Phân biệt vị trí tương đối của đường thẳng và mặt phẳng trong không gian.',
      'Vận dụng dấu hiệu nhận biết đường thẳng vuông góc với mặt phẳng và định lý ba đường vuông góc.',
      'Tính được khoảng cách từ điểm đến mặt phẳng trong hình chóp cơ bản.',
    ],
    markdownContent: `## I. Vị trí tương đối và Quan hệ Song song
- Hai đường thẳng phân biệt trong không gian có 3 vị trí: **song song**, **cắt nhau** (đồng phẳng), hoặc **chéo nhau** (không đồng phẳng).
- Đường thẳng $d \\not\\subset (P)$ song song với $(P)$ nếu $d$ song song với một đường thẳng $a \\subset (P)$.

## II. Đường thẳng vuông góc với Mặt phẳng
Đường thẳng $d \\perp (P)$ khi và chỉ khi $d$ vuông góc với **hai đường thẳng cắt nhau** nằm trong $(P)$:
$$\\begin{cases} d \\perp a, \\; d \\perp b \\\\ a, b \\subset (P) \\text{ và } a \\cap b = \\{O\\} \\end{cases} \\implies d \\perp (P)$$
- **Hệ quả quan trọng:** Nếu $d \\perp (P)$ thì $d$ vuông góc với **mọi đường thẳng** nằm trong $(P)$.`,
    examples: [
      {
        id: 'ex_m11_5_1',
        title: 'Ví dụ 1: Chứng minh đường thẳng vuông góc với mặt phẳng',
        problemMd: 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$ và tam giác $ABC$ vuông tại $B$. Chứng minh $BC \\perp (SAB)$.',
        solutionMd: `Ta có:
- $BC \\perp AB$ (vì tam giác $ABC$ vuông tại $B$).
- $BC \\perp SA$ (vì $SA \\perp (ABC)$ và $BC \\subset (ABC)$).
- $AB$ và $SA$ cắt nhau tại $A$ trong $(SAB)$.
Suy ra $BC \\perp (SAB)$.`,
      },
      {
        id: 'ex_m11_5_2',
        title: 'Ví dụ 2: Tính góc giữa cạnh bên và mặt đáy',
        problemMd: 'Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $SA = a$ và $AB = a$. Tính góc giữa $SB$ và mặt phẳng $(ABC)$.',
        solutionMd: `Hình chiếu vuông góc của $SB$ lên $(ABC)$ là $AB$.
Góc giữa $SB$ và $(ABC)$ là $\\widehat{SBA}$.
Xét tam giác vuông $SAB$ có $\\tan(\\widehat{SBA}) = \\frac{SA}{AB} = \\frac{a}{a} = 1 \\implies \\widehat{SBA} = 45^\\circ$.`,
      },
      {
        id: 'ex_m11_5_3',
        title: 'Ví dụ 3: Khoảng cách từ đỉnh đến mặt đáy',
        problemMd: 'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a = 5$. Tính khoảng cách từ $A\'$ đến mặt phẳng $(ABCD)$.',
        solutionMd: `Vì $AA' \\perp (ABCD)$ nên khoảng cách từ $A'$ đến $(ABCD)$ chính bằng độ dài $AA' = 5$.`,
      },
    ],
    exercises: [
      {
        id: 'm11_l5_e1',
        topicTag: 'khong_gian_11',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Điều kiện đủ để đường thẳng d vuông góc với mặt phẳng (P) là d vuông góc với:',
        options: [
          { id: 'a', label: 'A', text: 'Hai đường thẳng cắt nhau nằm trong (P)' },
          { id: 'b', label: 'B', text: 'Hai đường thẳng song song nằm trong (P)' },
          { id: 'c', label: 'C', text: 'Một đường thẳng bất kỳ nằm trong (P)' },
          { id: 'd', label: 'D', text: 'Hai đường thẳng chéo nhau ngoài (P)' },
        ],
        hint: 'Hai đường thẳng trong (P) bắt buộc phải cắt nhau.',
        correctOptionId: 'a',
        explanation: 'd ⊥ (P) khi d vuông góc với hai đường thẳng cắt nhau nằm trong (P).',
      },
      {
        id: 'm11_l5_e2',
        topicTag: 'khong_gian_11',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình chóp S.ABCD có SA ⊥ (ABCD), đáy ABCD là hình vuông. Khẳng định nào đúng?',
        options: [
          { id: 'a', label: 'A', text: 'BC ⊥ (SAB)' },
          { id: 'b', label: 'B', text: 'AC ⊥ (SAB)' },
          { id: 'c', label: 'C', text: 'BD ⊥ (SAB)' },
          { id: 'd', label: 'D', text: 'SC ⊥ (ABCD)' },
        ],
        hint: 'BC vuông góc với cả AB và SA.',
        correctOptionId: 'a',
        explanation: 'BC ⊥ AB và BC ⊥ SA ⇒ BC ⊥ (SAB).',
      },
      {
        id: 'm11_l5_e3',
        topicTag: 'goc_khong_gian',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hình lập phương cạnh a. Góc giữa hai đường thẳng AB và A\'D\' bằng:',
        options: [
          { id: 'a', label: 'A', text: '90°' },
          { id: 'b', label: 'B', text: '45°' },
          { id: 'c', label: 'C', text: '60°' },
          { id: 'd', label: 'D', text: '0°' },
        ],
        hint: 'A\'D\' song song với AD, mà AB ⊥ AD.',
        correctOptionId: 'a',
        explanation: 'Vì A\'D\' // AD nên góc(AB, A\'D\') = góc(AB, AD) = 90°.',
      },
      {
        id: 'm11_l5_e4',
        topicTag: 'khoang_cach_11',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hình chóp S.ABC có SA ⊥ (ABC) và SA = 6. Khoảng cách từ S đến mặt phẳng (ABC) bằng:',
        options: [
          { id: 'a', label: 'A', text: '6' },
          { id: 'b', label: 'B', text: '3' },
          { id: 'c', label: 'C', text: '12' },
          { id: 'd', label: 'D', text: '2' },
        ],
        hint: 'SA là đường cao hạ từ S xuống (ABC).',
        correctOptionId: 'a',
        explanation: 'Vì SA ⊥ (ABC) nên d(S, (ABC)) = SA = 6.',
      },
    ],
  },
  {
    id: 'math11_l6',
    grade: 11,
    chapterTitle: 'Chương VIII: Các quy tắc tính Xác suất',
    lessonNumber: 6,
    title: 'Biến cố Xung khắc, Độc lập và Quy tắc Cộng – Nhân Xác suất',
    estimatedMins: 18,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Phân biệt chính xác hai biến cố xung khắc và hai biến cố độc lập.',
      'Vận dụng thành thạo công thức cộng tổng quát và quy tắc nhân xác suất.',
    ],
    markdownContent: `## I. Quy tắc Cộng Xác suất
- **Công thức tổng quát** cho hai biến cố $A, B$ bất kỳ:
$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$
- Nếu $A$ và $B$ **xung khắc** ($A \\cap B = \\emptyset$) thì $P(A \\cup B) = P(A) + P(B)$.

## II. Biến cố Độc lập và Quy tắc Nhân
Hai biến cố $A$ và $B$ gọi là **độc lập** nếu việc xảy ra hay không xảy ra của biến cố này không làm ảnh hưởng đến xác suất xảy ra của biến cố kia. Khi đó:
$$P(A \\cap B) = P(A) \\cdot P(B)$$`,
    examples: [
      {
        id: 'ex_m11_6_1',
        title: 'Ví dụ 1: Quy tắc nhân hai biến cố độc lập',
        problemMd: 'Hai xạ thủ độc lập cùng bắn vào bia với xác suất trúng lần lượt là $0{,}7$ và $0{,}8$. Tính xác suất cả hai đều bắn trúng.',
        solutionMd: `Vì hai biến cố độc lập nên $P(A \\cap B) = 0{,}7 \\times 0{,}8 = 0{,}56$.`,
      },
      {
        id: 'ex_m11_6_2',
        title: 'Ví dụ 2: Tính xác suất ít nhất một người bắn trúng',
        problemMd: 'Với dữ kiện ở Ví dụ 1, tính xác suất có ít nhất một người bắn trúng bia.',
        solutionMd: `$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0{,}7 + 0{,}8 - 0{,}56 = 0{,}94$$`,
      },
      {
        id: 'ex_m11_6_3',
        title: 'Ví dụ 3: Quy tắc cộng cho biến cố xung khắc',
        problemMd: 'Cho hai biến cố xung khắc $A, B$ với $P(A) = 0{,}35$ và $P(B) = 0{,}4$. Tính $P(A \\cup B)$.',
        solutionMd: `Vì $A, B$ xung khắc nên $P(A \\cup B) = 0{,}35 + 0{,}4 = 0{,}75$.`,
      },
    ],
    exercises: [
      {
        id: 'm11_l6_e1',
        topicTag: 'xac_suat_11',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hai biến cố độc lập A và B với P(A) = 0,5 và P(B) = 0,4. Tính P(A ∩ B):',
        options: [
          { id: 'a', label: 'A', text: '0,2' },
          { id: 'b', label: 'B', text: '0,9' },
          { id: 'c', label: 'C', text: '0,1' },
          { id: 'd', label: 'D', text: '0,7' },
        ],
        hint: 'Nhân P(A) × P(B).',
        correctOptionId: 'a',
        explanation: 'P(A ∩ B) = 0,5 × 0,4 = 0,2.',
      },
      {
        id: 'm11_l6_e2',
        topicTag: 'xac_suat_11',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho P(A) = 0,6, P(B) = 0,5 và P(A ∩ B) = 0,2. Tính P(A ∪ B):',
        options: [
          { id: 'a', label: 'A', text: '0,9' },
          { id: 'b', label: 'B', text: '1,1' },
          { id: 'c', label: 'C', text: '0,3' },
          { id: 'd', label: 'D', text: '0,8' },
        ],
        hint: 'P(A ∪ B) = P(A) + P(B) - P(A ∩ B).',
        correctOptionId: 'a',
        explanation: '0,6 + 0,5 - 0,2 = 0,9.',
      },
      {
        id: 'm11_l6_e3',
        topicTag: 'xac_suat_11',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hai biến cố A và B xung khắc, P(A) = 0,3 và P(B) = 0,45. Giá trị P(A ∪ B) là:',
        options: [
          { id: 'a', label: 'A', text: '0,75' },
          { id: 'b', label: 'B', text: '0,135' },
          { id: 'c', label: 'C', text: '0,15' },
          { id: 'd', label: 'D', text: '0,615' },
        ],
        hint: 'Với biến cố xung khắc, P(A ∩ B) = 0.',
        correctOptionId: 'a',
        explanation: 'P(A ∪ B) = 0,3 + 0,45 = 0,75.',
      },
      {
        id: 'm11_l6_e4',
        topicTag: 'xac_suat_11',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tung đồng thời hai đồng xu cân đối. Xác suất để cả hai đồng xu đều ra mặt ngửa là:',
        options: [
          { id: 'a', label: 'A', text: '1/4' },
          { id: 'b', label: 'B', text: '1/2' },
          { id: 'c', label: 'C', text: '3/4' },
          { id: 'd', label: 'D', text: '1/3' },
        ],
        hint: 'Hai lần tung độc lập: (1/2) × (1/2).',
        correctOptionId: 'a',
        explanation: 'P = 0,5 × 0,5 = 1/4.',
      },
    ],
  },

  // ==================== TOÁN LỚP 12 ====================
  {
    id: 'math12_l1',
    grade: 12,
    chapterTitle: 'Chương I: Ứng dụng Đạo hàm khảo sát Hàm số',
    lessonNumber: 1,
    title: 'Tính đơn điệu, Cực trị và Đường tiệm cận của Đồ thị',
    estimatedMins: 24,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Xét được chiều biến thiên và xác định cực đại, cực tiểu từ bảng xét dấu đạo hàm.',
      'Tìm nhanh tiệm cận đứng, tiệm cận ngang và tiệm cận xiên của đồ thị hàm số.',
      'Tránh nhầm lẫn giữa điểm cực trị của hàm số ($x_0$) và giá trị cực trị ($y_0$).',
    ],
    markdownContent: `## I. Tính đơn điệu và Cực trị của Hàm số
- Nếu $f'(x) > 0$ trên khoảng $K$ thì $f(x)$ **đồng biến** trên $K$; nếu $f'(x) < 0$ thì **nghịch biến**.
- **Định lý cực trị:** Nếu $f'(x)$ đổi dấu từ **dương sang âm** khi qua $x_0$ thì $x_0$ là **điểm cực đại**; đổi dấu từ **âm sang dương** thì $x_0$ là **điểm cực tiểu**.

## II. Các đường Tiệm cận của Đồ thị
- **Tiệm cận ngang (TCN):** Đường thẳng $y = y_0$ nếu $\\lim_{x \\to +\\infty} f(x) = y_0$ hoặc $\\lim_{x \\to -\\infty} f(x) = y_0$.
- **Tiệm cận đứng (TCĐ):** Đường thẳng $x = x_0$ nếu một trong các giới hạn một bên khi $x \\to x_0^\\pm$ bằng $\\pm\\infty$.
- Với hàm phân thức $y = \\frac{ax + b}{cx + d}$ ($c \\neq 0, ad - bc \\neq 0$):
$$\\text{TCN: } y = \\frac{a}{c}, \\qquad \\text{TCĐ: } x = -\\frac{d}{c}$$`,
    examples: [
      {
        id: 'ex_m12_1_1',
        title: 'Ví dụ 1: Tìm khoảng đồng biến và cực trị hàm bậc ba',
        problemMd: 'Tìm các điểm cực trị của hàm số $y = x^3 - 3x^2 - 9x + 2$.',
        solutionMd: `1. $y' = 3x^2 - 6x - 9 = 0 \\iff x = -1$ hoặc $x = 3$.
2. Xét dấu $y'$: dương trên $(-\\infty; -1)$ và $(3; +\\infty)$, âm trên $(-1; 3)$.
3. Kết luận: Hàm số đạt **cực đại** tại $x = -1$ ($y_{CĐ} = 7$) và đạt **cực tiểu** tại $x = 3$ ($y_{CT} = -25$).`,
      },
      {
        id: 'ex_m12_1_2',
        title: 'Ví dụ 2: Xác định tiệm cận đứng và tiệm cận ngang',
        problemMd: 'Tìm đường tiệm cận đứng và tiệm cận ngang của $y = \\frac{4x - 5}{2x + 6}$.',
        solutionMd: `- TCN: $y = \\frac{4}{2} = 2$.
- TCĐ: nghiệm mẫu $2x + 6 = 0 \\iff x = -3$ (không là nghiệm tử số).`,
      },
      {
        id: 'ex_m12_1_3',
        title: 'Ví dụ 3: Tìm tiệm cận xiên của hàm hữu tỉ',
        problemMd: 'Tìm tiệm cận xiên của đồ thị $y = \\frac{x^2 + 2x + 3}{x + 1}$.',
        solutionMd: `Chia đa thức tử cho mẫu:
$$y = x + 1 + \\frac{2}{x + 1}$$
Vì $\\lim_{x \\to \\pm\\infty} \\frac{2}{x + 1} = 0$, tiệm cận xiên là đường thẳng $y = x + 1$.`,
      },
    ],
    exercises: [
      {
        id: 'm12_l1_e1',
        topicTag: 'cuc_tri_ham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hàm số y = x³ - 3x + 5 đạt cực đại tại điểm nào?',
        formula: 'y = x^3 - 3x + 5',
        options: [
          { id: 'a', label: 'A', text: 'x = -1' },
          { id: 'b', label: 'B', text: 'x = 1' },
          { id: 'c', label: 'C', text: 'x = 7' },
          { id: 'd', label: 'D', text: 'x = 3' },
        ],
        hint: 'y\' = 3x² - 3 đổi dấu từ dương sang âm tại x = -1.',
        correctOptionId: 'a',
        explanation: 'Điểm cực đại là hoành độ x = -1 (giá trị cực đại mới là y = 7).',
      },
      {
        id: 'm12_l1_e2',
        topicTag: 'tiem_can',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tiệm cận đứng của đồ thị hàm số y = (2x + 1) / (x - 4) là:',
        options: [
          { id: 'a', label: 'A', text: 'x = 4' },
          { id: 'b', label: 'B', text: 'y = 2' },
          { id: 'c', label: 'C', text: 'x = -1/2' },
          { id: 'd', label: 'D', text: 'y = 4' },
        ],
        hint: 'Nghiệm của mẫu thức x - 4 = 0.',
        correctOptionId: 'a',
        explanation: 'Mẫu bằng 0 tại x = 4 (tử = 9 ≠ 0) nên TCĐ là x = 4.',
      },
      {
        id: 'm12_l1_e3',
        topicTag: 'dong_bien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hàm số y = -x³ + 3x² nghịch biến trên khoảng nào dưới đây?',
        options: [
          { id: 'a', label: 'A', text: '(0; 2)' },
          { id: 'b', label: 'B', text: '(2; +∞)' },
          { id: 'c', label: 'C', text: '(-1; 1)' },
          { id: 'd', label: 'D', text: '(-∞; 2)' },
        ],
        hint: 'y\' = -3x² + 6x < 0 khi x < 0 hoặc x > 2.',
        correctOptionId: 'b',
        explanation: 'Với x ∈ (2; +∞), y\' < 0 nên hàm số nghịch biến.',
      },
      {
        id: 'm12_l1_e4',
        topicTag: 'tiem_can_xien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tiệm cận xiên của đồ thị y = 2x - 3 + 5/(x - 1) là đường thẳng:',
        options: [
          { id: 'a', label: 'A', text: 'y = 2x - 3' },
          { id: 'b', label: 'B', text: 'y = 2x + 5' },
          { id: 'c', label: 'C', text: 'x = 1' },
          { id: 'd', label: 'D', text: 'y = x - 1' },
        ],
        hint: 'Khi x → ±∞ thì 5/(x - 1) → 0.',
        correctOptionId: 'a',
        explanation: 'Phần tuyến tính là y = 2x - 3.',
      },
    ],
  },
  {
    id: 'math12_l2',
    grade: 12,
    chapterTitle: 'Chương I: Giá trị lớn nhất, Giá trị nhỏ nhất trên đoạn',
    lessonNumber: 2,
    title: 'Giá trị lớn nhất – Nhỏ nhất và Bài toán Tối ưu thực tế',
    estimatedMins: 20,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Thực hiện đúng quy trình 3 bước tìm GTLN, GTNN của hàm số liên tục trên đoạn [a; b].',
      'Vận dụng đạo hàm giải quyết bài toán tối ưu chi phí, diện tích, thể tích thực tế.',
    ],
    markdownContent: `## I. Quy trình 3 bước tìm GTLN, GTNN trên đoạn $[a; b]$
Cho hàm số $f(x)$ liên tục trên đoạn $[a; b]$:
1. Tìm các điểm $x_1, x_2, \\dots \\in (a; b)$ tại đó $f'(x) = 0$ hoặc $f'(x)$ không xác định.
2. Tính giá trị hàm số tại các điểm đó và tại hai đầu mút: $f(a), f(b), f(x_1), f(x_2), \\dots$
3. So sánh các giá trị vừa tính: số lớn nhất là $M = \\max_{[a; b]} f(x)$, số nhỏ nhất là $m = \\min_{[a; b]} f(x)$.

> **Lưu ý:** Luôn loại bỏ các nghiệm $x_i$ của $f'(x) = 0$ **nằm ngoài** khoảng $(a; b)$ trước khi so sánh!`,
    examples: [
      {
        id: 'ex_m12_2_1',
        title: 'Ví dụ 1: Tìm GTLN, GTNN của hàm bậc ba trên đoạn',
        problemMd: 'Tìm GTLN và GTNN của $f(x) = x^3 - 3x^2 + 2$ trên đoạn $[-1; 3]$.',
        solutionMd: `1. $f'(x) = 3x^2 - 6x = 0 \\iff x = 0 \\in (-1; 3)$ hoặc $x = 2 \\in (-1; 3)$.
2. Tính các giá trị: $f(-1) = -2$, $f(0) = 2$, $f(2) = -2$, $f(3) = 2$.
3. Kết luận: $\\max = 2$ và $\\min = -2$.`,
      },
      {
        id: 'ex_m12_2_2',
        title: 'Ví dụ 2: Tìm GTLN của hàm phân thức bậc nhất trên đoạn',
        problemMd: 'Tìm GTNN của $y = \\frac{x + 2}{x - 1}$ trên đoạn $[2; 5]$.',
        solutionMd: `Ta có $y' = \\frac{-3}{(x - 1)^2} < 0$ với mọi $x \\in [2; 5]$ nên hàm số **nghịch biến** trên $[2; 5]$.
Do đó $\\min_{[2; 5]} y = y(5) = \\frac{7}{4}$.`,
      },
      {
        id: 'ex_m12_2_3',
        title: 'Ví dụ 3: Bài toán tối ưu diện tích',
        problemMd: 'Một hình chữ nhật có chu vi $40\\text{ m}$. Diện tích lớn nhất có thể đạt được là bao nhiêu?',
        solutionMd: `Nửa chu vi là $20\\text{ m}$. Gọi một cạnh là $x \\in (0; 20)$, cạnh kia là $20 - x$.
Diện tích $S(x) = x(20 - x) = -x^2 + 20x$.
$S'(x) = -2x + 20 = 0 \\iff x = 10 \\implies S_{\\max} = 10 \\times 10 = 100\\text{ m}^2$.`,
      },
    ],
    exercises: [
      {
        id: 'm12_l2_e1',
        topicTag: 'gtln_gtnn',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị nhỏ nhất của hàm số y = x³ - 3x + 4 trên đoạn [0; 2] là:',
        formula: 'y = x^3 - 3x + 4, \\quad x \\in [0; 2]',
        options: [
          { id: 'a', label: 'A', text: '2' },
          { id: 'b', label: 'B', text: '4' },
          { id: 'c', label: 'C', text: '6' },
          { id: 'd', label: 'D', text: '0' },
        ],
        hint: 'Nghiệm y\' = 0 thuộc (0; 2) là x = 1. So sánh y(0), y(1), y(2).',
        correctOptionId: 'a',
        explanation: 'y(0) = 4, y(1) = 2, y(2) = 6 → GTNN là 2.',
      },
      {
        id: 'm12_l2_e2',
        topicTag: 'gtln_phan_thuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giá trị lớn nhất của hàm số y = (2x - 1)/(x + 1) trên đoạn [0; 3] là:',
        options: [
          { id: 'a', label: 'A', text: '5/4' },
          { id: 'b', label: 'B', text: '-1' },
          { id: 'c', label: 'C', text: '2' },
          { id: 'd', label: 'D', text: '1' },
        ],
        hint: 'y\' = 3/(x+1)² > 0 nên hàm đồng biến → GTLN tại x = 3.',
        correctOptionId: 'a',
        explanation: 'y(3) = (6 - 1)/(3 + 1) = 5/4.',
      },
      {
        id: 'm12_l2_e3',
        topicTag: 'toi_uu_thuc_te',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hai số thực x, y thỏa x + y = 12. Giá trị lớn nhất của tích P = x·y bằng:',
        options: [
          { id: 'a', label: 'A', text: '36' },
          { id: 'b', label: 'B', text: '24' },
          { id: 'c', label: 'C', text: '48' },
          { id: 'd', label: 'D', text: '32' },
        ],
        hint: 'P = x(12 - x) đạt GTLN tại x = 6.',
        correctOptionId: 'a',
        explanation: 'P(6) = 6 × 6 = 36.',
      },
      {
        id: 'm12_l2_e4',
        topicTag: 'gtln_gtnn',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tổng GTLN và GTNN của hàm số y = x² - 4x + 7 trên đoạn [0; 3] bằng:',
        options: [
          { id: 'a', label: 'A', text: '10' },
          { id: 'b', label: 'B', text: '11' },
          { id: 'c', label: 'C', text: '7' },
          { id: 'd', label: 'D', text: '9' },
        ],
        hint: 'Tính y(0) = 7, y(2) = 3, y(3) = 4.',
        correctOptionId: 'a',
        explanation: 'M = 7, m = 3 → M + m = 10.',
      },
    ],
  },
  {
    id: 'math12_l3',
    grade: 12,
    chapterTitle: 'Chương IV: Nguyên hàm và Tích phân',
    lessonNumber: 3,
    title: 'Nguyên hàm, Tích phân và Ứng dụng Hình học',
    estimatedMins: 24,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Thuộc bảng nguyên hàm cơ bản và tính chất tuyến tính của tích phân.',
      'Tính thành thạo tích phân xác định bằng công thức Newton – Leibniz.',
      'Tính được diện tích hình phẳng và thể tích vật thể tròn xoay.',
    ],
    markdownContent: `## I. Bảng Nguyên hàm thường dùng
$$\\int x^\\alpha\\,dx = \\frac{x^{\\alpha+1}}{\\alpha+1} + C \\; (\\alpha \\neq -1), \\qquad \\int \\frac{1}{x}\\,dx = \\ln|x| + C$$

$$\\int e^x\\,dx = e^x + C, \\qquad \\int \\cos x\\,dx = \\sin x + C, \\qquad \\int \\sin x\\,dx = -\\cos x + C$$

## II. Công thức Newton – Leibniz & Ứng dụng Hình học
$$\\int_a^b f(x)\\,dx = F(b) - F(a)$$
- **Diện tích hình phẳng** giới hạn bởi $y = f(x)$, $y = g(x)$, $x = a, x = b$: $S = \\int_a^b |f(x) - g(x)|\\,dx$.
- **Thể tích khối tròn xoay** quay quanh trục $Ox$: $V = \\pi \\int_a^b [f(x)]^2\\,dx$.`,
    examples: [
      {
        id: 'ex_m12_3_1',
        title: 'Ví dụ 1: Tính tích phân đa thức',
        problemMd: 'Tính $I = \\int_1^3 (3x^2 - 2x + 1)\\,dx$.',
        solutionMd: `$$I = \\left.(x^3 - x^2 + x)\\right|_1^3 = (27 - 9 + 3) - (1 - 1 + 1) = 21 - 1 = 20$$`,
      },
      {
        id: 'ex_m12_3_2',
        title: 'Ví dụ 2: Tính diện tích hình phẳng',
        problemMd: 'Tính diện tích hình phẳng giới hạn bởi $y = x^2$, trục $Ox$, $x = 0$ và $x = 3$.',
        solutionMd: `Vì $x^2 \\ge 0$ trên $[0; 3]$:
$$S = \\int_0^3 x^2\\,dx = \\left.\\frac{x^3}{3}\\right|_0^3 = 9$$`,
      },
      {
        id: 'ex_m12_3_3',
        title: 'Ví dụ 3: Tính thể tích khối tròn xoay',
        problemMd: 'Quay hình phẳng giới hạn bởi $y = \\sqrt{x}$, $y = 0$, $x = 0$, $x = 4$ quanh trục $Ox$. Tính thể tích $V$.',
        solutionMd: `$$V = \\pi \\int_0^4 (\\sqrt{x})^2\\,dx = \\pi \\int_0^4 x\\,dx = \\pi \\left.\\frac{x^2}{2}\\right|_0^4 = 8\\pi$$`,
      },
    ],
    exercises: [
      {
        id: 'm12_l3_e1',
        topicTag: 'tich_phan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tính giá trị tích phân:',
        formula: 'I = \\int_0^2 3x^2\\,dx',
        options: [
          { id: 'a', label: 'A', text: '6' },
          { id: 'b', label: 'B', text: '8' },
          { id: 'c', label: 'C', text: '12' },
          { id: 'd', label: 'D', text: '4' },
        ],
        hint: 'Nguyên hàm của 3x² là x³.',
        correctOptionId: 'b',
        explanation: 'I = 2³ - 0³ = 8.',
      },
      {
        id: 'm12_l3_e2',
        topicTag: 'nguyen_ham',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Họ nguyên hàm của hàm số f(x) = 4x³ + cos x là:',
        options: [
          { id: 'a', label: 'A', text: 'x⁴ + sin x + C' },
          { id: 'b', label: 'B', text: 'x⁴ - sin x + C' },
          { id: 'c', label: 'C', text: '12x² - sin x + C' },
          { id: 'd', label: 'D', text: '4x⁴ + sin x + C' },
        ],
        hint: 'Nguyên hàm của cos x là +sin x.',
        correctOptionId: 'a',
        explanation: '∫(4x³ + cos x)dx = x⁴ + sin x + C.',
      },
      {
        id: 'm12_l3_e3',
        topicTag: 'tich_phan_tinh_chat',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho ∫₀² f(x)dx = 5 và ∫₀² g(x)dx = -2. Giá trị của ∫₀² [2f(x) - 3g(x)]dx bằng:',
        options: [
          { id: 'a', label: 'A', text: '16' },
          { id: 'b', label: 'B', text: '4' },
          { id: 'c', label: 'C', text: '10' },
          { id: 'd', label: 'D', text: '14' },
        ],
        hint: 'Tính 2×5 - 3×(-2).',
        correctOptionId: 'a',
        explanation: '2(5) - 3(-2) = 10 + 6 = 16.',
      },
      {
        id: 'm12_l3_e4',
        topicTag: 'the_tich_tron_xoay',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi y = 2, y = 0, x = 0, x = 3 quanh trục Ox là:',
        formula: 'V = \\pi \\int_0^3 2^2\\,dx',
        options: [
          { id: 'a', label: 'A', text: '12π' },
          { id: 'b', label: 'B', text: '6π' },
          { id: 'c', label: 'C', text: '12' },
          { id: 'd', label: 'D', text: '4π' },
        ],
        hint: 'Đừng quên hằng số π ở công thức thể tích tròn xoay!',
        correctOptionId: 'a',
        explanation: 'V = π ∫₀³ 4 dx = 12π.',
      },
    ],
  },
  {
    id: 'math12_l4',
    grade: 12,
    chapterTitle: 'Chương V & VI: Hình học Oxyz và Xác suất có điều kiện',
    lessonNumber: 4,
    title: 'Mặt phẳng, Đường thẳng Oxyz và Xác suất có điều kiện',
    estimatedMins: 24,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Đọc nhanh vectơ pháp tuyến của mặt phẳng và vectơ chỉ phương của đường thẳng trong Oxyz.',
      'Tính khoảng cách từ một điểm đến mặt phẳng và viết phương trình mặt cầu.',
      'Vận dụng công thức xác suất có điều kiện $P(A|B)$ và công thức xác suất toàn phần.',
    ],
    markdownContent: `## I. Phương trình Mặt phẳng và Mặt cầu trong $Oxyz$
- Mặt phẳng $(P): Ax + By + Cz + D = 0$ có vectơ pháp tuyến $\\vec{n} = (A; B; C)$.
- Khoảng cách từ $M(x_0; y_0; z_0)$ đến $(P)$:
$$d(M, (P)) = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$$
- Mặt cầu tâm $I(a; b; c)$, bán kính $R$: $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$.

## II. Xác suất có điều kiện
Với hai biến cố $A, B$ ($P(B) > 0$):
$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad P(A \\cap B) = P(B) \\cdot P(A \\mid B)$$`,
    examples: [
      {
        id: 'ex_m12_4_1',
        title: 'Ví dụ 1: Tính khoảng cách từ điểm đến mặt phẳng',
        problemMd: 'Tính khoảng cách từ $M(1; -2; 3)$ đến mặt phẳng $(P): 2x - 2y + z - 6 = 0$.',
        solutionMd: `$$d(M, (P)) = \\frac{|2(1) - 2(-2) + 3 - 6|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\frac{|2 + 4 + 3 - 6|}{3} = \\frac{3}{3} = 1$$`,
      },
      {
        id: 'ex_m12_4_2',
        title: 'Ví dụ 2: Xác định tâm và bán kính mặt cầu',
        problemMd: 'Tìm tâm $I$ và bán kính $R$ của mặt cầu $(S): (x - 2)^2 + (y + 1)^2 + (z - 4)^2 = 25$.',
        solutionMd: `Đối chiếu dạng chuẩn ta có tâm $I(2; -1; 4)$ và bán kính $R = \\sqrt{25} = 5$.`,
      },
      {
        id: 'ex_m12_4_3',
        title: 'Ví dụ 3: Tính xác suất có điều kiện',
        problemMd: 'Cho $P(B) = 0{,}5$ và $P(A \\cap B) = 0{,}3$. Tính $P(A \\mid B)$.',
        solutionMd: `$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}3}{0{,}5} = 0{,}6$$`,
      },
    ],
    exercises: [
      {
        id: 'm12_l4_e1',
        topicTag: 'hinh_hoc_oxyz',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Vectơ pháp tuyến của mặt phẳng (P): 3x - 2y + z - 7 = 0 là:',
        options: [
          { id: 'a', label: 'A', text: '(3; -2; 1)' },
          { id: 'b', label: 'B', text: '(3; 2; 1)' },
          { id: 'c', label: 'C', text: '(3; -2; -7)' },
          { id: 'd', label: 'D', text: '(-2; 1; -7)' },
        ],
        hint: 'Lấy hệ số trước x, y, z.',
        correctOptionId: 'a',
        explanation: 'Hệ số của x, y, z là (3; -2; 1).',
      },
      {
        id: 'm12_l4_e2',
        topicTag: 'mat_cau_oxyz',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Bán kính R của mặt cầu (x + 1)² + (y - 3)² + z² = 16 bằng:',
        options: [
          { id: 'a', label: 'A', text: 'R = 4' },
          { id: 'b', label: 'B', text: 'R = 16' },
          { id: 'c', label: 'C', text: 'R = 8' },
          { id: 'd', label: 'D', text: 'R = 2' },
        ],
        hint: 'R² = 16 ⇒ R = √16.',
        correctOptionId: 'a',
        explanation: 'R = √16 = 4.',
      },
      {
        id: 'm12_l4_e3',
        topicTag: 'khoang_cach_oxyz',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Khoảng cách từ gốc tọa độ O(0; 0; 0) đến mặt phẳng (P): x + 2y + 2z - 9 = 0 bằng:',
        formula: 'd(O, (P)) = \\frac{|D|}{\\sqrt{A^2 + B^2 + C^2}}',
        options: [
          { id: 'a', label: 'A', text: '3' },
          { id: 'b', label: 'B', text: '9' },
          { id: 'c', label: 'C', text: '1' },
          { id: 'd', label: 'D', text: '4,5' },
        ],
        hint: '|-9| / √(1 + 4 + 4) = 9 / 3.',
        correctOptionId: 'a',
        explanation: 'd(O, (P)) = 9 / 3 = 3.',
      },
      {
        id: 'm12_l4_e4',
        topicTag: 'xac_suat_co_dieu_kien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho P(A ∩ B) = 0,28 và P(B) = 0,7. Xác suất có điều kiện P(A | B) bằng:',
        options: [
          { id: 'a', label: 'A', text: '0,4' },
          { id: 'b', label: 'B', text: '0,196' },
          { id: 'c', label: 'C', text: '0,5' },
          { id: 'd', label: 'D', text: '0,3' },
        ],
        hint: 'Chia 0,28 cho 0,7.',
        correctOptionId: 'a',
        explanation: 'P(A | B) = 0,28 / 0,7 = 0,4.',
      },
    ],
  },
  {
    id: 'math12_l5',
    grade: 12,
    chapterTitle: 'Hình học Không gian: Thể tích Khối đa diện',
    lessonNumber: 5,
    title: 'Thể tích Khối chóp, Khối lăng trụ và Tỉ số Thể tích',
    estimatedMins: 22,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Áp dụng chính xác công thức thể tích khối chóp và khối lăng trụ.',
      'Vận dụng công thức tỉ số thể tích khối chóp tam giác (Định lý Simson).',
    ],
    markdownContent: `## I. Công thức Thể tích Khối đa diện
- **Thể tích khối lăng trụ** (gồm hình hộp, lập phương):
$$V_{\\text{lăng trụ}} = S_{\\text{đáy}} \\cdot h$$
- **Thể tích khối chóp:**
$$V_{\\text{chóp}} = \\frac{1}{3} \\cdot S_{\\text{đáy}} \\cdot h$$

## II. Tỉ số Thể tích Khối chóp tam giác
Trên các cạnh $SA, SB, SC$ lấy $A', B', C'$ tương ứng:
$$\\frac{V_{S.A'B'C'}}{V_{S.ABC}} = \\frac{SA'}{SA} \\cdot \\frac{SB'}{SB} \\cdot \\frac{SC'}{SC}$$`,
    examples: [
      {
        id: 'ex_m12_5_1',
        title: 'Ví dụ 1: Tính thể tích khối chóp cơ bản',
        problemMd: 'Cho khối chóp có diện tích đáy $S = 18$ và chiều cao $h = 5$. Tính thể tích khối chóp.',
        solutionMd: `$$V = \\frac{1}{3} \\cdot 18 \\cdot 5 = 30$$`,
      },
      {
        id: 'ex_m12_5_2',
        title: 'Ví dụ 2: Tính thể tích khối lăng trụ đứng',
        problemMd: 'Khối lăng trụ đứng có đáy là tam giác vuông cạnh góc vuông $3$ và $4$, chiều cao $h = 7$. Tính thể tích.',
        solutionMd: `Diện tích đáy $S = \\frac{1}{2} \\cdot 3 \\cdot 4 = 6 \\implies V = 6 \\cdot 7 = 42$.`,
      },
      {
        id: 'ex_m12_5_3',
        title: 'Ví dụ 3: Tỉ số thể tích khi lấy trung điểm cạnh bên',
        problemMd: 'Gọi $M, N, P$ lần lượt là trung điểm của $SA, SB, SC$. Tính tỉ số $\\frac{V_{S.MNP}}{V_{S.ABC}}$.',
        solutionMd: `$$\\frac{V_{S.MNP}}{V_{S.ABC}} = \\frac{1}{2} \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{8}$$`,
      },
    ],
    exercises: [
      {
        id: 'm12_l5_e1',
        topicTag: 'the_tich_chop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Khối chóp có diện tích đáy B = 15 và chiều cao h = 4 có thể tích bằng:',
        options: [
          { id: 'a', label: 'A', text: '20' },
          { id: 'b', label: 'B', text: '60' },
          { id: 'c', label: 'C', text: '30' },
          { id: 'd', label: 'D', text: '15' },
        ],
        hint: 'V = (1/3) · B · h.',
        correctOptionId: 'a',
        explanation: 'V = (1/3) × 15 × 4 = 20.',
      },
      {
        id: 'm12_l5_e2',
        topicTag: 'the_tich_lang_tru',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Khối lăng trụ có diện tích đáy B = 12 và chiều cao h = 5 có thể tích bằng:',
        options: [
          { id: 'a', label: 'A', text: '60' },
          { id: 'b', label: 'B', text: '20' },
          { id: 'c', label: 'C', text: '30' },
          { id: 'd', label: 'D', text: '17' },
        ],
        hint: 'Khối lăng trụ không có hệ số 1/3: V = B · h.',
        correctOptionId: 'a',
        explanation: 'V = 12 × 5 = 60.',
      },
      {
        id: 'm12_l5_e3',
        topicTag: 'ti_so_the_tich',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Khối chóp S.ABC có thể tích V = 24. Gọi M là trung điểm SA. Thể tích khối chóp M.ABC bằng:',
        options: [
          { id: 'a', label: 'A', text: '12' },
          { id: 'b', label: 'B', text: '6' },
          { id: 'c', label: 'C', text: '8' },
          { id: 'd', label: 'D', text: '16' },
        ],
        hint: 'Chiều cao giảm một nửa, đáy giữ nguyên.',
        correctOptionId: 'a',
        explanation: 'V(M.ABC) = (1/2) V(S.ABC) = 12.',
      },
      {
        id: 'm12_l5_e4',
        topicTag: 'the_tich_lap_phuong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Thể tích khối lập phương có cạnh bằng 3 là:',
        options: [
          { id: 'a', label: 'A', text: '27' },
          { id: 'b', label: 'B', text: '9' },
          { id: 'c', label: 'C', text: '18' },
          { id: 'd', label: 'D', text: '54' },
        ],
        hint: 'V = a³.',
        correctOptionId: 'a',
        explanation: 'V = 3³ = 27.',
      },
    ],
  },
  {
    id: 'math12_l6',
    grade: 12,
    chapterTitle: 'Hình học Không gian: Khối tròn xoay (Nón, Trụ, Cầu)',
    lessonNumber: 6,
    title: 'Diện tích và Thể tích Khối Nón, Khối Trụ, Khối Cầu',
    estimatedMins: 20,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Ghi nhớ hệ thống công thức diện tích xung quanh và thể tích của Nón, Trụ, Cầu.',
      'Vận dụng giải các bài toán thực tế tính vật liệu và dung tích.',
    ],
    markdownContent: `## I. Bảng Công thức Ba Khối tròn xoay
- **Khối Nón** (bán kính $r$, chiều cao $h$, đường sinh $l = \\sqrt{r^2 + h^2}$):
$$S_{xq} = \\pi r l, \\qquad V_{\\text{nón}} = \\frac{1}{3}\\pi r^2 h$$
- **Khối Trụ** (bán kính $r$, chiều cao $h$):
$$S_{xq} = 2\\pi r h, \\qquad V_{\\text{trụ}} = \\pi r^2 h$$
- **Khối Cầu** (bán kính $R$):
$$S_{\\text{cầu}} = 4\\pi R^2, \\qquad V_{\\text{cầu}} = \\frac{4}{3}\\pi R^3$$`,
    examples: [
      {
        id: 'ex_m12_6_1',
        title: 'Ví dụ 1: Tính diện tích xung quanh và thể tích hình nón',
        problemMd: 'Cho hình nón có bán kính đáy $r = 3$ và chiều cao $h = 4$. Tính $S_{xq}$ và $V$.',
        solutionMd: `Đường sinh $l = \\sqrt{3^2 + 4^2} = 5$.
- $S_{xq} = \\pi r l = 15\\pi$.
- $V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi (9)(4) = 12\\pi$.`,
      },
      {
        id: 'ex_m12_6_2',
        title: 'Ví dụ 2: Tính thể tích khối trụ',
        problemMd: 'Khối trụ có bán kính đáy $r = 2$ và chiều cao $h = 5$. Tính thể tích $V$.',
        solutionMd: `$$V = \\pi r^2 h = \\pi (2^2)(5) = 20\\pi$$`,
      },
      {
        id: 'ex_m12_6_3',
        title: 'Ví dụ 3: Tính diện tích và thể tích mặt cầu',
        problemMd: 'Cho mặt cầu có bán kính $R = 3$. Tính diện tích mặt cầu và thể tích khối cầu.',
        solutionMd: `- $S = 4\\pi R^2 = 36\\pi$.
- $V = \\frac{4}{3}\\pi R^3 = 36\\pi$.`,
      },
    ],
    exercises: [
      {
        id: 'm12_l6_e1',
        topicTag: 'khoi_non',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Khối nón có bán kính đáy r = 3 và chiều cao h = 5 có thể tích bằng:',
        options: [
          { id: 'a', label: 'A', text: '15π' },
          { id: 'b', label: 'B', text: '45π' },
          { id: 'c', label: 'C', text: '30π' },
          { id: 'd', label: 'D', text: '9π' },
        ],
        hint: 'V = (1/3)πr²h.',
        correctOptionId: 'a',
        explanation: 'V = (1/3)π(9)(5) = 15π.',
      },
      {
        id: 'm12_l6_e2',
        topicTag: 'khoi_tru',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Diện tích xung quanh của hình trụ có bán kính đáy r = 4 và chiều cao h = 3 là:',
        options: [
          { id: 'a', label: 'A', text: '24π' },
          { id: 'b', label: 'B', text: '12π' },
          { id: 'c', label: 'C', text: '48π' },
          { id: 'd', label: 'D', text: '16π' },
        ],
        hint: 'S_xq = 2πrh.',
        correctOptionId: 'a',
        explanation: 'S_xq = 2π(4)(3) = 24π.',
      },
      {
        id: 'm12_l6_e3',
        topicTag: 'khoi_cau',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Thể tích của khối cầu có bán kính R = 3 là:',
        options: [
          { id: 'a', label: 'A', text: '36π' },
          { id: 'b', label: 'B', text: '12π' },
          { id: 'c', label: 'C', text: '27π' },
          { id: 'd', label: 'D', text: '108π' },
        ],
        hint: 'V = (4/3)πR³.',
        correctOptionId: 'a',
        explanation: 'V = (4/3)π(27) = 36π.',
      },
      {
        id: 'm12_l6_e4',
        topicTag: 'khoi_non',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hình nón có bán kính đáy r = 6 và chiều cao h = 8 có độ dài đường sinh l bằng:',
        options: [
          { id: 'a', label: 'A', text: '10' },
          { id: 'b', label: 'B', text: '14' },
          { id: 'c', label: 'C', text: '12' },
          { id: 'd', label: 'D', text: '2√7' },
        ],
        hint: 'l = √(r² + h²).',
        correctOptionId: 'a',
        explanation: 'l = √(36 + 64) = 10.',
      },
    ],
  },
];

export function getLessonsByGrade(grade: 10 | 11 | 12): StudyLessonDoc[] {
  return STUDY_LESSONS.filter((l) => l.grade === grade);
}
