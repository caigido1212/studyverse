import { QuestionType } from '@studyverse/shared';
import { StudyLessonDoc } from './types';

export const GRADE_10_LESSONS: StudyLessonDoc[] = [
  // ==================== HỌC KỲ 1 ====================
  // BÀI 1
  {
    id: 'math10_l1',
    grade: 10,
    semester: 1,
    chapterTitle: 'Chương I: Mệnh đề và Tập hợp',
    lessonNumber: 1,
    title: 'Mệnh đề logic, Phủ định, Kéo theo và Lượng từ',
    estimatedMins: 20,
    rewardXp: 50,
    rewardGold: 25,
    objectives: [
      'Phân biệt chính xác mệnh đề toán học, mệnh đề chứa biến và các câu không phải mệnh đề.',
      'Thiết lập và xét tính đúng sai của mệnh đề phủ định, mệnh đề kéo theo, mệnh đề đảo và mệnh đề tương đương.',
      'Vận dụng thành thạo hai lượng từ ∀, ∃ cùng quy tắc phủ định mệnh đề chứa lượng từ.',
    ],
    markdownContent: `## I. Mệnh đề và Mệnh đề chứa biến
- **Mệnh đề toán học** là một câu khẳng định có tính **đúng** hoặc **sai** xác định. Một mệnh đề không thể vừa đúng vừa sai.
- Các câu hỏi, câu cảm thán, câu mệnh lệnh (không có tính đúng/sai) **không phải** là mệnh đề.
- **Mệnh đề chứa biến** $P(x)$ là một khẳng định có chứa biến $x$; bản thân $P(x)$ chưa xác định được tính đúng sai, nhưng với mỗi giá trị cụ thể của $x$ thuộc tập xác định, ta thu được một mệnh đề đúng hoặc sai.

## II. Phủ định, Mệnh đề Kéo theo và Tương đương
- **Mệnh đề phủ định** của $P$, ký hiệu $\\overline{P}$ (đọc là "không $P$"), có tính đúng sai ngược lại với $P$: nếu $P$ đúng thì $\\overline{P}$ sai và ngược lại.
- **Mệnh đề kéo theo** $P \\Rightarrow Q$ ("Nếu $P$ thì $Q$") **chỉ sai** trong trường hợp duy nhất: **$P$ đúng và $Q$ sai**; đúng trong cả 3 trường hợp còn lại.
  - Khi định lý có dạng $P \\Rightarrow Q$ (đúng), ta nói: $P$ là **điều kiện đủ** để có $Q$, còn $Q$ là **điều kiện cần** để có $P$.
  - Mệnh đề $Q \\Rightarrow P$ được gọi là **mệnh đề đảo** của $P \\Rightarrow Q$. Mệnh đề đảo của một mệnh đề đúng không nhất thiết phải đúng.
- **Mệnh đề tương đương** $P \\Leftrightarrow Q$ ("$P$ khi và chỉ khi $Q$") đúng khi cả $P \\Rightarrow Q$ và $Q \\Rightarrow P$ cùng đúng (tức $P, Q$ cùng đúng hoặc cùng sai). Khi đó $P$ là **điều kiện cần và đủ** để có $Q$.

## III. Mệnh đề chứa Lượng từ $\\forall$ và $\\exists$
- Ký hiệu $\\forall$ đọc là **với mọi**; ký hiệu $\\exists$ đọc là **tồn tại** (có ít nhất một).
  - Mệnh đề $\\forall x \\in X, \\; P(x)$ **đúng** khi $P(x)$ đúng với mọi phần tử $x \\in X$; **sai** chỉ cần tìm được **một phản ví dụ** $x_0 \\in X$ làm $P(x_0)$ sai.
  - Mệnh đề $\\exists x \\in X, \\; P(x)$ **đúng** khi chỉ ra được ít nhất một $x_0 \\in X$ sao cho $P(x_0)$ đúng.
- **Quy tắc phủ định mệnh đề chứa lượng từ:**

$$\\overline{\\forall x \\in X, \\; P(x)} \\;\\equiv\\; \\exists x \\in X, \\; \\overline{P(x)}$$

$$\\overline{\\exists x \\in X, \\; P(x)} \\;\\equiv\\; \\forall x \\in X, \\; \\overline{P(x)}$$

> **Lưu ý lỗi sai thường gặp:** Khi phủ định các dấu quan hệ, phủ định của $>$ là $\\le$ (không phải $<$), phủ định của $\\ge$ là $<$ (không phải $\\le$), và phủ định của $=$ là $\\neq$. Ngoài ra, không nhầm lẫn giữa "điều kiện cần" và "điều kiện đủ" khi phát biểu định lý $P \\Rightarrow Q$.`,
    examples: [
      {
        id: 'ex_m10_1_1',
        title: 'Ví dụ 1: Lập mệnh đề phủ định và xét tính đúng sai',
        problemMd: 'Lập mệnh đề phủ định của $P: \\; \\forall x \\in \\mathbb{R}, \\; x^2 - 4x + 5 > 0$ và xác định tính đúng sai của $P$ và $\\overline{P}$.',
        solutionMd: `1. Đổi lượng từ $\\forall$ thành $\\exists$ và phủ định dấu $>$ thành $\\le$:
$$\\overline{P}: \\; \\exists x \\in \\mathbb{R}, \\; x^2 - 4x + 5 \\le 0$$
2. Biến đổi vế trái: $x^2 - 4x + 5 = (x - 2)^2 + 1 \\ge 1 > 0$ với mọi $x \\in \\mathbb{R}$.
3. Kết luận: Mệnh đề $P$ **đúng**, suy ra mệnh đề phủ định $\\overline{P}$ **sai**.`,
      },
      {
        id: 'ex_m10_1_2',
        title: 'Ví dụ 2: Xét mệnh đề kéo theo, mệnh đề đảo và điều kiện cần/đủ',
        problemMd: 'Cho hai mệnh đề $P$: "$n$ chia hết cho $6$" và $Q$: "$n$ chia hết cho $3$" ($n \\in \\mathbb{Z}$). Xét tính đúng sai của $P \\Rightarrow Q$ và $Q \\Rightarrow P$, rồi phát biểu quan hệ điều kiện cần, điều kiện đủ.',
        solutionMd: `- Xét $P \\Rightarrow Q$: Nếu $n \\vdots 6$ thì $n = 6k = 3(2k) \\vdots 3$, nên $P \\Rightarrow Q$ **đúng**.
- Xét mệnh đề đảo $Q \\Rightarrow P$: Chọn phản ví dụ $n = 9$, ta có $9 \\vdots 3$ nhưng $9 \\not\\vdots 6$, nên $Q \\Rightarrow P$ **sai**.
- Phát biểu: "$n$ chia hết cho $6$" là **điều kiện đủ** để "$n$ chia hết cho $3$"; ngược lại "$n$ chia hết cho $3$" là **điều kiện cần** để "$n$ chia hết cho $6$".`,
      },
      {
        id: 'ex_m10_1_3',
        title: 'Ví dụ 3: Kiểm chứng mệnh đề tồn tại trên tập số hữu tỉ',
        problemMd: 'Xét tính đúng sai của mệnh đề $R: \\; \\exists x \\in \\mathbb{Q}, \\; 2x^2 - 5x + 2 = 0$.',
        solutionMd: `Giải phương trình $2x^2 - 5x + 2 = 0$:
$$\\Delta = (-5)^2 - 4 \\cdot 2 \\cdot 2 = 25 - 16 = 9$$
Phương trình có hai nghiệm:
$$x_1 = \\frac{5 + 3}{4} = 2 \\in \\mathbb{Q}, \\qquad x_2 = \\frac{5 - 3}{4} = \\frac{1}{2} \\in \\mathbb{Q}$$
Vì tồn tại ít nhất một số hữu tỉ thỏa mãn đẳng thức nên mệnh đề $R$ **đúng**.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l1_q1',
        topicTag: 'khai_niem_menh_de',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong các câu sau đây, câu nào là một mệnh đề toán học?',
        options: [
          { id: 'a', label: 'A', text: 'Bạn đã ôn tập chương này chưa?' },
          { id: 'b', label: 'B', text: 'Số 17 là một số nguyên tố.' },
          { id: 'c', label: 'C', text: 'Bài toán này thú vị quá!' },
          { id: 'd', label: 'D', text: 'x + 5 = 10.' },
        ],
        hint: 'Mệnh đề là câu khẳng định có tính đúng hoặc sai xác định, không chứa biến tự do.',
        correctOptionId: 'b',
        explanation: 'Câu A là câu hỏi, câu C là câu cảm thán, câu D là mệnh đề chứa biến. Chỉ có câu B là câu khẳng định đúng nên là mệnh đề.',
      },
      {
        id: 'm10_l1_q2',
        topicTag: 'phu_dinh_luong_tu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Mệnh đề phủ định của mệnh đề P dưới đây là mệnh đề nào?',
        formula: 'P: \\; \\forall x \\in \\mathbb{R}, \\; x^2 + 3 > 0',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\exists x \\in \\mathbb{R}, \\; x^2 + 3 \\le 0' },
          { id: 'b', label: 'B', text: '', formula: '\\forall x \\in \\mathbb{R}, \\; x^2 + 3 \\le 0' },
          { id: 'c', label: 'C', text: '', formula: '\\exists x \\in \\mathbb{R}, \\; x^2 + 3 < 0' },
          { id: 'd', label: 'D', text: '', formula: '\\forall x \\in \\mathbb{R}, \\; x^2 + 3 < 0' },
        ],
        hint: 'Đổi lượng từ ∀ thành ∃ và đổi dấu > thành ≤.',
        correctOptionId: 'a',
        explanation: 'Theo quy tắc phủ định: ∀ chuyển thành ∃, đồng thời phủ định của ">" là "≤". Do đó P̄ là: ∃x ∈ ℝ, x² + 3 ≤ 0.',
      },
      {
        id: 'm10_l1_q3',
        topicTag: 'menh_de_keo_theo',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Mệnh đề kéo theo P ⇒ Q chỉ nhận giá trị SAI trong trường hợp nào sau đây?',
        options: [
          { id: 'a', label: 'A', text: 'P sai và Q sai' },
          { id: 'b', label: 'B', text: 'P đúng và Q sai' },
          { id: 'c', label: 'C', text: 'P sai và Q đúng' },
          { id: 'd', label: 'D', text: 'P đúng và Q đúng' },
        ],
        hint: 'Nhớ bảng chân trị của phép kéo theo: từ giả thiết đúng không thể suy ra kết luận sai.',
        correctOptionId: 'b',
        explanation: 'Mệnh đề kéo theo P ⇒ Q chỉ sai khi giả thiết P đúng nhưng kết luận Q sai; ba trường hợp còn lại đều đúng.',
      },
      {
        id: 'm10_l1_q4',
        topicTag: 'phu_dinh_luong_tu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Phủ định của mệnh đề Q: "∃n ∈ ℕ, 2n + 1 chia hết cho 4" là mệnh đề nào?',
        options: [
          { id: 'a', label: 'A', text: '∃n ∈ ℕ, 2n + 1 không chia hết cho 4' },
          { id: 'b', label: 'B', text: '∀n ∈ ℕ, 2n + 1 chia hết cho 4' },
          { id: 'c', label: 'C', text: '∀n ∈ ℕ, 2n + 1 không chia hết cho 4' },
          { id: 'd', label: 'D', text: '∀n ∉ ℕ, 2n + 1 không chia hết cho 4' },
        ],
        hint: 'Giữ nguyên miền giá trị n ∈ ℕ, đổi ∃ thành ∀ và phủ định vị từ.',
        correctOptionId: 'c',
        explanation: 'Phủ định của "∃n ∈ ℕ, P(n)" là "∀n ∈ ℕ, không P(n)", tức "∀n ∈ ℕ, 2n + 1 không chia hết cho 4".',
      },
      {
        id: 'm10_l1_q5',
        topicTag: 'xet_dung_sai_luong_tu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Trong các mệnh đề chứa lượng từ sau, mệnh đề nào là mệnh đề ĐÚNG?',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\forall x \\in \\mathbb{R}, \\; x^2 > x' },
          { id: 'b', label: 'B', text: '', formula: '\\exists x \\in \\mathbb{Q}, \\; x^2 = 3' },
          { id: 'c', label: 'C', text: '', formula: '\\forall n \\in \\mathbb{N}, \\; n^2 + n \\text{ là số chẵn}' },
          { id: 'd', label: 'D', text: '', formula: '\\exists x \\in \\mathbb{R}, \\; x^2 - 2x + 3 < 0' },
        ],
        hint: 'Phân tích n² + n = n(n + 1) là tích của hai số tự nhiên liên tiếp.',
        correctOptionId: 'c',
        explanation: 'A sai tại x = 0,5; B sai vì ±√3 ∉ ℚ; D sai vì (x - 1)² + 2 ≥ 2 > 0. Với C, n² + n = n(n + 1) luôn chia hết cho 2 với mọi n ∈ ℕ nên C đúng.',
      },
      {
        id: 'm10_l1_q6',
        topicTag: 'menh_de_chua_bien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho mệnh đề chứa biến P(n): "n² − 1 chia hết cho 8" (n ∈ ℕ). Với giá trị nào của n sau đây thì P(n) là mệnh đề ĐÚNG?',
        options: [
          { id: 'a', label: 'A', text: 'n = 2' },
          { id: 'b', label: 'B', text: 'n = 4' },
          { id: 'c', label: 'C', text: 'n = 5' },
          { id: 'd', label: 'D', text: 'n = 6' },
        ],
        hint: 'Thay từng giá trị của n vào biểu thức n² − 1 rồi kiểm tra tính chia hết cho 8.',
        correctOptionId: 'c',
        explanation: 'Thay n = 5 ta có 5² − 1 = 24 chia hết cho 8. Các giá trị n = 2, 4, 6 lần lượt cho 3, 15, 35 đều không chia hết cho 8.',
      },
      {
        id: 'm10_l1_q7',
        topicTag: 'dieu_kien_can_du',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Điền cụm từ thích hợp vào chỗ trống: "Tứ giác ABCD là hình thoi là ...... để tứ giác ABCD là hình bình hành."',
        options: [
          { id: 'a', label: 'A', text: 'điều kiện cần' },
          { id: 'b', label: 'B', text: 'điều kiện đủ' },
          { id: 'c', label: 'C', text: 'điều kiện cần và đủ' },
          { id: 'd', label: 'D', text: 'không phải điều kiện cần cũng không phải điều kiện đủ' },
        ],
        hint: 'Xét chiều suy ra đúng giữa P ("hình thoi") và Q ("hình bình hành").',
        correctOptionId: 'b',
        explanation: 'Mọi hình thoi đều là hình bình hành nên P ⇒ Q đúng, còn chiều đảo Q ⇒ P sai. Do đó P là điều kiện đủ (không phải điều kiện cần) để có Q.',
      },
      {
        id: 'm10_l1_q8',
        topicTag: 'menh_de_tuong_duong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho P: "Tam giác ABC có hai góc bằng 60°" và Q: "Tam giác ABC là tam giác đều". Khẳng định nào sau đây là ĐÚNG?',
        options: [
          { id: 'a', label: 'A', text: 'P ⇒ Q đúng nhưng Q ⇒ P sai' },
          { id: 'b', label: 'B', text: 'P ⇒ Q sai nhưng Q ⇒ P đúng' },
          { id: 'c', label: 'C', text: 'P ⇔ Q là mệnh đề đúng' },
          { id: 'd', label: 'D', text: 'Cả P ⇒ Q và Q ⇒ P đều sai' },
        ],
        hint: 'Tổng ba góc trong một tam giác luôn bằng 180°.',
        correctOptionId: 'c',
        explanation: 'Tam giác có hai góc 60° thì góc thứ ba bằng 180° − 120° = 60° nên là tam giác đều (P ⇒ Q đúng). Ngược lại tam giác đều có cả ba góc 60° (Q ⇒ P đúng). Vậy P ⇔ Q đúng.',
      },
      {
        id: 'm10_l1_q9',
        topicTag: 'menh_de_tham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm tất cả các giá trị thực của tham số m để mệnh đề P sau đây là mệnh đề ĐÚNG:',
        formula: 'P: \\; \\forall x \\in \\mathbb{R}, \\; x^2 - 2x + m > 0',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'm \\ge 1' },
          { id: 'b', label: 'B', text: '', formula: 'm > 1' },
          { id: 'c', label: 'C', text: '', formula: 'm > 0' },
          { id: 'd', label: 'D', text: '', formula: 'm < 1' },
        ],
        hint: 'Đưa biểu thức về dạng hằng đẳng thức (x − 1)² + (m − 1).',
        correctOptionId: 'b',
        explanation: 'Ta có x² − 2x + m = (x − 1)² + m − 1. Giá trị nhỏ nhất của vế trái là m − 1 (đạt tại x = 1). Để biểu thức luôn dương với mọi x ∈ ℝ thì m − 1 > 0 ⇔ m > 1.',
      },
      {
        id: 'm10_l1_q10',
        topicTag: 'tong_hop_menh_de',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Trong 4 mệnh đề sau đây, có bao nhiêu mệnh đề ĐÚNG?\n(1) ∀x ∈ ℝ, x² + 4x + 5 > 0\n(2) ∃x ∈ ℤ, 2x² − 3x + 1 = 0\n(3) ∀n ∈ ℕ*, n² + 1 không chia hết cho 4\n(4) ∃x ∈ ℚ, x² − 2 = 0',
        options: [
          { id: 'a', label: 'A', text: '1' },
          { id: 'b', label: 'B', text: '2' },
          { id: 'c', label: 'C', text: '3' },
          { id: 'd', label: 'D', text: '4' },
        ],
        hint: 'Kiểm tra (3) bằng cách xét hai trường hợp n chẵn (n = 2k) và n lẻ (n = 2k + 1).',
        correctOptionId: 'c',
        explanation: '(1) Đúng vì (x + 2)² + 1 ≥ 1 > 0. (2) Đúng vì x = 1 ∈ ℤ là nghiệm. (3) Đúng vì với n = 2k thì n² + 1 = 4k² + 1 chia 4 dư 1; với n = 2k + 1 thì n² + 1 = 4k² + 4k + 2 chia 4 dư 2. (4) Sai vì x = ±√2 ∉ ℚ. Vậy có 3 mệnh đề đúng.',
      },
    ],
  },

  // BÀI 2
  {
    id: 'math10_l2',
    grade: 10,
    semester: 1,
    chapterTitle: 'Chương I: Mệnh đề và Tập hợp',
    lessonNumber: 2,
    title: 'Tập hợp và Các phép toán trên Tập số thực',
    estimatedMins: 22,
    rewardXp: 55,
    rewardGold: 25,
    objectives: [
      'Biểu diễn tập hợp theo hai cách, nhận biết tập con, tập rỗng và các tập số N, Z, Q, R.',
      'Thực hiện thành thạo phép giao, hợp, hiệu, phần bù trên tập hữu hạn và các khoảng, đoạn, nửa khoảng của R.',
      'Giải bài toán đếm phần tử bằng biểu đồ Ven và bài toán tập hợp chứa tham số m.',
    ],
    markdownContent: `## I. Tập hợp, Tập con và Các tập hợp số
- Hai cách mô tả tập hợp: **liệt kê phần tử** hoặc **chỉ ra tính chất đặc trưng**. Tập không chứa phần tử nào là **tập rỗng** ($\\emptyset$).
- **Tập con:** $A \\subset B \\iff (\\forall x, \\; x \\in A \\Rightarrow x \\in B)$. Tập rỗng là con của mọi tập hợp. Nếu tập $A$ có $n$ phần tử thì $A$ có đúng $2^n$ tập con.
- **Hai tập hợp bằng nhau:** $A = B \\iff (A \\subset B \\text{ và } B \\subset A)$.
- **Quan hệ giữa các tập số:** $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$, với các tập con thường gặp của $\\mathbb{R}$:
  - Khoảng $(a; b) = \\{x \\in \\mathbb{R} \\mid a < x < b\\}$; đoạn $[a; b] = \\{x \\in \\mathbb{R} \\mid a \\le x \\le b\\}$.
  - Nửa khoảng $[a; b)$, $(a; b]$, $[a; +\\infty)$, $(-\\infty; b]$.

## II. Các phép toán trên Tập hợp
Cho hai tập hợp $A$ và $B$:
- **Giao:** $A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}$.
- **Hợp:** $A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}$.
- **Hiệu:** $A \\setminus B = \\{x \\mid x \\in A \\text{ và } x \\notin B\\}$.
- **Phần bù:** Khi $B \\subset A$, hiệu $A \\setminus B$ gọi là phần bù của $B$ trong $A$, ký hiệu $C_A B = A \\setminus B$.

## III. Công thức đếm phần tử và Biểu diễn trên Trục số
- Với hai tập hợp hữu hạn $A, B$ bất kỳ (nguyên lý bù trừ — biểu đồ Ven):

$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$

- Khi thực hiện phép toán trên khoảng/đoạn của $\\mathbb{R}$, luôn biểu diễn các tập trên **trục số** để xác định chính xác đầu mút (ngoặc tròn hay ngoặc vuông).

> **Lưu ý lỗi sai thường gặp:** Khi lấy hiệu $A \\setminus B$ hoặc phần bù $C_{\\mathbb{R}} B$, loại ngoặc tại đầu mút của $B$ phải **đảo ngược** (ngoặc vuông thành ngoặc tròn và ngược lại). Với bài toán tham số để hai khoảng/đoạn rời nhau ($A \\cap B = \\emptyset$) hoặc bao hàm nhau ($A \\subset B$), cần kiểm tra riêng dấu "$=$" tại các đầu mút.`,
    examples: [
      {
        id: 'ex_m10_2_1',
        title: 'Ví dụ 1: Phép giao, hợp và hiệu trên khoảng, đoạn',
        problemMd: 'Cho hai tập hợp $A = [-3; 4)$ và $B = (1; 6]$. Tìm các tập hợp $A \\cap B$, $A \\cup B$ và $A \\setminus B$.',
        solutionMd: `Biểu diễn $A$ và $B$ trên trục số thực:
1. **Giao $A \\cap B$:** phần chung của $[-3; 4)$ và $(1; 6]$ là $(1; 4)$ (vì $1 \\notin B$ và $4 \\notin A$).
2. **Hợp $A \\cup B$:** gồm mọi điểm thuộc ít nhất một trong hai tập là $[-3; 6]$.
3. **Hiệu $A \\setminus B$:** lấy các phần tử thuộc $[-3; 4)$ nhưng loại bỏ $(1; 6]$, còn lại $[-3; 1]$ (lưu ý $1 \\in A$ và $1 \\notin B$ nên giữ dấu ngoặc vuông tại $1$).`,
      },
      {
        id: 'ex_m10_2_2',
        title: 'Ví dụ 2: Ứng dụng biểu đồ Ven đếm số học sinh',
        problemMd: 'Một lớp có $45$ học sinh. Trong đợt khảo sát, có $28$ bạn đăng ký câu lạc bộ Toán, $24$ bạn đăng ký câu lạc bộ Tin học và $5$ bạn không đăng ký câu lạc bộ nào. Hỏi có bao nhiêu bạn đăng ký cả hai câu lạc bộ?',
        solutionMd: `Gọi $T$ là tập học sinh đăng ký Toán, $H$ là tập học sinh đăng ký Tin học.
- Số học sinh đăng ký ít nhất một câu lạc bộ là:
$$n(T \\cup H) = 45 - 5 = 40$$
- Áp dụng công thức $n(T \\cup H) = n(T) + n(H) - n(T \\cap H)$:
$$n(T \\cap H) = 28 + 24 - 40 = 12$$
Vậy có $12$ học sinh đăng ký cả hai câu lạc bộ.`,
      },
      {
        id: 'ex_m10_2_3',
        title: 'Ví dụ 3: Điều kiện tham số để tập hợp là tập con',
        problemMd: 'Cho $A = [m; m + 2]$ và $B = [-1; 5)$. Tìm tất cả giá trị thực của $m$ để $A \\subset B$.',
        solutionMd: `Để đoạn $[m; m + 2]$ nằm hoàn toàn trong nửa khoảng $[-1; 5)$, các đầu mút phải thỏa mãn:
$$\\begin{cases} m \\ge -1 \\\\ m + 2 < 5 \\end{cases} \\iff \\begin{cases} m \\ge -1 \\\\ m < 3 \\end{cases} \\iff -1 \\le m < 3$$
(Tại đầu mút phải, vì $5 \\notin B$ nên ta cần điều kiện ngặt $m + 2 < 5$). Vậy $m \\in [-1; 3)$.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l2_q1',
        topicTag: 'giao_tap_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hai tập hợp A = {1; 2; 3; 5; 7} và B = {2; 4; 5; 8}. Tập hợp A ∩ B là:',
        options: [
          { id: 'a', label: 'A', text: '{2; 5}' },
          { id: 'b', label: 'B', text: '{1; 3; 7}' },
          { id: 'c', label: 'C', text: '{1; 2; 3; 4; 5; 7; 8}' },
          { id: 'd', label: 'D', text: '{2; 4; 5}' },
        ],
        hint: 'A ∩ B gồm các phần tử thuộc đồng thời cả A và B.',
        correctOptionId: 'a',
        explanation: 'Các phần tử xuất hiện ở cả hai tập A và B là 2 và 5. Vậy A ∩ B = {2; 5}.',
      },
      {
        id: 'm10_l2_q2',
        topicTag: 'tap_con_so_thuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tập hợp X = {x ∈ ℝ | −3 < x ≤ 4} được viết lại dưới dạng khoảng, đoạn là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[-3; 4]' },
          { id: 'b', label: 'B', text: '', formula: '(-3; 4)' },
          { id: 'c', label: 'C', text: '', formula: '(-3; 4]' },
          { id: 'd', label: 'D', text: '', formula: '[-3; 4)' },
        ],
        hint: 'Dấu "<" ứng với ngoặc tròn, dấu "≤" ứng với ngoặc vuông.',
        correctOptionId: 'c',
        explanation: 'Vì x > −3 (không lấy −3) và x ≤ 4 (lấy 4) nên X = (−3; 4].',
      },
      {
        id: 'm10_l2_q3',
        topicTag: 'so_tap_con',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tập hợp X = {a; b; c; d} có tất cả bao nhiêu tập con?',
        options: [
          { id: 'a', label: 'A', text: '8' },
          { id: 'b', label: 'B', text: '12' },
          { id: 'c', label: 'C', text: '15' },
          { id: 'd', label: 'D', text: '16' },
        ],
        hint: 'Tập có n phần tử thì có 2ⁿ tập con (tính cả tập rỗng và chính nó).',
        correctOptionId: 'd',
        explanation: 'Tập X có n = 4 phần tử nên số tập con của X là 2⁴ = 16.',
      },
      {
        id: 'm10_l2_q4',
        topicTag: 'phan_bu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho tập hợp A = (−∞; 2]. Phần bù của A trong ℝ (tức C_ℝ A) là tập hợp nào?',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[2; +\\infty)' },
          { id: 'b', label: 'B', text: '', formula: '(2; +\\infty)' },
          { id: 'c', label: 'C', text: '', formula: '(-\\infty; 2)' },
          { id: 'd', label: 'D', text: '', formula: '\\mathbb{R} \\setminus \\{2\\}' },
        ],
        hint: 'C_ℝ A = ℝ \\ A gồm mọi số thực không thuộc (−∞; 2].',
        correctOptionId: 'b',
        explanation: 'Số 2 thuộc A nên không thuộc phần bù C_ℝ A. Do đó C_ℝ A = (2; +∞).',
      },
      {
        id: 'm10_l2_q5',
        topicTag: 'hieu_tap_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho hai tập hợp A = [−2; 5) và B = (1; 7]. Tìm tập hợp hiệu A \\ B.',
        formula: 'A = [-2; 5), \\quad B = (1; 7] \\implies A \\setminus B = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[-2; 1)' },
          { id: 'b', label: 'B', text: '', formula: '[-2; 1]' },
          { id: 'c', label: 'C', text: '', formula: '(1; 5)' },
          { id: 'd', label: 'D', text: '', formula: '[5; 7]' },
        ],
        hint: 'Kiểm tra kỹ xem phần tử 1 có thuộc A \\ B hay không.',
        correctOptionId: 'b',
        explanation: 'A \\ B gồm các phần tử thuộc [−2; 5) nhưng không thuộc (1; 7]. Vì 1 ∈ A và 1 ∉ B nên 1 ∈ A \\ B. Vậy A \\ B = [−2; 1].',
      },
      {
        id: 'm10_l2_q6',
        topicTag: 'liet_ke_tap_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tập hợp A dưới đây có bao nhiêu phần tử?',
        formula: 'A = \\{x \\in \\mathbb{Z} \\mid (x^2 - 4)(2x - 3) = 0\\}',
        options: [
          { id: 'a', label: 'A', text: '1' },
          { id: 'b', label: 'B', text: '2' },
          { id: 'c', label: 'C', text: '3' },
          { id: 'd', label: 'D', text: '4' },
        ],
        hint: 'Giải phương trình tích rồi chỉ giữ lại các nghiệm thuộc tập số nguyên ℤ.',
        correctOptionId: 'b',
        explanation: 'Phương trình (x² − 4)(2x − 3) = 0 có các nghiệm x = 2, x = −2 và x = 3/2. Vì x ∈ ℤ nên loại x = 3/2, suy ra A = {−2; 2} có 2 phần tử.',
      },
      {
        id: 'm10_l2_q7',
        topicTag: 'hop_tap_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho A = (−4; 3] và B = [0; 6). Tập hợp A ∪ B là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[0; 3]' },
          { id: 'b', label: 'B', text: '', formula: '(-4; 6)' },
          { id: 'c', label: 'C', text: '', formula: '[-4; 6]' },
          { id: 'd', label: 'D', text: '', formula: '(-4; 0)' },
        ],
        hint: 'Biểu diễn hai tập lên trục số và gộp toàn bộ miền được phủ bởi A hoặc B.',
        correctOptionId: 'b',
        explanation: 'Vì hai tập chồng lấn nhau trên [0; 3] nên hợp của chúng trải từ đầu mút trái −4 (ngoặc tròn) đến đầu mút phải 6 (ngoặc tròn): A ∪ B = (−4; 6).',
      },
      {
        id: 'm10_l2_q8',
        topicTag: 'bieu_do_ven',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Lớp 10A có 40 học sinh, trong đó có 25 bạn thích môn Toán, 20 bạn thích môn Vật lý và 8 bạn không thích cả hai môn. Hỏi có bao nhiêu bạn thích cả hai môn Toán và Vật lý?',
        options: [
          { id: 'a', label: 'A', text: '11' },
          { id: 'b', label: 'B', text: '12' },
          { id: 'c', label: 'C', text: '13' },
          { id: 'd', label: 'D', text: '15' },
        ],
        hint: 'Tìm số học sinh thích ít nhất một môn trước, rồi áp dụng công thức n(A ∩ B) = n(A) + n(B) − n(A ∪ B).',
        correctOptionId: 'c',
        explanation: 'Số học sinh thích ít nhất một trong hai môn là 40 − 8 = 32. Số học sinh thích cả hai môn là 25 + 20 − 32 = 13.',
      },
      {
        id: 'm10_l2_q9',
        topicTag: 'tap_hop_tham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho hai tập hợp A = [m − 1; m + 3] và B = (−2; 5]. Tìm tất cả các giá trị của tham số m để A ⊂ B.',
        options: [
          { id: 'a', label: 'A', text: '', formula: '-1 \\le m \\le 2' },
          { id: 'b', label: 'B', text: '', formula: '-1 < m \\le 2' },
          { id: 'c', label: 'C', text: '', formula: '-1 < m < 2' },
          { id: 'd', label: 'D', text: '', formula: '-1 \\le m < 2' },
        ],
        hint: 'Chú ý đầu mút −2 không thuộc B nhưng đầu mút 5 lại thuộc B.',
        correctOptionId: 'b',
        explanation: 'Để [m − 1; m + 3] ⊂ (−2; 5], ta cần −2 < m − 1 và m + 3 ≤ 5 (vì −2 ∉ B nên không có dấu bằng ở trái, còn 5 ∈ B nên có dấu bằng ở phải). Giải ra −1 < m ≤ 2.',
      },
      {
        id: 'm10_l2_q10',
        topicTag: 'tap_hop_tham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho A = (−∞; m] và B = (2m − 3; +∞). Tìm tất cả các giá trị thực của m sao cho A ∩ B = ∅.',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'm > 3' },
          { id: 'b', label: 'B', text: '', formula: 'm \\ge 3' },
          { id: 'c', label: 'C', text: '', formula: 'm \\le 3' },
          { id: 'd', label: 'D', text: '', formula: 'm < 3' },
        ],
        hint: 'A và B rời nhau khi đầu mút phải của A không vượt quá đầu mút trái của B; kiểm tra kỹ trường hợp bằng nhau.',
        correctOptionId: 'b',
        explanation: 'Ta cần m ≤ 2m − 3 ⇔ m ≥ 3. Thử lại tại m = 3: A = (−∞; 3] và B = (3; +∞) có A ∩ B = ∅ (thỏa mãn). Vậy m ≥ 3.',
      },
    ],
  },

  // BÀI 3
  {
    id: 'math10_l3',
    grade: 10,
    semester: 1,
    chapterTitle: 'Chương III: Hàm số và Đồ thị',
    lessonNumber: 3,
    title: 'Hàm số bậc hai, Đồ thị Parabol và Ứng dụng tối ưu',
    estimatedMins: 24,
    rewardXp: 60,
    rewardGold: 30,
    objectives: [
      'Tìm được tập xác định, tập giá trị và xét sự đồng biến, nghịch biến của hàm số.',
      'Xác định đỉnh, trục đối xứng, bảng biến thiên và lập phương trình Parabol y = ax² + bx + c.',
      'Vận dụng hàm số bậc hai tìm giá trị lớn nhất, nhỏ nhất và giải bài toán tối ưu thực tế.',
    ],
    markdownContent: `## I. Khái niệm Hàm số, Tập xác định và Sự biến thiên
- Cho tập khác rỗng $D \\subset \\mathbb{R}$. Quy tắc đặt tương ứng mỗi $x \\in D$ với **duy nhất** một số thực $y$ gọi là một **hàm số** xác định trên $D$ (tập xác định). Tập tất cả các giá trị $y = f(x)$ khi $x$ chạy trên $D$ gọi là **tập giá trị**.
- Hai điều kiện xác định cơ bản:
  - Phân thức $\\frac{A(x)}{B(x)}$ xác định khi $B(x) \\neq 0$.
  - Căn bậc hai $\\sqrt{A(x)}$ xác định khi $A(x) \\ge 0$ (nếu nằm ở mẫu thì $A(x) > 0$).
- Trên khoảng $(a; b)$: hàm số **đồng biến** nếu $\\forall x_1 < x_2 \\Rightarrow f(x_1) < f(x_2)$; **nghịch biến** nếu $\\forall x_1 < x_2 \\Rightarrow f(x_1) > f(x_2)$.

## II. Hàm số bậc hai và Đồ thị Parabol
Xét hàm số $y = ax^2 + bx + c$ ($a \\neq 0$), tập xác định $D = \\mathbb{R}$, biệt thức $\\Delta = b^2 - 4ac$:
- **Tọa độ đỉnh Parabol:**
$$I\\left(-\\frac{b}{2a}; \\; -\\frac{\\Delta}{4a}\\right)$$
- **Trục đối xứng:** đường thẳng đứng $x = -\\frac{b}{2a}$.
- **Chiều lõm và Sự biến thiên:**
  - Nếu $a > 0$: bề lõm hướng **lên trên**; hàm nghịch biến trên $\\left(-\\infty; -\\frac{b}{2a}\\right)$, đồng biến trên $\\left(-\\frac{b}{2a}; +\\infty\\right)$. Tập giá trị là $\\left[-\\frac{\\Delta}{4a}; +\\infty\\right)$, đạt GTNN tại đỉnh $I$.
  - Nếu $a < 0$: bề lõm hướng **xuống dưới**; hàm đồng biến trên $\\left(-\\infty; -\\frac{b}{2a}\\right)$, nghịch biến trên $\\left(-\\frac{b}{2a}; +\\infty\\right)$. Tập giá trị là $\\left(-\\infty; -\\frac{\\Delta}{4a}\\right]$, đạt GTLN tại đỉnh $I$.

## III. Ứng dụng tìm Cực trị trên đoạn và Bài toán thực tế
- Để tìm GTLN, GTNN của hàm bậc hai trên đoạn $[\\alpha; \\beta]$, ta tính hoành độ đỉnh $x_I = -\\frac{b}{2a}$ rồi so sánh $f(\\alpha), f(\\beta)$ và $f(x_I)$ (chỉ tính $f(x_I)$ nếu $x_I \\in [\\alpha; \\beta]$).
- Trong thực tế, các bài toán **tối ưu hóa doanh thu/lợi nhuận**, **diện tích lớn nhất**, hoặc **độ cao cực đại của quỹ đạo ném vật** thường đưa về việc tìm đỉnh Parabol với $a < 0$.

> **Lưu ý lỗi sai thường gặp:** Quên dấu trừ trong công thức hoành độ đỉnh $x_I = -\\frac{b}{2a}$, hoặc kết luận GTLN/GTNN tại đỉnh mà không kiểm tra xem hoành độ đỉnh có thuộc đoạn đang xét hay không.`,
    examples: [
      {
        id: 'ex_m10_3_1',
        title: 'Ví dụ 1: Tìm đỉnh, trục đối xứng và khoảng đơn điệu của Parabol',
        problemMd: 'Khảo sát sự biến thiên của hàm số $y = -2x^2 + 4x + 1$ và tìm tập giá trị của hàm số.',
        solutionMd: `Ta có $a = -2 < 0$, $b = 4$, $c = 1$:
1. Hoành độ đỉnh: $x_I = -\\frac{4}{2(-2)} = 1$. Tung độ đỉnh: $y_I = -2(1)^2 + 4(1) + 1 = 3$. Vậy đỉnh $I(1; 3)$ và trục đối xứng $x = 1$.
2. Vì $a = -2 < 0$, bề lõm quay xuống dưới: hàm số **đồng biến** trên $(-\\infty; 1)$ và **nghịch biến** trên $(1; +\\infty)$.
3. Giá trị lớn nhất của hàm số là $3$, do đó tập giá trị là $(-\\infty; 3]$.`,
      },
      {
        id: 'ex_m10_3_2',
        title: 'Ví dụ 2: Xác định phương trình Parabol từ các dữ kiện cho trước',
        problemMd: 'Tìm Parabol $(P): y = ax^2 + bx + c$ ($a \\neq 0$), biết $(P)$ có đỉnh $I(2; -1)$ và đi qua điểm $A(0; 3)$.',
        solutionMd: `1. $(P)$ đi qua $A(0; 3) \\implies c = 3$.
2. Đỉnh $I(2; -1)$ cho hai phương trình:
$$-\\frac{b}{2a} = 2 \\implies b = -4a$$
$$a(2)^2 + b(2) + 3 = -1 \\implies 4a + 2b = -4$$
3. Thay $b = -4a$ vào phương trình thứ hai: $4a - 8a = -4 \\implies -4a = -4 \\implies a = 1$, suy ra $b = -4$.
4. Vậy phương trình Parabol là $y = x^2 - 4x + 3$.`,
      },
      {
        id: 'ex_m10_3_3',
        title: 'Ví dụ 3: Bài toán tối ưu diện tích rào vườn',
        problemMd: 'Một người nông dân dùng $40\\text{ m}$ lưới rào để quây một khu vườn hình chữ nhật sát một bức tường thẳng (bức tường đóng vai trò một cạnh nên không cần rào). Tìm diện tích lớn nhất có thể quây được.',
        solutionMd: `Gọi $x$ (m) là độ dài mỗi cạnh vuông góc với tường ($0 < x < 20$). Khi đó cạnh song song với tường có độ dài $40 - 2x$ (m).
- Diện tích khu vườn là hàm số bậc hai:
$$S(x) = x(40 - 2x) = -2x^2 + 40x$$
- Hệ số $a = -2 < 0$ nên $S(x)$ đạt giá trị lớn nhất tại đỉnh:
$$x_I = -\\frac{40}{2(-2)} = 10 \\in (0; 20)$$
- Diện tích lớn nhất là $S(10) = -2(10)^2 + 40(10) = 200\\text{ m}^2$.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l3_q1',
        topicTag: 'tap_xac_dinh',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tập xác định của hàm số y = (2x + 1)/(x − 3) là:',
        formula: 'y = \\frac{2x + 1}{x - 3}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\mathbb{R} \\setminus \\{3\\}' },
          { id: 'b', label: 'B', text: '', formula: '\\mathbb{R} \\setminus \\{-3\\}' },
          { id: 'c', label: 'C', text: '', formula: '(3; +\\infty)' },
          { id: 'd', label: 'D', text: '', formula: '\\mathbb{R} \\setminus \\left\\{-\\frac{1}{2}\\right\\}' },
        ],
        hint: 'Hàm phân thức xác định khi mẫu số khác 0.',
        correctOptionId: 'a',
        explanation: 'Điều kiện xác định là x − 3 ≠ 0 ⇔ x ≠ 3. Vậy D = ℝ \\ {3}.',
      },
      {
        id: 'm10_l3_q2',
        topicTag: 'dinh_parabol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tọa độ đỉnh I của Parabol y = x² − 4x + 5 là:',
        options: [
          { id: 'a', label: 'A', text: 'I(−2; 17)' },
          { id: 'b', label: 'B', text: 'I(2; 1)' },
          { id: 'c', label: 'C', text: 'I(2; −1)' },
          { id: 'd', label: 'D', text: 'I(4; 5)' },
        ],
        hint: 'Tính x_I = −b/(2a) rồi thay vào hàm số để tìm y_I.',
        correctOptionId: 'b',
        explanation: 'Ta có x_I = −(−4)/(2·1) = 2 và y_I = 2² − 4·2 + 5 = 1. Vậy I(2; 1).',
      },
      {
        id: 'm10_l3_q3',
        topicTag: 'truc_doi_xung',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trục đối xứng của đồ thị hàm số y = −2x² + 8x − 3 là đường thẳng:',
        options: [
          { id: 'a', label: 'A', text: 'x = −2' },
          { id: 'b', label: 'B', text: 'x = 2' },
          { id: 'c', label: 'C', text: 'x = 4' },
          { id: 'd', label: 'D', text: 'y = 2' },
        ],
        hint: 'Trục đối xứng của Parabol là đường thẳng đứng x = −b/(2a).',
        correctOptionId: 'b',
        explanation: 'Với a = −2, b = 8, trục đối xứng là x = −8/(2·(−2)) = 2.',
      },
      {
        id: 'm10_l3_q4',
        topicTag: 'su_bien_thien_parabol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Hàm số y = x² − 6x + 4 đồng biến trên khoảng nào sau đây?',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(-\\infty; 3)' },
          { id: 'b', label: 'B', text: '', formula: '(3; +\\infty)' },
          { id: 'c', label: 'C', text: '', formula: '(-\\infty; 6)' },
          { id: 'd', label: 'D', text: '', formula: '(-3; +\\infty)' },
        ],
        hint: 'Với a > 0, Parabol hướng lên trên nên đồng biến ở bên phải trục đối xứng.',
        correctOptionId: 'b',
        explanation: 'Hàm số có a = 1 > 0 và hoành độ đỉnh x_I = 6/2 = 3, nên đồng biến trên (3; +∞).',
      },
      {
        id: 'm10_l3_q5',
        topicTag: 'tap_xac_dinh',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tìm tập xác định của hàm số sau:',
        formula: 'y = \\sqrt{2x - 4} + \\frac{1}{x - 5}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[2; +\\infty)' },
          { id: 'b', label: 'B', text: '', formula: '(2; +\\infty) \\setminus \\{5\\}' },
          { id: 'c', label: 'C', text: '', formula: '[2; +\\infty) \\setminus \\{5\\}' },
          { id: 'd', label: 'D', text: '', formula: '[2; 5)' },
        ],
        hint: 'Kết hợp điều kiện biểu thức trong căn không âm và mẫu số khác 0.',
        correctOptionId: 'c',
        explanation: 'Điều kiện: 2x − 4 ≥ 0 và x − 5 ≠ 0 ⇔ x ≥ 2 và x ≠ 5. Do đó D = [2; +∞) \\ {5}.',
      },
      {
        id: 'm10_l3_q6',
        topicTag: 'xac_dinh_parabol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho Parabol (P): y = ax² + bx + 2 đi qua điểm A(1; −1) và có trục đối xứng là đường thẳng x = 2. Phương trình của (P) là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y = x^2 - 4x + 2' },
          { id: 'b', label: 'B', text: '', formula: 'y = -x^2 + 4x + 2' },
          { id: 'c', label: 'C', text: '', formula: 'y = 2x^2 - 8x + 2' },
          { id: 'd', label: 'D', text: '', formula: 'y = x^2 + 4x + 2' },
        ],
        hint: 'Lập hệ 2 phương trình cho a, b từ điều kiện A ∈ (P) và −b/(2a) = 2.',
        correctOptionId: 'a',
        explanation: 'Từ A(1; −1) ∈ (P) ⇒ a + b + 2 = −1 ⇔ a + b = −3. Từ trục đối xứng x = 2 ⇒ −b/(2a) = 2 ⇔ b = −4a. Thay vào được −3a = −3 ⇒ a = 1, b = −4. Vậy y = x² − 4x + 2.',
      },
      {
        id: 'm10_l3_q7',
        topicTag: 'gtln_gtnn_parabol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tìm giá trị lớn nhất M và giá trị nhỏ nhất m của hàm số y = x² − 4x + 3 trên đoạn [0; 3].',
        options: [
          { id: 'a', label: 'A', text: 'M = 3, m = 0' },
          { id: 'b', label: 'B', text: 'M = 3, m = −1' },
          { id: 'c', label: 'C', text: 'M = 0, m = −1' },
          { id: 'd', label: 'D', text: 'M = 4, m = −1' },
        ],
        hint: 'Kiểm tra hoành độ đỉnh x_I = 2 có thuộc [0; 3] không rồi so sánh y(0), y(2), y(3).',
        correctOptionId: 'b',
        explanation: 'Hoành độ đỉnh x_I = 2 ∈ [0; 3]. Ta tính y(0) = 3, y(2) = −1, y(3) = 0. Do đó M = 3 và m = −1.',
      },
      {
        id: 'm10_l3_q8',
        topicTag: 'tap_gia_tri',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tập giá trị của hàm số y = −x² + 2x + 4 là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '[5; +\\infty)' },
          { id: 'b', label: 'B', text: '', formula: '(-\\infty; 5]' },
          { id: 'c', label: 'C', text: '', formula: '(-\\infty; 4]' },
          { id: 'd', label: 'D', text: '', formula: '(-\\infty; 1]' },
        ],
        hint: 'Với a < 0, tập giá trị là (−∞; y_I].',
        correctOptionId: 'b',
        explanation: 'Ta có a = −1 < 0, x_I = 1 ⇒ y_I = −1 + 2 + 4 = 5. Vì bề lõm quay xuống nên y ≤ 5 với mọi x ∈ ℝ; tập giá trị là (−∞; 5].',
      },
      {
        id: 'm10_l3_q9',
        topicTag: 'toi_uu_doanh_thu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Một cửa hàng bán một loại sản phẩm với giá 50 nghìn đồng/chiếc thì mỗi ngày bán được 100 chiếc. Biết rằng cứ tăng giá bán thêm 1 nghìn đồng/chiếc thì số lượng bán ra mỗi ngày giảm 1 chiếc. Để doanh thu mỗi ngày đạt lớn nhất, cửa hàng nên bán với giá bao nhiêu?',
        options: [
          { id: 'a', label: 'A', text: '65 nghìn đồng' },
          { id: 'b', label: 'B', text: '70 nghìn đồng' },
          { id: 'c', label: 'C', text: '75 nghìn đồng' },
          { id: 'd', label: 'D', text: '80 nghìn đồng' },
        ],
        hint: 'Gọi x (nghìn đồng) là mức tăng giá, lập hàm doanh thu R(x) = (50 + x)(100 − x).',
        correctOptionId: 'c',
        explanation: 'Gọi x là số nghìn đồng tăng thêm (0 ≤ x < 100). Doanh thu R(x) = (50 + x)(100 − x) = −x² + 50x + 5000. Đỉnh Parabol tại x = −50/(−2) = 25. Vậy giá bán tối ưu là 50 + 25 = 75 nghìn đồng.',
      },
      {
        id: 'm10_l3_q10',
        topicTag: 'tuong_giao_parabol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm giá trị của tham số m để đường thẳng d: y = 2x + m cắt Parabol (P): y = x² − 2x + 3 tại hai điểm phân biệt A, B thỏa mãn x_A² + x_B² = 10.',
        options: [
          { id: 'a', label: 'A', text: 'm = 0' },
          { id: 'b', label: 'B', text: 'm = 1' },
          { id: 'c', label: 'C', text: 'm = −1' },
          { id: 'd', label: 'D', text: 'm = 2' },
        ],
        hint: 'Lập phương trình hoành độ giao điểm rồi dùng định lý Vi-ét biến đổi x_A² + x_B² = (x_A + x_B)² − 2x_A x_B.',
        correctOptionId: 'a',
        explanation: 'Phương trình hoành độ giao điểm: x² − 4x + 3 − m = 0. Điều kiện có 2 nghiệm phân biệt: Δ\' = 4 − (3 − m) = m + 1 > 0 ⇔ m > −1. Theo Vi-ét: x_A + x_B = 4, x_A x_B = 3 − m. Ta có (x_A + x_B)² − 2x_A x_B = 16 − 2(3 − m) = 10 + 2m = 10 ⇔ m = 0 (thỏa mãn m > −1).',
      },
    ],
  },

  // BÀI 4
  {
    id: 'math10_l4',
    grade: 10,
    semester: 1,
    chapterTitle: 'Chuyên đề Đại số',
    lessonNumber: 4,
    title: 'Hệ phương trình bậc nhất ba ẩn và Phương pháp Gauss',
    estimatedMins: 22,
    rewardXp: 55,
    rewardGold: 25,
    objectives: [
      'Nhận diện hệ phương trình bậc nhất ba ẩn và kiểm tra nghiệm là bộ ba số (x₀; y₀; z₀).',
      'Thành thạo phương pháp Gauss đưa hệ phương trình về dạng tam giác để tìm nghiệm.',
      'Biện luận số nghiệm và mô hình hóa bài toán thực tế bằng hệ phương trình bậc nhất ba ẩn.',
    ],
    markdownContent: `## I. Khái niệm Hệ phương trình bậc nhất ba ẩn
- **Hệ phương trình bậc nhất ba ẩn** $x, y, z$ có dạng tổng quát:

$$\\begin{cases} a_1 x + b_1 y + c_1 z = d_1 \\\\ a_2 x + b_2 y + c_2 z = d_2 \\\\ a_3 x + b_3 y + c_3 z = d_3 \\end{cases}$$

  trong đó các hệ số của mỗi phương trình không đồng thời bằng $0$.
- Bộ ba số $(x_0; y_0; z_0)$ là một **nghiệm** của hệ nếu khi thay $x = x_0, y = y_0, z = z_0$ vào cả ba phương trình đều thu được các đẳng thức đúng.

## II. Phương pháp Gauss (Khử dần ẩn số)
Mục tiêu của phương pháp Gauss là sử dụng các **phép biến đổi tương đương** để đưa hệ về **dạng tam giác** rồi giải ngược từ dưới lên:
1. Đổi chỗ hai phương trình bất kỳ trong hệ.
2. Nhân (hoặc chia) hai vế của một phương trình với một số thực **khác $0$**.
3. Cộng (hoặc trừ) vào một phương trình một bội số của phương trình khác trong hệ.

Sau khi khử ẩn $x$ ở phương trình (2), (3) và khử ẩn $y$ ở phương trình (3), ta thu được hệ dạng tam giác:
$$\\begin{cases} a_1 x + b_1 y + c_1 z = d_1 \\\\ b'_2 y + c'_2 z = d'_2 \\\\ c''_3 z = d''_3 \\end{cases}$$
- Nếu $c''_3 \\neq 0$ (và $a_1, b'_2 \\neq 0$): hệ có **nghiệm duy nhất**.
- Nếu $c''_3 = 0$ và $d''_3 \\neq 0$: phương trình $0z = d''_3$ vô lý $\\Rightarrow$ hệ **vô nghiệm**.
- Nếu $c''_3 = 0$ và $d''_3 = 0$: phương trình cuối luôn đúng $\\Rightarrow$ hệ có **vô số nghiệm** (phụ thuộc tham số).

## III. Ứng dụng giải bài toán thực tế và Toán học
Hệ phương trình bậc nhất ba ẩn được dùng để:
- Tìm đa thức bậc hai $y = ax^2 + bx + c$ đi qua 3 điểm không thẳng hàng.
- Giải các bài toán kinh tế (phân bổ vốn, cơ cấu hàng hóa), vật lý (mạch điện), hóa học (pha trộn dung dịch), và bài toán năng suất chung.

> **Lưu ý lỗi sai thường gặp:** Khi cộng/trừ phương trình để khử ẩn, học sinh hay quên nhân **vế phải** của phương trình với cùng hệ số. Ngoài ra, tuyệt đối không nhân hai vế của một phương trình với $0$.`,
    examples: [
      {
        id: 'ex_m10_4_1',
        title: 'Ví dụ 1: Giải hệ phương trình bậc nhất ba ẩn bằng phương pháp Gauss',
        problemMd: 'Giải hệ phương trình:\n$$\\begin{cases} x + y + z = 6 \\quad (1) \\\\ 2x - y + z = 3 \\quad (2) \\\\ x + 2y - z = 2 \\quad (3) \\end{cases}$$',
        solutionMd: `1. Khử $x$ ở $(2)$ và $(3)$: lấy $(2) - 2\\cdot(1)$ và $(3) - (1)$:
$$\\begin{cases} x + y + z = 6 \\\\ -3y - z = -9 \\\\ y - 2z = -4 \\end{cases}$$
2. Khử $y$ ở phương trình cuối: lấy $3\\cdot(3') + (2')$ ta được $-7z = -21 \\implies z = 3$.
3. Thế ngược lên: $y = 2z - 4 = 2(3) - 4 = 2$; và $x = 6 - y - z = 6 - 2 - 3 = 1$.
4. Vậy hệ có nghiệm duy nhất $(x; y; z) = (1; 2; 3)$.`,
      },
      {
        id: 'ex_m10_4_2',
        title: 'Ví dụ 2: Nhận diện hệ vô nghiệm bằng phương pháp Gauss',
        problemMd: 'Giải hệ phương trình:\n$$\\begin{cases} x + y - z = 2 \\quad (1) \\\\ 2x + 3y + z = 5 \\quad (2) \\\\ 3x + 4y = 10 \\quad (3) \\end{cases}$$',
        solutionMd: `1. Khử $x$: lấy $(2) - 2(1)$ và $(3) - 3(1)$:
$$\\begin{cases} x + y - z = 2 \\\\ y + 3z = 1 \\\\ y + 3z = 4 \\end{cases}$$
2. Trừ hai phương trình cuối cho nhau ta thu được $0y + 0z = 3$ (vô lý).
3. Kết luận: Hệ phương trình **vô nghiệm**.`,
      },
      {
        id: 'ex_m10_4_3',
        title: 'Ví dụ 3: Bài toán lập hệ tìm cơ cấu hàng hóa',
        problemMd: 'Một cửa hàng bán 3 loại trái cây: cam ($30$ nghìn/kg), táo ($50$ nghìn/kg) và nho ($80$ nghìn/kg). Tổng khối lượng bán trong buổi sáng là $12\\text{ kg}$, tổng doanh thu là $600$ nghìn đồng, và số kg cam bằng tổng số kg táo và nho. Tính số kg mỗi loại.',
        solutionMd: `Gọi $x, y, z$ lần lượt là số kg cam, táo, nho ($x, y, z \\ge 0$). Ta có hệ:
$$\\begin{cases} x + y + z = 12 \\\\ 30x + 50y + 80z = 600 \\\\ x - y - z = 0 \\end{cases}$$
1. Cộng phương trình (1) và (3): $2x = 12 \\implies x = 6$.
2. Thay $x = 6$ vào (1) và (2) (đã chia $10$): $y + z = 6$ và $5y + 8z = 60 - 18 = 42$.
3. Khử $y$: $(5y + 8z) - 5(y + z) = 42 - 30 \\implies 3z = 12 \\implies z = 4$, suy ra $y = 2$.
4. Kết luận: Cửa hàng đã bán $6\\text{ kg}$ cam, $2\\text{ kg}$ táo và $4\\text{ kg}$ nho.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l4_q1',
        topicTag: 'khai_niem_he_3_an',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong các hệ phương trình sau, hệ nào là hệ phương trình bậc nhất ba ẩn?',
        options: [
          { id: 'a', label: 'A', text: 'x + y + z = 1;  2x − y + 3z = 4;  x + 2z = 5' },
          { id: 'b', label: 'B', text: 'x² + y + z = 1;  x − y + z = 2;  2x + y − z = 0' },
          { id: 'c', label: 'C', text: 'xy + z = 3;  x + y + z = 4;  x − 2y + z = 1' },
          { id: 'd', label: 'D', text: '1/x + y + z = 2;  x + y − z = 1;  3x − y + 2z = 0' },
        ],
        hint: 'Mỗi phương trình chỉ chứa bậc nhất của x, y, z và không có tích hai ẩn hay ẩn ở mẫu.',
        correctOptionId: 'a',
        explanation: 'Hệ B có x², hệ C có tích xy, hệ D có 1/x. Chỉ có hệ A gồm ba phương trình bậc nhất theo ba ẩn x, y, z.',
      },
      {
        id: 'm10_l4_q2',
        topicTag: 'kiem_tra_nghiem',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Bộ ba số (x; y; z) nào sau đây là nghiệm của hệ phương trình?',
        formula: '\\begin{cases} x + y + z = 6 \\\\ x - y + z = 2 \\\\ x + y - z = 0 \\end{cases}',
        options: [
          { id: 'a', label: 'A', text: '(1; 2; 3)' },
          { id: 'b', label: 'B', text: '(2; 1; 3)' },
          { id: 'c', label: 'C', text: '(3; 2; 1)' },
          { id: 'd', label: 'D', text: '(1; 3; 2)' },
        ],
        hint: 'Trừ phương trình (1) cho (2) để tìm y; trừ (1) cho (3) để tìm z.',
        correctOptionId: 'a',
        explanation: 'Lấy (1) − (2) ⇒ 2y = 4 ⇒ y = 2. Lấy (1) − (3) ⇒ 2z = 6 ⇒ z = 3. Suy ra x = 6 − 2 − 3 = 1. Nghiệm là (1; 2; 3).',
      },
      {
        id: 'm10_l4_q3',
        topicTag: 'he_dang_tam_giac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Giải hệ phương trình dạng tam giác sau:',
        formula: '\\begin{cases} x + 2y - z = 5 \\\\ y + z = 4 \\\\ 2z = 6 \\end{cases}',
        options: [
          { id: 'a', label: 'A', text: '(6; 1; 3)' },
          { id: 'b', label: 'B', text: '(4; 1; 3)' },
          { id: 'c', label: 'C', text: '(6; 2; 3)' },
          { id: 'd', label: 'D', text: '(5; 1; 3)' },
        ],
        hint: 'Giải ngược từ phương trình cuối lên: tìm z trước, rồi y, cuối cùng là x.',
        correctOptionId: 'a',
        explanation: 'Từ 2z = 6 ⇒ z = 3. Thay vào y + z = 4 ⇒ y = 1. Thay vào phương trình đầu: x + 2(1) − 3 = 5 ⇒ x = 6. Vậy nghiệm là (6; 1; 3).',
      },
      {
        id: 'm10_l4_q4',
        topicTag: 'phep_bien_doi_gauss',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong phương pháp Gauss, phép biến đổi nào sau đây KHÔNG phải là phép biến đổi tương đương của hệ phương trình?',
        options: [
          { id: 'a', label: 'A', text: 'Đổi chỗ phương trình thứ nhất và phương trình thứ ba.' },
          { id: 'b', label: 'B', text: 'Nhân hai vế của phương trình thứ hai với −3.' },
          { id: 'c', label: 'C', text: 'Nhân hai vế của phương trình thứ nhất với 0.' },
          { id: 'd', label: 'D', text: 'Cộng 2 lần phương trình thứ nhất vào phương trình thứ hai.' },
        ],
        hint: 'Phép nhân hai vế với một số chỉ giữ tương đương khi số đó khác 0.',
        correctOptionId: 'c',
        explanation: 'Nhân một phương trình với 0 sẽ biến nó thành 0 = 0, làm mất thông tin ràng buộc và không tương đương với hệ ban đầu.',
      },
      {
        id: 'm10_l4_q5',
        topicTag: 'giai_he_gauss',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Gọi (x₀; y₀; z₀) là nghiệm của hệ phương trình sau. Tính giá trị biểu thức P = x₀ + 2y₀ + 3z₀.',
        formula: '\\begin{cases} x + y + z = 6 \\\\ 2x - y + z = 3 \\\\ x + 2y - z = 2 \\end{cases}',
        options: [
          { id: 'a', label: 'A', text: '12' },
          { id: 'b', label: 'B', text: '14' },
          { id: 'c', label: 'C', text: '16' },
          { id: 'd', label: 'D', text: '10' },
        ],
        hint: 'Khử ẩn x ở hai phương trình dưới rồi giải hệ hai ẩn y, z.',
        correctOptionId: 'b',
        explanation: 'Khử x: (2) − 2(1) ⇒ −3y − z = −9; (3) − (1) ⇒ y − 2z = −4. Giải được z₀ = 3, y₀ = 2, x₀ = 1. Do đó P = 1 + 2(2) + 3(3) = 14.',
      },
      {
        id: 'm10_l4_q6',
        topicTag: 'giai_he_gauss',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Gọi (x; y; z) là nghiệm duy nhất của hệ phương trình dưới đây. Tính tích S = x · y · z.',
        formula: '\\begin{cases} x + 2y + z = 3 \\\\ 2x - y + z = 8 \\\\ x + y - 2z = -5 \\end{cases}',
        options: [
          { id: 'a', label: 'A', text: '6' },
          { id: 'b', label: 'B', text: '−6' },
          { id: 'c', label: 'C', text: '−12' },
          { id: 'd', label: 'D', text: '12' },
        ],
        hint: 'Lấy (2) − 2(1) và (3) − (1) để khử ẩn x.',
        correctOptionId: 'b',
        explanation: 'Khử x: (2) − 2(1) ⇒ −5y − z = 2; (3) − (1) ⇒ −y − 3z = −8. Nhân phương trình sau với 5 rồi trừ cho phương trình trước: −14z = −42 ⇒ z = 3. Suy ra y = −1 và x = 2. Vậy S = 2·(−1)·3 = −6.',
      },
      {
        id: 'm10_l4_q7',
        topicTag: 'ung_dung_parabol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Parabol y = ax² + bx + c đi qua ba điểm A(0; 2), B(1; 1) và C(−1; 7). Phương trình của Parabol đó là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y = 2x^2 - 3x + 2' },
          { id: 'b', label: 'B', text: '', formula: 'y = 2x^2 + 3x + 2' },
          { id: 'c', label: 'C', text: '', formula: 'y = -2x^2 - 3x + 2' },
          { id: 'd', label: 'D', text: '', formula: 'y = 3x^2 - 4x + 2' },
        ],
        hint: 'Thay tọa độ từng điểm vào y = ax² + bx + c để lập hệ 3 phương trình theo a, b, c.',
        correctOptionId: 'a',
        explanation: 'Từ A(0; 2) ⇒ c = 2. Từ B(1; 1) ⇒ a + b = −1. Từ C(−1; 7) ⇒ a − b = 5. Cộng hai phương trình được 2a = 4 ⇒ a = 2, b = −3. Vậy y = 2x² − 3x + 2.',
      },
      {
        id: 'm10_l4_q8',
        topicTag: 'bai_toan_thuc_te',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Một học sinh mua tổng cộng 10 quyển vở gồm 3 loại A, B, C với giá lần lượt 8 nghìn, 10 nghìn và 15 nghìn đồng/quyển. Tổng số tiền phải trả là 105 nghìn đồng và số vở loại A bằng tổng số vở hai loại B, C. Hỏi học sinh đó đã mua bao nhiêu quyển vở loại C?',
        options: [
          { id: 'a', label: 'A', text: '2' },
          { id: 'b', label: 'B', text: '3' },
          { id: 'c', label: 'C', text: '4' },
          { id: 'd', label: 'D', text: '5' },
        ],
        hint: 'Lập hệ: x + y + z = 10, 8x + 10y + 15z = 105, và x − y − z = 0.',
        correctOptionId: 'b',
        explanation: 'Cộng (1) và (3): 2x = 10 ⇒ x = 5. Khi đó y + z = 5 và 10y + 15z = 105 − 40 = 65 ⇔ 2y + 3z = 13. Trừ 2(y + z) = 10 thu được z = 3 (quyển vở loại C).',
      },
      {
        id: 'm10_l4_q9',
        topicTag: 'bien_luan_he_3_an',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm giá trị của tham số m để hệ phương trình sau có VÔ SỐ NGHIỆM:',
        formula: '\\begin{cases} x + y + z = 3 \\\\ x + 2y + 3z = 6 \\\\ 2x + 3y + mz = 9 \\end{cases}',
        options: [
          { id: 'a', label: 'A', text: 'm = 2' },
          { id: 'b', label: 'B', text: 'm = 3' },
          { id: 'c', label: 'C', text: 'm = 4' },
          { id: 'd', label: 'D', text: 'm = 5' },
        ],
        hint: 'Khử x từ phương trình (2) và (3), sau đó tiếp tục khử y ở phương trình (3).',
        correctOptionId: 'c',
        explanation: 'Lấy (2) − (1) ⇒ y + 2z = 3. Lấy (3) − 2(1) ⇒ y + (m − 2)z = 3. Trừ hai phương trình này cho nhau được (m − 4)z = 0. Hệ có vô số nghiệm khi và chỉ khi m − 4 = 0 ⇔ m = 4.',
      },
      {
        id: 'm10_l4_q10',
        topicTag: 'ung_dung_nang_suat',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Ba vòi nước A, B, C cùng chảy vào một bể cạn thì sau 2 giờ đầy bể. Nếu chỉ mở vòi A và B thì sau 3 giờ đầy bể; nếu chỉ mở vòi B và C thì sau 4 giờ đầy bể. Hỏi nếu mở riêng vòi B thì sau bao lâu đầy bể?',
        options: [
          { id: 'a', label: 'A', text: '6 giờ' },
          { id: 'b', label: 'B', text: '8 giờ' },
          { id: 'c', label: 'C', text: '10 giờ' },
          { id: 'd', label: 'D', text: '12 giờ' },
        ],
        hint: 'Đặt u, v, w là phần bể mỗi vòi A, B, C chảy được trong 1 giờ.',
        correctOptionId: 'd',
        explanation: 'Ta có hệ: u + v + w = 1/2; u + v = 1/3; v + w = 1/4. Từ hai phương trình đầu suy ra w = 1/2 − 1/3 = 1/6. Thay vào v + w = 1/4 ⇒ v = 1/4 − 1/6 = 1/12. Vậy vòi B chảy riêng mất 12 giờ đầy bể.',
      },
    ],
  },

  // BÀI 5
  {
    id: 'math10_l5',
    grade: 10,
    semester: 1,
    chapterTitle: 'Chương IV: Vectơ và Hệ thức lượng',
    lessonNumber: 5,
    title: 'Giá trị lượng giác góc 0°–180°, Tọa độ Vectơ và Tích vô hướng',
    estimatedMins: 26,
    rewardXp: 65,
    rewardGold: 30,
    objectives: [
      'Xác định giá trị lượng giác của góc từ 0° đến 180° và áp dụng các hệ thức lượng giác cơ bản.',
      'Thực hiện các phép toán vectơ, biểu diễn tọa độ vectơ, trung điểm đoạn thẳng và trọng tâm tam giác trong Oxy.',
      'Tính tích vô hướng, độ dài, góc giữa hai vectơ và vận dụng điều kiện vuông góc giải bài toán hình học.',
    ],
    markdownContent: `## I. Giá trị lượng giác của góc từ $0^\\circ$ đến $180^\\circ$
Trên nửa đường tròn đơn vị tâm $O$ bán kính $1$, điểm $M(x_0; y_0)$ ứng với góc $\\alpha = \\widehat{xOM}$ ($0^\\circ \\le \\alpha \\le 180^\\circ$) xác định:
- $\\sin\\alpha = y_0 \\ge 0$, $\\quad \\cos\\alpha = x_0$, $\\quad \\tan\\alpha = \\frac{y_0}{x_0}$ ($\\alpha \\neq 90^\\circ$), $\\quad \\cot\\alpha = \\frac{x_0}{y_0}$ ($0^\\circ < \\alpha < 180^\\circ$).
- **Góc bù nhau ($\\alpha$ và $180^\\circ - \\alpha$):** $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$, còn $\\cos, \\tan, \\cot$ **đổi dấu** (ví dụ $\\cos 120^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}$).
- **Hệ thức cơ bản:** $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $\\quad 1 + \\tan^2\\alpha = \\frac{1}{\\cos^2\\alpha}$; $\\quad \\tan\\alpha \\cdot \\cot\\alpha = 1$.

## II. Vectơ, Các phép toán và Tọa độ trong mặt phẳng $Oxy$
- **Quy tắc hình học:** Quy tắc ba điểm $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$; quy tắc hiệu $\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}$; quy tắc hình bình hành.
- **Biểu diễn tọa độ:** $\\vec{u} = x\\vec{i} + y\\vec{j} \\iff \\vec{u} = (x; y)$. Với $A(x_A; y_A), B(x_B; y_B), C(x_C; y_C)$:
  - $\\overrightarrow{AB} = (x_B - x_A; \\; y_B - y_A)$, độ dài $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$.
  - Trung điểm $M$ của $AB$: $M\\left(\\frac{x_A + x_B}{2}; \\; \\frac{y_A + y_B}{2}\\right)$.
  - Trọng tâm $G$ của $\\triangle ABC$: $G\\left(\\frac{x_A + x_B + x_C}{3}; \\; \\frac{y_A + y_B + y_C}{3}\\right)$.
  - Hai vectơ $\\vec{a} = (a_1; a_2)$ và $\\vec{b} = (b_1; b_2)$ **cùng phương** $\\iff a_1 b_2 - a_2 b_1 = 0$.

## III. Tích vô hướng của hai vectơ và Ứng dụng
- **Định nghĩa:** $\\vec{a} \\cdot \\vec{b} = |\\vec{a}| \\cdot |\\vec{b}| \\cdot \\cos(\\vec{a}, \\vec{b})$.
- **Biểu thức tọa độ:** với $\\vec{a} = (a_1; a_2)$ và $\\vec{b} = (b_1; b_2)$:

$$\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2, \\qquad \\cos(\\vec{a}, \\vec{b}) = \\frac{a_1 b_1 + a_2 b_2}{\\sqrt{a_1^2 + a_2^2} \\cdot \\sqrt{b_1^2 + b_2^2}}$$

- **Điều kiện vuông góc:** $\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0 \\iff a_1 b_1 + a_2 b_2 = 0$.

> **Lưu ý lỗi sai thường gặp:** Với góc tù ($90^\\circ < \\alpha < 180^\\circ$), giá trị $\\cos\\alpha, \\tan\\alpha, \\cot\\alpha$ đều mang **dấu âm**, chỉ riêng $\\sin\\alpha > 0$. Ngoài ra, khi xác định góc giữa hai vectơ hình học (như $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$), phải đưa chúng về **cùng điểm gốc** trước khi đo góc.`,
    examples: [
      {
        id: 'ex_m10_5_1',
        title: 'Ví dụ 1: Tính các giá trị lượng giác của góc tù',
        problemMd: 'Cho góc tù $\\alpha$ ($90^\\circ < \\alpha < 180^\\circ$) thỏa mãn $\\sin\\alpha = \\frac{5}{13}$. Tính $\\cos\\alpha$ và $\\tan\\alpha$.',
        solutionMd: `1. Ta có $\\cos^2\\alpha = 1 - \\sin^2\\alpha = 1 - \\frac{25}{169} = \\frac{144}{169}$.
2. Vì $90^\\circ < \\alpha < 180^\\circ$ nên $\\cos\\alpha < 0$, suy ra $\\cos\\alpha = -\\frac{12}{13}$.
3. Do đó $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = \\frac{5/13}{-12/13} = -\\frac{5}{12}$.`,
      },
      {
        id: 'ex_m10_5_2',
        title: 'Ví dụ 2: Kiểm tra tam giác vuông bằng tích vô hướng',
        problemMd: 'Trong mặt phẳng $Oxy$, cho $A(1; 1), B(4; 2), C(2; 4)$. Tính $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ và $\\cos A$.',
        solutionMd: `1. Tính tọa độ các vectơ: $\\overrightarrow{AB} = (3; 1)$ và $\\overrightarrow{AC} = (1; 3)$.
2. Tích vô hướng: $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 3 \\cdot 1 + 1 \\cdot 3 = 6$.
3. Độ dài: $AB = \\sqrt{3^2 + 1^2} = \\sqrt{10}$, $AC = \\sqrt{1^2 + 3^2} = \\sqrt{10}$.
4. Vậy $\\cos A = \\cos(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\frac{6}{\\sqrt{10} \\cdot \\sqrt{10}} = \\frac{3}{5}$.`,
      },
      {
        id: 'ex_m10_5_3',
        title: 'Ví dụ 3: Tìm điểm thỏa mãn điều kiện hình bình hành',
        problemMd: 'Cho ba điểm $A(1; -2), B(3; 1), C(0; 4)$. Tìm tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành.',
        solutionMd: `Tứ giác $ABCD$ là hình bình hành $\\iff \\overrightarrow{AB} = \\overrightarrow{DC}$.
- Ta có $\\overrightarrow{AB} = (3 - 1; 1 - (-2)) = (2; 3)$ và $\\overrightarrow{DC} = (-x_D; 4 - y_D)$.
- Đồng nhất tọa độ:
$$\\begin{cases} -x_D = 2 \\\\ 4 - y_D = 3 \\end{cases} \\iff \\begin{cases} x_D = -2 \\\\ y_D = 1 \\end{cases}$$
Vậy $D(-2; 1)$.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l5_q1',
        topicTag: 'gia_tri_luong_giac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Giá trị của cos 120° bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{2}' },
          { id: 'b', label: 'B', text: '', formula: '-\\frac{1}{2}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{\\sqrt{3}}{2}' },
          { id: 'd', label: 'D', text: '', formula: '-\\frac{\\sqrt{3}}{2}' },
        ],
        hint: 'Hai góc bù nhau 120° và 60° có cosin đối nhau.',
        correctOptionId: 'b',
        explanation: 'Vì 120° và 60° là hai góc bù nhau nên cos 120° = −cos 60° = −1/2.',
      },
      {
        id: 'm10_l5_q2',
        topicTag: 'toa_do_vecto',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trong hệ trục Oxy, cho hai vectơ a = (2; −3) và b = (−1; 4). Tọa độ của vectơ a + b là:',
        options: [
          { id: 'a', label: 'A', text: '(1; 1)' },
          { id: 'b', label: 'B', text: '(3; −7)' },
          { id: 'c', label: 'C', text: '(1; −7)' },
          { id: 'd', label: 'D', text: '(−2; −12)' },
        ],
        hint: 'Cộng từng tọa độ tương ứng: (a₁ + b₁; a₂ + b₂).',
        correctOptionId: 'a',
        explanation: 'Ta có a + b = (2 + (−1); −3 + 4) = (1; 1).',
      },
      {
        id: 'm10_l5_q3',
        topicTag: 'trung_diem',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hai điểm A(2; −4) và B(6; 8). Tọa độ trung điểm M của đoạn thẳng AB là:',
        options: [
          { id: 'a', label: 'A', text: 'M(4; 2)' },
          { id: 'b', label: 'B', text: 'M(8; 4)' },
          { id: 'c', label: 'C', text: 'M(2; 6)' },
          { id: 'd', label: 'D', text: 'M(4; 6)' },
        ],
        hint: 'Tọa độ trung điểm là trung bình cộng tọa độ hai đầu mút.',
        correctOptionId: 'a',
        explanation: 'x_M = (2 + 6)/2 = 4 và y_M = (−4 + 8)/2 = 2. Vậy M(4; 2).',
      },
      {
        id: 'm10_l5_q4',
        topicTag: 'tich_vo_huong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Cho hai vectơ u = (3; −2) và v = (4; 5). Tích vô hướng u · v bằng:',
        options: [
          { id: 'a', label: 'A', text: '22' },
          { id: 'b', label: 'B', text: '2' },
          { id: 'c', label: 'C', text: '−2' },
          { id: 'd', label: 'D', text: '7' },
        ],
        hint: 'Áp dụng công thức u · v = u₁v₁ + u₂v₂.',
        correctOptionId: 'b',
        explanation: 'u · v = 3·4 + (−2)·5 = 12 − 10 = 2.',
      },
      {
        id: 'm10_l5_q5',
        topicTag: 'he_thuc_luong_giac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho 90° < α < 180° và sin α = 3/5. Giá trị của cos α bằng:',
        formula: '\\sin\\alpha = \\frac{3}{5}, \\quad 90^\\circ < \\alpha < 180^\\circ \\implies \\cos\\alpha = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{4}{5}' },
          { id: 'b', label: 'B', text: '', formula: '-\\frac{4}{5}' },
          { id: 'c', label: 'C', text: '', formula: '-\\frac{3}{4}' },
          { id: 'd', label: 'D', text: '', formula: '-\\frac{2}{5}' },
        ],
        hint: 'Dùng sin²α + cos²α = 1 và chú ý dấu của cos α khi α là góc tù.',
        correctOptionId: 'b',
        explanation: 'Ta có cos²α = 1 − (3/5)² = 16/25. Vì 90° < α < 180° nên cos α < 0, suy ra cos α = −4/5.',
      },
      {
        id: 'm10_l5_q6',
        topicTag: 'trong_tam_tam_giac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Trong Oxy, cho tam giác ABC với A(1; 2), B(4; −1), C(1; 5). Tọa độ trọng tâm G của tam giác ABC là:',
        options: [
          { id: 'a', label: 'A', text: 'G(2; 2)' },
          { id: 'b', label: 'B', text: 'G(3; 2)' },
          { id: 'c', label: 'C', text: 'G(2; 3)' },
          { id: 'd', label: 'D', text: 'G(6; 6)' },
        ],
        hint: 'Trọng tâm G có tọa độ là trung bình cộng tọa độ 3 đỉnh A, B, C.',
        correctOptionId: 'a',
        explanation: 'x_G = (1 + 4 + 1)/3 = 2 và y_G = (2 − 1 + 5)/3 = 2. Vậy G(2; 2).',
      },
      {
        id: 'm10_l5_q7',
        topicTag: 'goc_giua_hai_vecto',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tính góc giữa hai vectơ a = (1; 3) và b = (2; 1).',
        options: [
          { id: 'a', label: 'A', text: '30°' },
          { id: 'b', label: 'B', text: '45°' },
          { id: 'c', label: 'C', text: '60°' },
          { id: 'd', label: 'D', text: '135°' },
        ],
        hint: 'Tính cos(a, b) = (a · b) / (|a| · |b|).',
        correctOptionId: 'b',
        explanation: 'a · b = 1·2 + 3·1 = 5; |a| = √10; |b| = √5. Suy ra cos(a, b) = 5/√50 = 1/√2 = √2/2, nên góc giữa hai vectơ là 45°.',
      },
      {
        id: 'm10_l5_q8',
        topicTag: 'vecto_vuong_goc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tìm tham số m để hai vectơ u = (m; 2) và v = (3; −6) vuông góc với nhau.',
        options: [
          { id: 'a', label: 'A', text: 'm = −4' },
          { id: 'b', label: 'B', text: 'm = 4' },
          { id: 'c', label: 'C', text: 'm = −1' },
          { id: 'd', label: 'D', text: 'm = 2' },
        ],
        hint: 'Hai vectơ vuông góc khi và chỉ khi tích vô hướng của chúng bằng 0.',
        correctOptionId: 'b',
        explanation: 'u ⊥ v ⇔ u · v = 0 ⇔ 3m + 2·(−6) = 0 ⇔ 3m = 12 ⇔ m = 4.',
      },
      {
        id: 'm10_l5_q9',
        topicTag: 'do_dai_tich_vo_huong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho hai vectơ a và b thỏa mãn |a| = 3, |b| = 4 và góc (a, b) = 120°. Tính độ dài |a + 2b|.',
        formula: '|\\vec{a}| = 3, \\quad |\\vec{b}| = 4, \\quad (\\vec{a}, \\vec{b}) = 120^\\circ \\implies |\\vec{a} + 2\\vec{b}| = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '5' },
          { id: 'b', label: 'B', text: '7' },
          { id: 'c', label: 'C', text: '', formula: '\\sqrt{61}' },
          { id: 'd', label: 'D', text: '9' },
        ],
        hint: 'Bình phương vô hướng: |a + 2b|² = |a|² + 4(a · b) + 4|b|².',
        correctOptionId: 'b',
        explanation: 'Ta có a · b = 3·4·cos 120° = 12·(−1/2) = −6. Do đó |a + 2b|² = 3² + 4(−6) + 4·4² = 9 − 24 + 64 = 49. Vậy |a + 2b| = 7.',
      },
      {
        id: 'm10_l5_q10',
        topicTag: 'tam_giac_vuong_oxy',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Trong mặt phẳng Oxy, cho A(1; 2) và B(2; −3). Điểm M nằm trên trục hoành Ox có hoành độ dương sao cho tam giác MAB vuông tại M có tọa độ là:',
        options: [
          { id: 'a', label: 'A', text: 'M(2; 0)' },
          { id: 'b', label: 'B', text: 'M(3; 0)' },
          { id: 'c', label: 'C', text: 'M(4; 0)' },
          { id: 'd', label: 'D', text: 'M(5; 0)' },
        ],
        hint: 'Đặt M(x; 0) rồi giải phương trình tích vô hướng MA · MB = 0.',
        correctOptionId: 'c',
        explanation: 'Đặt M(x; 0) với x > 0. Ta có MA = (1 − x; 2) và MB = (2 − x; −3). Tam giác MAB vuông tại M ⇔ (1 − x)(2 − x) + 2(−3) = 0 ⇔ x² − 3x − 4 = 0 ⇔ x = 4 hoặc x = −1. Vì x > 0 nên M(4; 0).',
      },
    ],
  },

  // ==================== HỌC KỲ 2 ====================
  // BÀI 6
  {
    id: 'math10_l6',
    grade: 10,
    semester: 2,
    chapterTitle: 'Chương VI: Tam thức bậc hai',
    lessonNumber: 6,
    title: 'Dấu Tam thức bậc hai, Bất phương trình và Phương trình quy về bậc hai',
    estimatedMins: 24,
    rewardXp: 60,
    rewardGold: 30,
    objectives: [
      'Nắm vững định lý về dấu của tam thức bậc hai theo biệt thức Δ và hệ số a.',
      'Giải thành thạo bất phương trình bậc hai một ẩn và bài toán tìm tham số để tam thức luôn dương/âm.',
      'Giải chính xác hai dạng phương trình chứa căn thức quy về phương trình bậc hai.',
    ],
    markdownContent: `## I. Định lý về Dấu của Tam thức bậc hai
Cho tam thức bậc hai $f(x) = ax^2 + bx + c$ ($a \\neq 0$) với biệt thức $\\Delta = b^2 - 4ac$:
- **Trường hợp 1 ($\\Delta < 0$):** $f(x)$ luôn **cùng dấu với $a$** với mọi $x \\in \\mathbb{R}$.
- **Trường hợp 2 ($\\Delta = 0$):** $f(x)$ cùng dấu với $a$ với mọi $x \\neq -\\frac{b}{2a}$ và $f\\left(-\\frac{b}{2a}\\right) = 0$.
- **Trường hợp 3 ($\\Delta > 0$):** $f(x)$ có hai nghiệm phân biệt $x_1 < x_2$. Khi đó áp dụng quy tắc **"trong trái, ngoài cùng"**:
  - Trong khoảng $(x_1; x_2)$: $f(x)$ **trái dấu** với $a$.
  - Ngoài khoảng $(-\\infty; x_1) \\cup (x_2; +\\infty)$: $f(x)$ **cùng dấu** với $a$.

## II. Bất phương trình bậc hai và Điều kiện không đổi dấu trên $\\mathbb{R}$
Để giải bất phương trình $ax^2 + bx + c > 0$ (hoặc $< 0, \\ge 0, \\le 0$), ta tìm nghiệm tam thức (nếu có) rồi áp dụng định lý về dấu.

Với tham số $m$, điều kiện để tam thức bậc hai $f(x) = ax^2 + bx + c$ ($a \\neq 0$) giữ nguyên dấu trên $\\mathbb{R}$:

$$f(x) > 0 \\; \\forall x \\in \\mathbb{R} \\iff \\begin{cases} a > 0 \\\\ \\Delta < 0 \\end{cases}, \\qquad f(x) \\ge 0 \\; \\forall x \\in \\mathbb{R} \\iff \\begin{cases} a > 0 \\\\ \\Delta \\le 0 \\end{cases}$$

$$f(x) < 0 \\; \\forall x \\in \\mathbb{R} \\iff \\begin{cases} a < 0 \\\\ \\Delta < 0 \\end{cases}, \\qquad f(x) \\le 0 \\; \\forall x \\in \\mathbb{R} \\iff \\begin{cases} a < 0 \\\\ \\Delta \\le 0 \\end{cases}$$

## III. Phương trình quy về Phương trình bậc hai
Hai dạng phương trình chứa căn thức cơ bản:
1. **Dạng 1:** $\\sqrt{ax^2 + bx + c} = \\sqrt{dx^2 + ex + f}$
   - Bình phương hai vế thu được phương trình hệ quả $(a - d)x^2 + (b - e)x + (c - f) = 0$.
   - Giải rồi **thử lại nghiệm** vào phương trình ban đầu (hoặc kiểm tra điều kiện biểu thức dưới căn $\\ge 0$).
2. **Dạng 2:** $\\sqrt{ax^2 + bx + c} = dx + e$
   - Điều kiện để hai vế tương đương khi bình phương:

$$\\sqrt{ax^2 + bx + c} = dx + e \\iff \\begin{cases} dx + e \\ge 0 \\\\ ax^2 + bx + c = (dx + e)^2 \\end{cases}$$

> **Lưu ý lỗi sai thường gặp:** Khi giải bài toán tham số với biểu thức $f(x) = a(m)x^2 + b(m)x + c(m) > 0 \\; \\forall x \\in \\mathbb{R}$, nếu hệ số bậc hai $a(m)$ có chứa tham số $m$, **bắt buộc phải xét riêng trường hợp $a(m) = 0$** trước khi áp dụng định lý tam thức bậc hai. Khi bình phương phương trình dạng $\\sqrt{A} = B$, tuyệt đối không quên điều kiện $B \\ge 0$ (hoặc thử lại nghiệm).`,
    examples: [
      {
        id: 'ex_m10_6_1',
        title: 'Ví dụ 1: Xét dấu tam thức bậc hai và giải bất phương trình',
        problemMd: 'Giải bất phương trình $-x^2 + 3x - 2 > 0$.',
        solutionMd: `1. Xét tam thức $f(x) = -x^2 + 3x - 2$ có $a = -1 < 0$.
2. Phương trình $-x^2 + 3x - 2 = 0$ có hai nghiệm $x_1 = 1$ và $x_2 = 2$.
3. Áp dụng quy tắc "trong trái, ngoài cùng": vì $a < 0$ nên $f(x) > 0$ (trái dấu $a$) trong khoảng hai nghiệm.
4. Kết luận: Tập nghiệm của bất phương trình là $S = (1; 2)$.`,
      },
      {
        id: 'ex_m10_6_2',
        title: 'Ví dụ 2: Giải phương trình chứa căn dạng √A = B',
        problemMd: 'Giải phương trình $\\sqrt{2x^2 - 3x + 1} = x - 1$.',
        solutionMd: `Biến đổi tương đương:
$$\\begin{cases} x - 1 \\ge 0 \\\\ 2x^2 - 3x + 1 = (x - 1)^2 \\end{cases} \\iff \\begin{cases} x \\ge 1 \\\\ 2x^2 - 3x + 1 = x^2 - 2x + 1 \\end{cases} \\iff \\begin{cases} x \\ge 1 \\\\ x^2 - x = 0 \\end{cases}$$
Phương trình $x^2 - x = 0$ cho $x = 0$ (loại vì $0 < 1$) hoặc $x = 1$ (thỏa mãn $x \\ge 1$).
Vậy phương trình có nghiệm duy nhất $x = 1$.`,
      },
      {
        id: 'ex_m10_6_3',
        title: 'Ví dụ 3: Tìm tham số m để tam thức bậc hai luôn dương',
        problemMd: 'Tìm tất cả các giá trị thực của $m$ để $f(x) = x^2 - 2(m - 1)x + m + 5 > 0$ với mọi $x \\in \\mathbb{R}$.',
        solutionMd: `Vì hệ số $a = 1 > 0$ nên $f(x) > 0 \\; \\forall x \\in \\mathbb{R} \\iff \\Delta' < 0$:
$$\\Delta' = (m - 1)^2 - 1 \\cdot (m + 5) = m^2 - 3m - 4 < 0$$
Tam thức $g(m) = m^2 - 3m - 4$ có hai nghiệm $m = -1$ và $m = 4$, hệ số bậc hai bằng $1 > 0$, suy ra $g(m) < 0 \\iff -1 < m < 4$.
Vậy $m \\in (-1; 4)$.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l6_q1',
        topicTag: 'khai_niem_tam_thuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Biểu thức nào sau đây là một tam thức bậc hai đối với biến x?',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'f(x) = 3x^2 - 2x + 1' },
          { id: 'b', label: 'B', text: '', formula: 'f(x) = 2x - 5' },
          { id: 'c', label: 'C', text: '', formula: 'f(x) = x^3 - x^2 + 2' },
          { id: 'd', label: 'D', text: '', formula: 'f(x) = \\frac{1}{x^2} + 3x - 1' },
        ],
        hint: 'Tam thức bậc hai có dạng ax² + bx + c với a ≠ 0.',
        correctOptionId: 'a',
        explanation: 'Chỉ có f(x) = 3x² − 2x + 1 có dạng ax² + bx + c với a = 3 ≠ 0.',
      },
      {
        id: 'm10_l6_q2',
        topicTag: 'bat_phuong_trinh_bac_hai',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tập nghiệm của bất phương trình x² − 5x + 6 < 0 là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(2; 3)' },
          { id: 'b', label: 'B', text: '', formula: '[2; 3]' },
          { id: 'c', label: 'C', text: '', formula: '(-\\infty; 2) \\cup (3; +\\infty)' },
          { id: 'd', label: 'D', text: '', formula: '(-3; -2)' },
        ],
        hint: 'Tìm hai nghiệm của x² − 5x + 6 = 0 rồi dùng quy tắc "trong trái, ngoài cùng".',
        correctOptionId: 'a',
        explanation: 'Tam thức có a = 1 > 0 và hai nghiệm x = 2, x = 3. Do đó x² − 5x + 6 < 0 trong khoảng hai nghiệm: (2; 3).',
      },
      {
        id: 'm10_l6_q3',
        topicTag: 'bat_phuong_trinh_bac_hai',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tập nghiệm của bất phương trình −x² + 4x − 4 ≥ 0 là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\emptyset' },
          { id: 'b', label: 'B', text: '', formula: '\\{2\\}' },
          { id: 'c', label: 'C', text: '', formula: '\\mathbb{R}' },
          { id: 'd', label: 'D', text: '', formula: '\\mathbb{R} \\setminus \\{2\\}' },
        ],
        hint: 'Viết vế trái thành −(x − 2)².',
        correctOptionId: 'b',
        explanation: 'Ta có −x² + 4x − 4 = −(x − 2)² ≤ 0 với mọi x ∈ ℝ. Dấu bằng xảy ra duy nhất khi x = 2. Vậy tập nghiệm là {2}.',
      },
      {
        id: 'm10_l6_q4',
        topicTag: 'dau_tam_thuc',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Xét dấu của tam thức f(x) = x² + 2x + 5. Khẳng định nào sau đây là ĐÚNG?',
        options: [
          { id: 'a', label: 'A', text: 'f(x) > 0 với mọi x ∈ ℝ' },
          { id: 'b', label: 'B', text: 'f(x) < 0 với mọi x ∈ ℝ' },
          { id: 'c', label: 'C', text: 'f(x) đổi dấu qua x = −1' },
          { id: 'd', label: 'D', text: 'f(x) = 0 có hai nghiệm phân biệt' },
        ],
        hint: 'Tính Δ\' = b\'² − ac và kiểm tra dấu của hệ số a.',
        correctOptionId: 'a',
        explanation: 'Ta có a = 1 > 0 và Δ\' = 1² − 1·5 = −4 < 0, nên f(x) luôn cùng dấu với a, tức f(x) > 0 với mọi x ∈ ℝ.',
      },
      {
        id: 'm10_l6_q5',
        topicTag: 'bat_phuong_trinh_bac_hai',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tập nghiệm của bất phương trình 2x² − 3x − 2 ≥ 0 là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\left[-\\frac{1}{2}; 2\\right]' },
          { id: 'b', label: 'B', text: '', formula: '\\left(-\\infty; -\\frac{1}{2}\\right] \\cup [2; +\\infty)' },
          { id: 'c', label: 'C', text: '', formula: '\\left(-\\infty; -\\frac{1}{2}\\right) \\cup (2; +\\infty)' },
          { id: 'd', label: 'D', text: '', formula: '\\left[-2; \\frac{1}{2}\\right]' },
        ],
        hint: 'Giải 2x² − 3x − 2 = 0 tìm hai nghiệm rồi lấy miền ngoài (kể cả hai đầu mút).',
        correctOptionId: 'b',
        explanation: 'Phương trình 2x² − 3x − 2 = 0 có hai nghiệm x = −1/2 và x = 2. Vì a = 2 > 0 nên 2x² − 3x − 2 ≥ 0 khi x ∈ (−∞; −1/2] ∪ [2; +∞).',
      },
      {
        id: 'm10_l6_q6',
        topicTag: 'phuong_trinh_can_dang_1',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tập nghiệm của phương trình chứa căn thức dưới đây là:',
        formula: '\\sqrt{2x^2 - 3x - 2} = \\sqrt{x^2 - x + 1}',
        options: [
          { id: 'a', label: 'A', text: '{−1; 3}' },
          { id: 'b', label: 'B', text: '{3}' },
          { id: 'c', label: 'C', text: '{−1}' },
          { id: 'd', label: 'D', text: '{1; −3}' },
        ],
        hint: 'Bình phương hai vế để giải phương trình bậc hai rồi thử lại các nghiệm vào biểu thức dưới căn.',
        correctOptionId: 'a',
        explanation: 'Bình phương hai vế: 2x² − 3x − 2 = x² − x + 1 ⇔ x² − 2x − 3 = 0 ⇔ x = 3 hoặc x = −1. Thử lại: với x = 3 hai vế bằng √7; với x = −1 hai vế bằng √3. Cả hai nghiệm đều thỏa mãn.',
      },
      {
        id: 'm10_l6_q7',
        topicTag: 'phuong_trinh_can_dang_2',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Giải phương trình sau:',
        formula: '\\sqrt{2x^2 - 10x + 9} = x - 2',
        options: [
          { id: 'a', label: 'A', text: 'x = 1 và x = 5' },
          { id: 'b', label: 'B', text: 'x = 5' },
          { id: 'c', label: 'C', text: 'x = 1' },
          { id: 'd', label: 'D', text: 'Vô nghiệm' },
        ],
        hint: 'Đặt điều kiện x − 2 ≥ 0 trước khi bình phương hai vế.',
        correctOptionId: 'b',
        explanation: 'Điều kiện x − 2 ≥ 0 ⇔ x ≥ 2. Bình phương hai vế: 2x² − 10x + 9 = x² − 4x + 4 ⇔ x² − 6x + 5 = 0 ⇔ x = 5 (thỏa mãn) hoặc x = 1 (loại vì 1 < 2). Vậy phương trình có nghiệm duy nhất x = 5.',
      },
      {
        id: 'm10_l6_q8',
        topicTag: 'tap_xac_dinh_bpt',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tập xác định của hàm số y = √(−x² + 5x − 6) là:',
        formula: 'y = \\sqrt{-x^2 + 5x - 6}',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(2; 3)' },
          { id: 'b', label: 'B', text: '', formula: '[2; 3]' },
          { id: 'c', label: 'C', text: '', formula: '(-\\infty; 2] \\cup [3; +\\infty)' },
          { id: 'd', label: 'D', text: '', formula: '[-3; -2]' },
        ],
        hint: 'Hàm số xác định khi −x² + 5x − 6 ≥ 0.',
        correctOptionId: 'b',
        explanation: 'Điều kiện: −x² + 5x − 6 ≥ 0 ⇔ x² − 5x + 6 ≤ 0 ⇔ 2 ≤ x ≤ 3. Vậy D = [2; 3].',
      },
      {
        id: 'm10_l6_q9',
        topicTag: 'tam_thuc_tham_so',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm tất cả các giá trị thực của tham số m để tam thức f(x) = x² − 2mx + 3m − 2 luôn dương với mọi x ∈ ℝ.',
        options: [
          { id: 'a', label: 'A', text: '', formula: '1 < m < 2' },
          { id: 'b', label: 'B', text: '', formula: '1 \\le m \\le 2' },
          { id: 'c', label: 'C', text: '', formula: 'm < 1 \\text{ hoặc } m > 2' },
          { id: 'd', label: 'D', text: '', formula: 'm > 2' },
        ],
        hint: 'Vì a = 1 > 0, chỉ cần giải điều kiện Δ\' < 0.',
        correctOptionId: 'a',
        explanation: 'Vì a = 1 > 0 nên f(x) > 0 ∀x ∈ ℝ ⇔ Δ\' = m² − (3m − 2) < 0 ⇔ m² − 3m + 2 < 0 ⇔ 1 < m < 2.',
      },
      {
        id: 'm10_l6_q10',
        topicTag: 'tam_thuc_tham_so_a_chua_m',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm tất cả các giá trị thực của m để bất phương trình (m − 1)x² + 2(m − 1)x + 3 > 0 nghiệm đúng với mọi x ∈ ℝ.',
        options: [
          { id: 'a', label: 'A', text: '', formula: '1 < m < 4' },
          { id: 'b', label: 'B', text: '', formula: '1 \\le m < 4' },
          { id: 'c', label: 'C', text: '', formula: '1 \\le m \\le 4' },
          { id: 'd', label: 'D', text: '', formula: 'm > 4' },
        ],
        hint: 'Đừng quên xét riêng trường hợp hệ số bậc hai bằng 0 (m = 1).',
        correctOptionId: 'b',
        explanation: 'TH1: m = 1 ⇒ bất phương trình trở thành 3 > 0 (luôn đúng với mọi x ∈ ℝ, nhận m = 1). TH2: m ≠ 1 ⇒ cần m − 1 > 0 và Δ\' = (m − 1)² − 3(m − 1) < 0 ⇔ (m − 1)(m − 4) < 0 ⇔ 1 < m < 4. Hợp hai trường hợp ta được 1 ≤ m < 4.',
      },
    ],
  },

  // BÀI 7
  {
    id: 'math10_l7',
    grade: 10,
    semester: 2,
    chapterTitle: 'Chương VIII: Đại số Tổ hợp',
    lessonNumber: 7,
    title: 'Quy tắc đếm, Hoán vị, Chỉnh hợp, Tổ hợp và Nhị thức Newton',
    estimatedMins: 25,
    rewardXp: 65,
    rewardGold: 30,
    objectives: [
      'Phân biệt và vận dụng chính xác Quy tắc cộng (các phương án độc lập) và Quy tắc nhân (các công đoạn liên tiếp).',
      'Tính toán và phân biệt đúng Hoán vị (Pₙ), Chỉnh hợp (Aₙᵏ — có thứ tự) và Tổ hợp (Cₙᵏ — không thứ tự).',
      'Khai triển Nhị thức Newton (a + b)ⁿ với n = 4, n = 5 và tìm hệ số của số hạng thỏa mãn yêu cầu.',
    ],
    markdownContent: `## I. Quy tắc đếm cơ bản
- **Quy tắc cộng:** Một công việc được hoàn thành bởi **một trong hai phương án độc lập**: phương án $A$ có $m$ cách, phương án $B$ có $n$ cách $\\Rightarrow$ tổng số cách là $m + n$.
- **Quy tắc nhân:** Một công việc gồm **hai công đoạn liên tiếp**: công đoạn 1 có $m$ cách, ứng với mỗi cách công đoạn 2 có $n$ cách $\\Rightarrow$ tổng số cách là $m \\cdot n$.

## II. Hoán vị, Chỉnh hợp và Tổ hợp
Cho tập hợp $A$ gồm $n$ phần tử phân biệt ($n \\ge 1$) và số nguyên $k$ ($0 \\le k \\le n$):
- **Hoán vị** (sắp xếp thứ tự cả $n$ phần tử):
$$P_n = n! = 1 \\cdot 2 \\cdots n \\qquad (0! = 1)$$
- **Chỉnh hợp chập $k$ của $n$** (chọn $k$ phần tử và **có sắp thứ tự**):
$$A_n^k = \\frac{n!}{(n - k)!} = n(n - 1)\\cdots(n - k + 1)$$
- **Tổ hợp chập $k$ của $n$** (chọn $k$ phần tử, **không kể thứ tự**):
$$C_n^k = \\frac{n!}{k!(n - k)!} = \\frac{A_n^k}{k!}$$
- Tính chất quan trọng: $C_n^k = C_n^{n - k}$ và công thức Pascal $C_n^k + C_n^{k+1} = C_{n+1}^{k+1}$.

## III. Khai triển Nhị thức Newton
Công thức tổng quát (trọng tâm chương trình lớp 10 với $n = 4$ và $n = 5$):

$$(a + b)^n = \\sum_{k=0}^{n} C_n^k a^{n-k} b^k$$

- Khai triển có $n + 1$ số hạng; số hạng thứ $k + 1$ là $T_{k+1} = C_n^k a^{n-k} b^k$.
- Cụ thể theo tam giác Pascal:
  - $(a + b)^4 = a^4 + 4a^3 b + 6a^2 b^2 + 4a b^3 + b^4$
  - $(a + b)^5 = a^5 + 5a^4 b + 10a^3 b^2 + 10a^2 b^3 + 5a b^4 + b^5$

> **Lưu ý lỗi sai thường gặp:** Cần phân biệt rõ bài toán chọn nhóm có phân công chức vụ/xếp hàng (**chỉnh hợp** $A_n^k$) với bài toán chỉ chọn tập con không phân biệt vai trò (**tổ hợp** $C_n^k$). Khi lập số tự nhiên có chứa chữ số $0$, phải đảm bảo chữ số đầu tiên **khác $0$**; khi khai triển $(a - b)^n$, đừng quên dấu âm $(-b)^k$.`,
    examples: [
      {
        id: 'ex_m10_7_1',
        title: 'Ví dụ 1: Phân biệt Quy tắc cộng và Quy tắc nhân',
        problemMd: 'Trong tủ có $5$ áo sơ mi khác nhau và $4$ quần âu khác nhau. Hỏi có bao nhiêu cách:\na) Chọn một bộ trang phục gồm $1$ áo và $1$ quần?\nb) Chọn một món đồ bất kỳ (hoặc áo, hoặc quần)?',
        solutionMd: `a) Chọn một bộ gồm 2 công đoạn liên tiếp (chọn áo: $5$ cách, chọn quần: $4$ cách). Theo **quy tắc nhân**, có $5 \\times 4 = 20$ cách.
b) Chọn một món có 2 phương án độc lập (chọn áo: $5$ cách, hoặc chọn quần: $4$ cách). Theo **quy tắc cộng**, có $5 + 4 = 9$ cách.`,
      },
      {
        id: 'ex_m10_7_2',
        title: 'Ví dụ 2: Phân biệt Chỉnh hợp và Tổ hợp',
        problemMd: 'Một tổ có $10$ học sinh. Hỏi có bao nhiêu cách:\na) Chọn $3$ bạn làm Tổ trưởng, Tổ phó và Thư ký?\nb) Chọn $3$ bạn tham gia đội trực nhật?',
        solutionMd: `a) Ba vị trí có chức danh khác nhau (có thứ tự) $\\Rightarrow$ dùng **chỉnh hợp**:
$$A_{10}^3 = 10 \\cdot 9 \\cdot 8 = 720 \\text{ cách}$$
b) Ba bạn đi trực nhật có vai trò như nhau (không phân biệt thứ tự) $\\Rightarrow$ dùng **tổ hợp**:
$$C_{10}^3 = \\frac{10 \\cdot 9 \\cdot 8}{3!} = 120 \\text{ cách}$$`,
      },
      {
        id: 'ex_m10_7_3',
        title: 'Ví dụ 3: Khai triển Nhị thức Newton với n = 4',
        problemMd: 'Khai triển $(2x - 1)^4$ và xác định hệ số của $x^2$.',
        solutionMd: `Áp dụng khai triển $(a + b)^4$ với $a = 2x$ và $b = -1$:
$$(2x - 1)^4 = C_4^0 (2x)^4 + C_4^1 (2x)^3(-1) + C_4^2 (2x)^2(-1)^2 + C_4^3 (2x)(-1)^3 + C_4^4 (-1)^4$$
$$= 16x^4 - 32x^3 + 24x^2 - 8x + 1$$
Vậy hệ số của $x^2$ trong khai triển là $24$.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l7_q1',
        topicTag: 'quy_tac_nhan',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Thực đơn một nhà hàng gồm 4 món chính và 3 loại đồ uống. Một thực khách muốn chọn 1 món chính và 1 loại đồ uống. Hỏi có bao nhiêu cách chọn?',
        options: [
          { id: 'a', label: 'A', text: '7' },
          { id: 'b', label: 'B', text: '12' },
          { id: 'c', label: 'C', text: '16' },
          { id: 'd', label: 'D', text: '24' },
        ],
        hint: 'Chọn món chính và chọn đồ uống là hai công đoạn liên tiếp.',
        correctOptionId: 'b',
        explanation: 'Áp dụng quy tắc nhân: có 4 × 3 = 12 cách chọn một phần ăn gồm 1 món chính và 1 đồ uống.',
      },
      {
        id: 'm10_l7_q2',
        topicTag: 'hoan_vi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Có bao nhiêu cách xếp 5 học sinh thành một hàng dọc?',
        options: [
          { id: 'a', label: 'A', text: '25' },
          { id: 'b', label: 'B', text: '60' },
          { id: 'c', label: 'C', text: '120' },
          { id: 'd', label: 'D', text: '720' },
        ],
        hint: 'Mỗi cách xếp là một hoán vị của 5 phần tử.',
        correctOptionId: 'c',
        explanation: 'Số cách xếp 5 học sinh thành một hàng dọc là P₅ = 5! = 5·4·3·2·1 = 120.',
      },
      {
        id: 'm10_l7_q3',
        topicTag: 'to_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Giá trị của tổ hợp C₆² bằng:',
        formula: 'C_6^2 = \\text{?}',
        options: [
          { id: 'a', label: 'A', text: '12' },
          { id: 'b', label: 'B', text: '15' },
          { id: 'c', label: 'C', text: '30' },
          { id: 'd', label: 'D', text: '36' },
        ],
        hint: 'Sử dụng công thức Cₙᵏ = n! / [k!(n − k)!].',
        correctOptionId: 'b',
        explanation: 'C₆² = (6 × 5)/(2 × 1) = 15.',
      },
      {
        id: 'm10_l7_q4',
        topicTag: 'nhi_thuc_newton',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Khai triển nhị thức (x + 2)⁵ có tất cả bao nhiêu số hạng?',
        options: [
          { id: 'a', label: 'A', text: '4' },
          { id: 'b', label: 'B', text: '5' },
          { id: 'c', label: 'C', text: '6' },
          { id: 'd', label: 'D', text: '7' },
        ],
        hint: 'Khai triển (a + b)ⁿ có n + 1 số hạng.',
        correctOptionId: 'c',
        explanation: 'Với n = 5, khai triển (x + 2)⁵ có n + 1 = 6 số hạng (từ k = 0 đến k = 5).',
      },
      {
        id: 'm10_l7_q5',
        topicTag: 'chinh_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Từ các chữ số 1, 2, 3, 4, 5, 6 có thể lập được bao nhiêu số tự nhiên gồm 3 chữ số đôi một khác nhau?',
        options: [
          { id: 'a', label: 'A', text: '20' },
          { id: 'b', label: 'B', text: '120' },
          { id: 'c', label: 'C', text: '216' },
          { id: 'd', label: 'D', text: '720' },
        ],
        hint: 'Mỗi số là một chỉnh hợp chập 3 của 6 chữ số khác 0.',
        correctOptionId: 'b',
        explanation: 'Số các số lập được là A₆³ = 6 × 5 × 4 = 120.',
      },
      {
        id: 'm10_l7_q6',
        topicTag: 'to_hop_ket_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Một câu lạc bộ có 7 học sinh nam và 5 học sinh nữ. Có bao nhiêu cách chọn một nhóm 4 học sinh gồm đúng 2 nam và 2 nữ?',
        options: [
          { id: 'a', label: 'A', text: '31' },
          { id: 'b', label: 'B', text: '105' },
          { id: 'c', label: 'C', text: '210' },
          { id: 'd', label: 'D', text: '420' },
        ],
        hint: 'Chọn 2 nam trong 7 nam và chọn 2 nữ trong 5 nữ rồi áp dụng quy tắc nhân.',
        correctOptionId: 'c',
        explanation: 'Số cách chọn 2 nam là C₇² = 21; số cách chọn 2 nữ là C₅² = 10. Theo quy tắc nhân, có 21 × 10 = 210 cách.',
      },
      {
        id: 'm10_l7_q7',
        topicTag: 'nhi_thuc_newton',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hệ số của x³ trong khai triển (x + 2)⁵ là:',
        options: [
          { id: 'a', label: 'A', text: '10' },
          { id: 'b', label: 'B', text: '20' },
          { id: 'c', label: 'C', text: '40' },
          { id: 'd', label: 'D', text: '80' },
        ],
        hint: 'Số hạng tổng quát là C₅ᵏ · x⁵⁻ᵏ · 2ᵏ; cho 5 − k = 3 để tìm k.',
        correctOptionId: 'c',
        explanation: 'Số hạng chứa x³ ứng với 5 − k = 3 ⇒ k = 2. Hệ số là C₅² · 2² = 10 × 4 = 40.',
      },
      {
        id: 'm10_l7_q8',
        topicTag: 'nhi_thuc_newton',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Hệ số của x² trong khai triển (2x − 3)⁴ là:',
        options: [
          { id: 'a', label: 'A', text: '−216' },
          { id: 'b', label: 'B', text: '216' },
          { id: 'c', label: 'C', text: '54' },
          { id: 'd', label: 'D', text: '108' },
        ],
        hint: 'Số hạng tổng quát là C₄ᵏ (2x)⁴⁻ᵏ (−3)ᵏ; chọn k = 2.',
        correctOptionId: 'b',
        explanation: 'Với k = 2, số hạng chứa x² là C₄² · (2x)² · (−3)² = 6 · 4x² · 9 = 216x². Vậy hệ số của x² là 216.',
      },
      {
        id: 'm10_l7_q9',
        topicTag: 'lap_so_co_dieu_kien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Từ các chữ số 0, 1, 2, 3, 4, 5 có thể lập được bao nhiêu số tự nhiên CHẴN gồm 4 chữ số đôi một khác nhau?',
        options: [
          { id: 'a', label: 'A', text: '120' },
          { id: 'b', label: 'B', text: '144' },
          { id: 'c', label: 'C', text: '156' },
          { id: 'd', label: 'D', text: '180' },
        ],
        hint: 'Chia làm 2 trường hợp: chữ số tận cùng bằng 0, và chữ số tận cùng thuộc {2; 4}.',
        correctOptionId: 'c',
        explanation: 'TH1 (tận cùng là 0): chọn 3 chữ số đầu từ 5 chữ số còn lại có A₅³ = 60 số. TH2 (tận cùng thuộc {2; 4}): 2 cách chọn chữ số cuối; 4 cách chọn chữ số đầu (khác 0 và khác chữ số cuối); A₄² = 12 cách chọn 2 chữ số giữa ⇒ 2·4·12 = 96 số. Tổng cộng: 60 + 96 = 156 số.',
      },
      {
        id: 'm10_l7_q10',
        topicTag: 'so_hang_khong_chua_x',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm số hạng không chứa x trong khai triển nhị thức sau (với x ≠ 0):',
        formula: '\\left(x^2 - \\frac{2}{x^3}\\right)^5',
        options: [
          { id: 'a', label: 'A', text: '−40' },
          { id: 'b', label: 'B', text: '40' },
          { id: 'c', label: 'C', text: '80' },
          { id: 'd', label: 'D', text: '−80' },
        ],
        hint: 'Viết số hạng tổng quát C₅ᵏ (x²)⁵⁻ᵏ (−2x⁻³)ᵏ và giải phương trình số mũ của x bằng 0.',
        correctOptionId: 'b',
        explanation: 'Số hạng tổng quát là T_{k+1} = C₅ᵏ · (−2)ᵏ · x^{2(5 − k) − 3k} = C₅ᵏ · (−2)ᵏ · x^{10 − 5k}. Số hạng không chứa x ứng với 10 − 5k = 0 ⇒ k = 2. Giá trị của số hạng đó là C₅² · (−2)² = 10 × 4 = 40.',
      },
    ],
  },

  // BÀI 8
  {
    id: 'math10_l8',
    grade: 10,
    semester: 2,
    chapterTitle: 'Chương VII: Phương pháp tọa độ trong Oxy',
    lessonNumber: 8,
    title: 'Đường thẳng, Góc, Khoảng cách và Đường tròn trong Oxy',
    estimatedMins: 26,
    rewardXp: 65,
    rewardGold: 30,
    objectives: [
      'Lập được phương trình tham số, phương trình tổng quát của đường thẳng từ VTCP và VTPT.',
      'Xét vị trí tương đối, tính góc giữa hai đường thẳng và khoảng cách từ một điểm đến một đường thẳng.',
      'Nhận diện tâm, bán kính đường tròn và viết phương trình đường tròn, phương trình tiếp tuyến.',
    ],
    markdownContent: `## I. Phương trình Đường thẳng trong mặt phẳng $Oxy$
- **Vectơ chỉ phương (VTCP)** $\\vec{u} = (u_1; u_2) \\neq \\vec{0}$ có giá song song hoặc trùng với đường thẳng $\\Delta$; **Vectơ pháp tuyến (VTPT)** $\\vec{n} = (a; b) \\neq \\vec{0}$ có giá vuông góc với $\\Delta$. Chuyển đổi nhanh: $\\vec{u} = (u_1; u_2) \\Rightarrow \\vec{n} = (-u_2; u_1)$ (hoặc $(u_2; -u_1)$).
- **Phương trình tham số** đi qua $M_0(x_0; y_0)$ có VTCP $\\vec{u} = (u_1; u_2)$:
$$\\begin{cases} x = x_0 + u_1 t \\\\ y = y_0 + u_2 t \\end{cases} \\quad (t \\in \\mathbb{R})$$
- **Phương trình tổng quát** đi qua $M_0(x_0; y_0)$ có VTPT $\\vec{n} = (a; b)$:
$$a(x - x_0) + b(y - y_0) = 0 \\iff ax + by + c = 0$$

## II. Vị trí tương đối, Góc và Khoảng cách
Cho $\\Delta_1: a_1 x + b_1 y + c_1 = 0$ (VTPT $\\vec{n}_1$) và $\\Delta_2: a_2 x + b_2 y + c_2 = 0$ (VTPT $\\vec{n}_2$):
- **Góc $\\varphi \\in [0^\\circ; 90^\\circ]$ giữa $\\Delta_1$ và $\\Delta_2$:**
$$\\cos\\varphi = |\\cos(\\vec{n}_1, \\vec{n}_2)| = \\frac{|a_1 a_2 + b_1 b_2|}{\\sqrt{a_1^2 + b_1^2} \\cdot \\sqrt{a_2^2 + b_2^2}}$$
  Đặc biệt $\\Delta_1 \\perp \\Delta_2 \\iff a_1 a_2 + b_1 b_2 = 0$.
- **Khoảng cách** từ điểm $M(x_0; y_0)$ đến đường thẳng $\\Delta: ax + by + c = 0$:
$$d(M, \\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$$

## III. Đường tròn và Phương trình Tiếp tuyến
- **Dạng chính tắc:** $(x - a)^2 + (y - b)^2 = R^2$ có tâm $I(a; b)$ và bán kính $R > 0$.
- **Dạng tổng quát:** $x^2 + y^2 - 2ax - 2by + c = 0$ là phương trình đường tròn khi và chỉ khi $a^2 + b^2 - c > 0$; khi đó tâm $I(a; b)$ và $R = \\sqrt{a^2 + b^2 - c}$.
- **Tiếp tuyến tại điểm $M_0(x_0; y_0) \\in (C)$** nhận $\\overrightarrow{IM_0} = (x_0 - a; y_0 - b)$ làm VTPT:
$$(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0$$
- **Điều kiện tiếp xúc** giữa đường thẳng $\\Delta$ và đường tròn $(C)$ tâm $I$ bán kính $R$: $d(I, \\Delta) = R$.

> **Lưu ý lỗi sai thường gặp:** Trong công thức góc giữa hai đường thẳng luôn có **dấu giá trị tuyệt đối** ở tử số (vì góc giữa hai đường thẳng không vượt quá $90^\\circ$). Với dạng tổng quát đường tròn $x^2 + y^2 - 2ax - 2by + c = 0$, phải chia hệ số của $x, y$ cho **$-2$** để tìm tọa độ tâm $I(a; b)$.`,
    examples: [
      {
        id: 'ex_m10_8_1',
        title: 'Ví dụ 1: Viết phương trình tổng quát đường thẳng đi qua hai điểm',
        problemMd: 'Viết phương trình tổng quát của đường thẳng $d$ đi qua hai điểm $A(1; 2)$ và $B(4; -2)$.',
        solutionMd: `1. Đường thẳng $d$ có VTCP $\\overrightarrow{AB} = (3; -4)$, suy ra VTPT $\\vec{n} = (4; 3)$.
2. $d$ đi qua $A(1; 2)$ nên có phương trình tổng quát:
$$4(x - 1) + 3(y - 2) = 0 \\iff 4x + 3y - 10 = 0$$`,
      },
      {
        id: 'ex_m10_8_2',
        title: 'Ví dụ 2: Tính khoảng cách từ điểm đến đường thẳng',
        problemMd: 'Tính khoảng cách từ điểm $M(2; -1)$ đến đường thẳng $\\Delta: 3x - 4y + 5 = 0$.',
        solutionMd: `Áp dụng công thức khoảng cách:
$$d(M, \\Delta) = \\frac{|3 \\cdot 2 - 4 \\cdot (-1) + 5|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 + 4 + 5|}{5} = \\frac{15}{5} = 3$$`,
      },
      {
        id: 'ex_m10_8_3',
        title: 'Ví dụ 3: Viết phương trình tiếp tuyến tại một điểm thuộc đường tròn',
        problemMd: 'Cho đường tròn $(C): (x - 1)^2 + (y + 2)^2 = 25$. Viết phương trình tiếp tuyến của $(C)$ tại điểm $M(4; 2)$.',
        solutionMd: `1. Kiểm tra $M(4; 2) \\in (C)$: $(4 - 1)^2 + (2 + 2)^2 = 9 + 16 = 25$ (đúng).
2. Đường tròn có tâm $I(1; -2) \\implies$ VTPT của tiếp tuyến là $\\overrightarrow{IM} = (3; 4)$.
3. Phương trình tiếp tuyến tại $M(4; 2)$:
$$3(x - 4) + 4(y - 2) = 0 \\iff 3x + 4y - 20 = 0$$`,
      },
    ],
    exercises: [
      {
        id: 'm10_l8_q1',
        topicTag: 'vecto_phap_tuyen',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Một vectơ pháp tuyến của đường thẳng d: 2x − 5y + 7 = 0 là:',
        options: [
          { id: 'a', label: 'A', text: '(2; 5)' },
          { id: 'b', label: 'B', text: '(2; −5)' },
          { id: 'c', label: 'C', text: '(5; 2)' },
          { id: 'd', label: 'D', text: '(−5; 2)' },
        ],
        hint: 'Đường thẳng ax + by + c = 0 có một VTPT là n = (a; b).',
        correctOptionId: 'b',
        explanation: 'Từ phương trình 2x − 5y + 7 = 0, ta đọc ngay VTPT là n = (2; −5).',
      },
      {
        id: 'm10_l8_q2',
        topicTag: 'vecto_chi_phuong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Một vectơ chỉ phương của đường thẳng cho dưới dạng tham số sau là:',
        formula: '\\begin{cases} x = 1 - 3t \\\\ y = 4 + 2t \\end{cases} \\quad (t \\in \\mathbb{R})',
        options: [
          { id: 'a', label: 'A', text: '(1; 4)' },
          { id: 'b', label: 'B', text: '(−3; 2)' },
          { id: 'c', label: 'C', text: '(2; 3)' },
          { id: 'd', label: 'D', text: '(3; 2)' },
        ],
        hint: 'VTCP được tạo từ các hệ số gắn với tham số t.',
        correctOptionId: 'b',
        explanation: 'Hệ số của t ở hai phương trình là −3 và 2, nên một VTCP là u = (−3; 2).',
      },
      {
        id: 'm10_l8_q3',
        topicTag: 'tam_ban_kinh_duong_tron',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tọa độ tâm I và bán kính R của đường tròn (C): (x − 3)² + (y + 1)² = 16 là:',
        options: [
          { id: 'a', label: 'A', text: 'I(3; −1), R = 4' },
          { id: 'b', label: 'B', text: 'I(−3; 1), R = 4' },
          { id: 'c', label: 'C', text: 'I(3; −1), R = 16' },
          { id: 'd', label: 'D', text: 'I(3; 1), R = 4' },
        ],
        hint: 'So sánh với dạng chính tắc (x − a)² + (y − b)² = R².',
        correctOptionId: 'a',
        explanation: 'Ta có a = 3, b = −1 và R² = 16 ⇒ R = 4. Vậy I(3; −1) và R = 4.',
      },
      {
        id: 'm10_l8_q4',
        topicTag: 'khoang_cach_diem_duong_thang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Khoảng cách từ điểm M(1; 2) đến đường thẳng Δ: 3x + 4y − 1 = 0 bằng:',
        options: [
          { id: 'a', label: 'A', text: '1' },
          { id: 'b', label: 'B', text: '2' },
          { id: 'c', label: 'C', text: '3' },
          { id: 'd', label: 'D', text: '10' },
        ],
        hint: 'Áp dụng công thức d(M, Δ) = |ax₀ + by₀ + c| / √(a² + b²).',
        correctOptionId: 'b',
        explanation: 'd(M, Δ) = |3·1 + 4·2 − 1| / √(3² + 4²) = |10| / 5 = 2.',
      },
      {
        id: 'm10_l8_q5',
        topicTag: 'pt_tong_quat_duong_thang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Phương trình tổng quát của đường thẳng đi qua A(2; −1) và nhận n = (3; 2) làm vectơ pháp tuyến là:',
        options: [
          { id: 'a', label: 'A', text: '3x + 2y − 4 = 0' },
          { id: 'b', label: 'B', text: '3x + 2y + 4 = 0' },
          { id: 'c', label: 'C', text: '2x − 3y − 7 = 0' },
          { id: 'd', label: 'D', text: '3x + 2y − 8 = 0' },
        ],
        hint: 'Sử dụng công thức a(x − x₀) + b(y − y₀) = 0.',
        correctOptionId: 'a',
        explanation: '3(x − 2) + 2(y + 1) = 0 ⇔ 3x − 6 + 2y + 2 = 0 ⇔ 3x + 2y − 4 = 0.',
      },
      {
        id: 'm10_l8_q6',
        topicTag: 'goc_hai_duong_thang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tính góc giữa hai đường thẳng d₁: x − 2y + 1 = 0 và d₂: 3x − y + 5 = 0.',
        options: [
          { id: 'a', label: 'A', text: '30°' },
          { id: 'b', label: 'B', text: '45°' },
          { id: 'c', label: 'C', text: '60°' },
          { id: 'd', label: 'D', text: '90°' },
        ],
        hint: 'Tính cos φ = |n₁ · n₂| / (|n₁| · |n₂|) với n₁ = (1; −2) và n₂ = (3; −1).',
        correctOptionId: 'b',
        explanation: 'Ta có cos φ = |1·3 + (−2)(−1)| / (√5 · √10) = 5 / (5√2) = √2/2 ⇒ φ = 45°.',
      },
      {
        id: 'm10_l8_q7',
        topicTag: 'duong_tron_tong_quat',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Đường tròn (C): x² + y² − 6x + 4y − 3 = 0 có tâm I và bán kính R là:',
        options: [
          { id: 'a', label: 'A', text: 'I(−3; 2), R = 4' },
          { id: 'b', label: 'B', text: 'I(3; −2), R = 4' },
          { id: 'c', label: 'C', text: 'I(3; −2), R = 16' },
          { id: 'd', label: 'D', text: 'I(6; −4), R = 4' },
        ],
        hint: 'Chia hệ số của x, y cho −2 để tìm tâm I(a; b), sau đó tính R = √(a² + b² − c).',
        correctOptionId: 'b',
        explanation: 'Ta có a = 3, b = −2, c = −3 ⇒ I(3; −2) và R = √(3² + (−2)² − (−3)) = √16 = 4.',
      },
      {
        id: 'm10_l8_q8',
        topicTag: 'tiep_tuyen_duong_tron',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Phương trình tiếp tuyến của đường tròn (C): (x − 2)² + (y − 1)² = 10 tại điểm M(5; 2) là:',
        options: [
          { id: 'a', label: 'A', text: '3x + y − 17 = 0' },
          { id: 'b', label: 'B', text: '3x + y + 17 = 0' },
          { id: 'c', label: 'C', text: 'x − 3y + 1 = 0' },
          { id: 'd', label: 'D', text: '3x − y − 13 = 0' },
        ],
        hint: 'Tâm I(2; 1) nên tiếp tuyến tại M(5; 2) nhận vectơ IM = (3; 1) làm VTPT.',
        correctOptionId: 'a',
        explanation: 'Kiểm tra (5 − 2)² + (2 − 1)² = 10 ⇒ M ∈ (C). Tiếp tuyến nhận IM = (3; 1) làm VTPT và qua M(5; 2): 3(x − 5) + 1(y − 2) = 0 ⇔ 3x + y − 17 = 0.',
      },
      {
        id: 'm10_l8_q9',
        topicTag: 'dieu_kien_duong_tron',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Tìm tất cả các giá trị thực của tham số m để phương trình x² + y² − 2mx + 4y + 5m = 0 là phương trình của một đường tròn.',
        options: [
          { id: 'a', label: 'A', text: '', formula: '1 < m < 4' },
          { id: 'b', label: 'B', text: '', formula: 'm < 1 \\text{ hoặc } m > 4' },
          { id: 'c', label: 'C', text: '', formula: 'm \\le 1 \\text{ hoặc } m \\ge 4' },
          { id: 'd', label: 'D', text: '', formula: 'm > 4' },
        ],
        hint: 'Điều kiện để x² + y² − 2ax − 2by + c = 0 là đường tròn là a² + b² − c > 0.',
        correctOptionId: 'b',
        explanation: 'Ta có a = m, b = −2, c = 5m. Điều kiện đường tròn: m² + (−2)² − 5m > 0 ⇔ m² − 5m + 4 > 0 ⇔ m < 1 hoặc m > 4.',
      },
      {
        id: 'm10_l8_q10',
        topicTag: 'duong_tron_tiep_xuc_duong_thang',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Phương trình đường tròn (C) có tâm I(2; −1) và tiếp xúc với đường thẳng Δ: 3x − 4y + 5 = 0 là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '(x - 2)^2 + (y + 1)^2 = 3' },
          { id: 'b', label: 'B', text: '', formula: '(x - 2)^2 + (y + 1)^2 = 9' },
          { id: 'c', label: 'C', text: '', formula: '(x + 2)^2 + (y - 1)^2 = 9' },
          { id: 'd', label: 'D', text: '', formula: '(x - 2)^2 + (y + 1)^2 = 25' },
        ],
        hint: 'Đường tròn tiếp xúc với Δ nên bán kính R = d(I, Δ).',
        correctOptionId: 'b',
        explanation: 'Bán kính R = d(I, Δ) = |3·2 − 4(−1) + 5| / √(3² + (−4)²) = 15/5 = 3. Vậy (C): (x − 2)² + (y + 1)² = 9.',
      },
    ],
  },

  // BÀI 9
  {
    id: 'math10_l9',
    grade: 10,
    semester: 2,
    chapterTitle: 'Chương VII: Ba đường Conic',
    lessonNumber: 9,
    title: 'Elip, Hypebol và Parabol trong mặt phẳng tọa độ',
    estimatedMins: 24,
    rewardXp: 65,
    rewardGold: 30,
    objectives: [
      'Xác định phương trình chính tắc, đỉnh, tiêu điểm, tiêu cự, trục lớn/nhỏ của đường Elip.',
      'Xác định phương trình chính tắc, tiêu điểm, trục thực/ảo và hai đường tiệm cận của đường Hypebol.',
      'Xác định phương trình chính tắc, tiêu điểm, đường chuẩn và vận dụng tính chất định nghĩa của Parabol và các đường Conic.',
    ],
    markdownContent: `## I. Đường Elip
- **Phương trình chính tắc:**
$$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\qquad (a > b > 0)$$
- Đặt $c = \\sqrt{a^2 - b^2}$ ($0 < c < a$, hay $a^2 = b^2 + c^2$).
- **Các yếu tố cơ bản:**
  - Tiêu điểm: $F_1(-c; 0), \\; F_2(c; 0)$; **tiêu cự** $F_1 F_2 = 2c$.
  - Bốn đỉnh: $A_1(-a; 0), A_2(a; 0), B_1(0; -b), B_2(0; b)$; **trục lớn** $2a$, **trục nhỏ** $2b$.
  - Tính chất định nghĩa: mọi điểm $M \\in (E)$ thỏa mãn $MF_1 + MF_2 = 2a$.

## II. Đường Hypebol
- **Phương trình chính tắc:**
$$\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1 \\qquad (a > 0, \\; b > 0)$$
- Đặt $c = \\sqrt{a^2 + b^2}$ ($c > a$, hay $c^2 = a^2 + b^2$).
- **Các yếu tố cơ bản:**
  - Tiêu điểm: $F_1(-c; 0), \\; F_2(c; 0)$; **tiêu cự** $F_1 F_2 = 2c$.
  - Hai đỉnh: $A_1(-a; 0), A_2(a; 0)$; **trục thực** $2a$, **trục ảo** $2b$.
  - **Hai đường tiệm cận:** $y = \\pm \\frac{b}{a}x$.
  - Tính chất định nghĩa: mọi điểm $M \\in (H)$ thỏa mãn $|MF_1 - MF_2| = 2a$.

## III. Đường Parabol
- **Phương trình chính tắc:**
$$y^2 = 2px \\qquad (p > 0)$$
- **Các yếu tố cơ bản:**
  - **Tham số tiêu:** $p = d(F, \\Delta) > 0$.
  - **Tiêu điểm:** $F\\left(\\frac{p}{2}; 0\\right)$; **đường chuẩn:** $\\Delta: x = -\\frac{p}{2}$.
  - Tính chất định nghĩa: mọi điểm $M(x_M; y_M) \\in (P)$ có $x_M \\ge 0$ và khoảng cách đến tiêu điểm bằng khoảng cách đến đường chuẩn:
$$MF = d(M, \\Delta) = x_M + \\frac{p}{2}$$

> **Lưu ý lỗi sai thường gặp:** Rất dễ nhầm hệ thức liên hệ giữa $a, b, c$: ở **Elip** thì $a$ lớn nhất ($c^2 = a^2 - b^2$), còn ở **Hypebol** thì $c$ lớn nhất ($c^2 = a^2 + b^2$). Với **Parabol** $y^2 = 2px$, hệ số của $x$ là $2p$ chứ không phải $p$, do đó hoành độ tiêu điểm là $\\frac{p}{2}$ (bằng $\\frac{1}{4}$ hệ số của $x$).`,
    examples: [
      {
        id: 'ex_m10_9_1',
        title: 'Ví dụ 1: Tìm các yếu tố cơ bản của Elip',
        problemMd: 'Cho Elip $(E): \\frac{x^2}{25} + \\frac{y^2}{9} = 1$. Tìm độ dài trục lớn, trục nhỏ, tiêu cự và tọa độ hai tiêu điểm của $(E)$.',
        solutionMd: `Từ phương trình chính tắc ta có $a^2 = 25 \\Rightarrow a = 5$ và $b^2 = 9 \\Rightarrow b = 3$.
- Độ dài trục lớn: $2a = 10$; độ dài trục nhỏ: $2b = 6$.
- Tính $c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9} = 4$.
- Tiêu cự $2c = 8$; hai tiêu điểm là $F_1(-4; 0)$ và $F_2(4; 0)$.`,
      },
      {
        id: 'ex_m10_9_2',
        title: 'Ví dụ 2: Xác định tiêu điểm và tiệm cận của Hypebol',
        problemMd: 'Cho Hypebol $(H): \\frac{x^2}{16} - \\frac{y^2}{9} = 1$. Tìm tọa độ hai tiêu điểm, độ dài trục thực và phương trình hai đường tiệm cận.',
        solutionMd: `Ta có $a^2 = 16 \\Rightarrow a = 4$ và $b^2 = 9 \\Rightarrow b = 3$.
- Tính $c = \\sqrt{a^2 + b^2} = \\sqrt{16 + 9} = 5$.
- Hai tiêu điểm là $F_1(-5; 0)$ và $F_2(5; 0)$; độ dài trục thực là $2a = 8$.
- Phương trình hai đường tiệm cận là $y = \\pm \\frac{b}{a}x = \\pm \\frac{3}{4}x$.`,
      },
      {
        id: 'ex_m10_9_3',
        title: 'Ví dụ 3: Tiêu điểm, đường chuẩn và bán kính qua tiêu của Parabol',
        problemMd: 'Cho Parabol $(P): y^2 = 8x$. Tìm tọa độ tiêu điểm $F$, phương trình đường chuẩn $\\Delta$ và tọa độ điểm $M \\in (P)$ có $MF = 5$.',
        solutionMd: `1. Ta có $2p = 8 \\implies p = 4 \\implies \\frac{p}{2} = 2$.
2. Tiêu điểm $F(2; 0)$ và đường chuẩn $\\Delta: x = -2$.
3. Với $M(x_M; y_M) \\in (P)$, ta có $MF = x_M + \\frac{p}{2} = x_M + 2 = 5 \\implies x_M = 3$.
4. Thay $x_M = 3$ vào $y^2 = 8x$: $y_M^2 = 24 \\implies y_M = \\pm 2\\sqrt{6}$. Vậy $M(3; 2\\sqrt{6})$ hoặc $M(3; -2\\sqrt{6})$.`,
      },
    ],
    exercises: [
      {
        id: 'm10_l9_q1',
        topicTag: 'elip_truc_lon',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Độ dài trục lớn của Elip sau bằng:',
        formula: '(E): \\; \\frac{x^2}{16} + \\frac{y^2}{9} = 1',
        options: [
          { id: 'a', label: 'A', text: '4' },
          { id: 'b', label: 'B', text: '6' },
          { id: 'c', label: 'C', text: '8' },
          { id: 'd', label: 'D', text: '16' },
        ],
        hint: 'Từ a² = 16 tìm a, rồi tính độ dài trục lớn là 2a.',
        correctOptionId: 'c',
        explanation: 'Ta có a² = 16 ⇒ a = 4. Do đó độ dài trục lớn là 2a = 8.',
      },
      {
        id: 'm10_l9_q2',
        topicTag: 'elip_tieu_diem',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tọa độ hai tiêu điểm của Elip sau là:',
        formula: '(E): \\; \\frac{x^2}{25} + \\frac{y^2}{16} = 1',
        options: [
          { id: 'a', label: 'A', text: 'F₁(−3; 0), F₂(3; 0)' },
          { id: 'b', label: 'B', text: 'F₁(−4; 0), F₂(4; 0)' },
          { id: 'c', label: 'C', text: 'F₁(−5; 0), F₂(5; 0)' },
          { id: 'd', label: 'D', text: 'F₁(0; −3), F₂(0; 3)' },
        ],
        hint: 'Với Elip, tính c = √(a² − b²).',
        correctOptionId: 'a',
        explanation: 'Ta có a² = 25, b² = 16 ⇒ c = √(25 − 16) = 3. Hai tiêu điểm là F₁(−3; 0) và F₂(3; 0).',
      },
      {
        id: 'm10_l9_q3',
        topicTag: 'hypebol_tieu_cu',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tiêu cự của Hypebol sau bằng:',
        formula: '(H): \\; \\frac{x^2}{9} - \\frac{y^2}{16} = 1',
        options: [
          { id: 'a', label: 'A', text: '5' },
          { id: 'b', label: 'B', text: '6' },
          { id: 'c', label: 'C', text: '8' },
          { id: 'd', label: 'D', text: '10' },
        ],
        hint: 'Với Hypebol, tính c = √(a² + b²) rồi nhân đôi để tìm tiêu cự 2c.',
        correctOptionId: 'd',
        explanation: 'Ta có a² = 9, b² = 16 ⇒ c = √(9 + 16) = 5. Vậy tiêu cự là 2c = 10.',
      },
      {
        id: 'm10_l9_q4',
        topicTag: 'parabol_tieu_diem',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Tiêu điểm F và phương trình đường chuẩn Δ của Parabol (P): y² = 12x là:',
        options: [
          { id: 'a', label: 'A', text: 'F(3; 0), Δ: x = −3' },
          { id: 'b', label: 'B', text: 'F(6; 0), Δ: x = −6' },
          { id: 'c', label: 'C', text: 'F(−3; 0), Δ: x = 3' },
          { id: 'd', label: 'D', text: 'F(0; 3), Δ: y = −3' },
        ],
        hint: 'Đồng nhất y² = 12x với y² = 2px để tìm p, sau đó lấy p/2.',
        correctOptionId: 'a',
        explanation: 'Ta có 2p = 12 ⇒ p = 6 ⇒ p/2 = 3. Do đó tiêu điểm F(3; 0) và đường chuẩn Δ: x = −3.',
      },
      {
        id: 'm10_l9_q5',
        topicTag: 'lap_pt_elip',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Phương trình chính tắc của Elip (E) có độ dài trục lớn bằng 10 và tiêu cự bằng 6 là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{x^2}{25} + \\frac{y^2}{16} = 1' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{x^2}{25} + \\frac{y^2}{9} = 1' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{x^2}{100} + \\frac{y^2}{36} = 1' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{x^2}{25} + \\frac{y^2}{34} = 1' },
        ],
        hint: 'Tìm a = 5, c = 3 rồi suy ra b² = a² − c².',
        correctOptionId: 'a',
        explanation: 'Ta có 2a = 10 ⇒ a = 5; 2c = 6 ⇒ c = 3. Suy ra b² = a² − c² = 25 − 9 = 16. Vậy (E): x²/25 + y²/16 = 1.',
      },
      {
        id: 'm10_l9_q6',
        topicTag: 'hypebol_tiem_can',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Phương trình hai đường tiệm cận của Hypebol sau là:',
        formula: '(H): \\; \\frac{x^2}{4} - \\frac{y^2}{9} = 1',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y = \\pm \\frac{2}{3}x' },
          { id: 'b', label: 'B', text: '', formula: 'y = \\pm \\frac{3}{2}x' },
          { id: 'c', label: 'C', text: '', formula: 'y = \\pm \\frac{9}{4}x' },
          { id: 'd', label: 'D', text: '', formula: 'y = \\pm \\frac{4}{9}x' },
        ],
        hint: 'Tiệm cận của Hypebol x²/a² − y²/b² = 1 là y = ±(b/a)x.',
        correctOptionId: 'b',
        explanation: 'Ta có a = 2, b = 3 nên hai đường tiệm cận là y = ±(b/a)x = ±(3/2)x.',
      },
      {
        id: 'm10_l9_q7',
        topicTag: 'lap_pt_parabol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Parabol (P): y² = 2px (p > 0) đi qua điểm M(2; 4). Phương trình chính tắc của (P) là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: 'y^2 = 4x' },
          { id: 'b', label: 'B', text: '', formula: 'y^2 = 8x' },
          { id: 'c', label: 'C', text: '', formula: 'y^2 = 16x' },
          { id: 'd', label: 'D', text: '', formula: 'y^2 = 2x' },
        ],
        hint: 'Thay tọa độ M(2; 4) vào phương trình y² = 2px để tìm 2p.',
        correctOptionId: 'b',
        explanation: 'Vì M(2; 4) ∈ (P) nên 4² = 2p·2 ⇔ 16 = 4p ⇔ p = 4 ⇒ 2p = 8. Vậy (P): y² = 8x.',
      },
      {
        id: 'm10_l9_q8',
        topicTag: 'dinh_nghia_elip',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Cho điểm M thuộc Elip (E): x²/36 + y²/20 = 1 có hai tiêu điểm F₁, F₂. Biết MF₁ = 5, độ dài MF₂ bằng:',
        options: [
          { id: 'a', label: 'A', text: '1' },
          { id: 'b', label: 'B', text: '7' },
          { id: 'c', label: 'C', text: '11' },
          { id: 'd', label: 'D', text: '31' },
        ],
        hint: 'Mọi điểm M ∈ (E) luôn thỏa mãn MF₁ + MF₂ = 2a.',
        correctOptionId: 'b',
        explanation: 'Ta có a² = 36 ⇒ a = 6 ⇒ 2a = 12. Vì MF₁ + MF₂ = 2a = 12 nên MF₂ = 12 − 5 = 7.',
      },
      {
        id: 'm10_l9_q9',
        topicTag: 'ban_kinh_qua_tieu_parabol',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Điểm M nằm trên Parabol (P): y² = 6x có khoảng cách đến tiêu điểm F bằng 4. Hoành độ của điểm M là:',
        options: [
          { id: 'a', label: 'A', text: '1,5' },
          { id: 'b', label: 'B', text: '2' },
          { id: 'c', label: 'C', text: '2,5' },
          { id: 'd', label: 'D', text: '3' },
        ],
        hint: 'Áp dụng công thức bán kính qua tiêu MF = x_M + p/2.',
        correctOptionId: 'c',
        explanation: 'Từ 2p = 6 ⇒ p = 3 ⇒ p/2 = 1,5. Ta có MF = x_M + p/2 = x_M + 1,5 = 4 ⇒ x_M = 2,5.',
      },
      {
        id: 'm10_l9_q10',
        topicTag: 'elip_tam_giac_vuong',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Cho Elip (E): x²/25 + y²/9 = 1 có hai tiêu điểm F₁, F₂. Điểm M thuộc (E) sao cho góc F₁MF₂ = 90°. Diện tích tam giác MF₁F₂ bằng:',
        options: [
          { id: 'a', label: 'A', text: '6' },
          { id: 'b', label: 'B', text: '9' },
          { id: 'c', label: 'C', text: '12' },
          { id: 'd', label: 'D', text: '18' },
        ],
        hint: 'Kết hợp MF₁ + MF₂ = 2a và định lý Pythagore MF₁² + MF₂² = (2c)² để tính tích MF₁·MF₂.',
        correctOptionId: 'b',
        explanation: 'Ta có a = 5, b = 3 ⇒ c = 4, nên MF₁ + MF₂ = 10 và F₁F₂ = 8. Tam giác MF₁F₂ vuông tại M ⇒ MF₁² + MF₂² = 64. Từ (MF₁ + MF₂)² = MF₁² + MF₂² + 2MF₁·MF₂ ⇒ 100 = 64 + 2MF₁·MF₂ ⇒ MF₁·MF₂ = 18. Do đó S = (1/2)MF₁·MF₂ = 9.',
      },
    ],
  },

  // BÀI 10
  {
    id: 'math10_l10',
    grade: 10,
    semester: 2,
    chapterTitle: 'Chương V & IX: Thống kê và Xác suất',
    lessonNumber: 10,
    title: 'Các số đặc trưng mẫu số liệu và Xác suất cổ điển',
    estimatedMins: 25,
    rewardXp: 70,
    rewardGold: 35,
    objectives: [
      'Tính được các số đặc trưng đo xu thế trung tâm (số trung bình, trung vị, tứ phân vị, mốt) của mẫu số liệu không ghép nhóm.',
      'Tính và hiểu ý nghĩa các số đặc trưng đo độ phân tán (khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn).',
      'Xác định không gian mẫu, biến cố, biến cố đối và tính xác suất theo định nghĩa cổ điển kết hợp đại số tổ hợp.',
    ],
    markdownContent: `## I. Các số đặc trưng đo Xu thế trung tâm
Cho mẫu số liệu gồm $n$ giá trị $x_1, x_2, \\dots, x_n$ (đã sắp xếp không giảm khi tìm trung vị và tứ phân vị):
- **Số trung bình cộng:** $\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}$.
- **Trung vị ($M_e$):**
  - Nếu $n$ lẻ: $M_e$ là giá trị đứng chính giữa.
  - Nếu $n$ chẵn: $M_e$ là trung bình cộng của hai giá trị đứng giữa.
- **Tứ phân vị ($Q_1, Q_2, Q_3$):** $Q_2 = M_e$; $Q_1$ là trung vị của nửa số liệu bên trái $Q_2$; $Q_3$ là trung vị của nửa số liệu bên phải $Q_2$ (không tính $Q_2$ nếu $n$ lẻ).
- **Mốt ($M_o$):** giá trị có tần số xuất hiện lớn nhất trong mẫu.

## II. Các số đặc trưng đo Độ phân tán
- **Khoảng biến thiên:** $R = x_{\\max} - x_{\\min}$.
- **Khoảng tứ phân vị:** $\\Delta_Q = Q_3 - Q_1$ (đo mức độ phân tán của 50% số liệu ở giữa, không bị ảnh hưởng bởi giá trị bất thường).
- **Phương sai ($s^2$) và Độ lệch chuẩn ($s$):**
$$s^2 = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2, \\qquad s = \\sqrt{s^2}$$
  Phương sai và độ lệch chuẩn càng nhỏ thì số liệu càng tập trung quanh giá trị trung bình.

## III. Xác suất theo Định nghĩa cổ điển
- **Không gian mẫu $\\Omega$:** tập hợp tất cả các kết quả có thể xảy ra của phép thử ngẫu nhiên (các kết quả đồng khả năng).
- **Biến cố $A$** là một tập con của $\\Omega$. **Xác suất của biến cố $A$:**

$$P(A) = \\frac{n(A)}{n(\\Omega)} \\qquad (0 \\le P(A) \\le 1)$$

- **Biến cố đối** $\\overline{A} = \\Omega \\setminus A$ (biến cố "$A$ không xảy ra") luôn thỏa mãn:
$$P(A) + P(\\overline{A}) = 1 \\implies P(A) = 1 - P(\\overline{A})$$
  (Rất hiệu quả cho các bài toán có cụm từ **"ít nhất một"**).

> **Lưu ý lỗi sai thường gặp:** Quên **sắp xếp mẫu số liệu theo thứ tự không giảm** trước khi tìm trung vị $M_e$ và tứ phân vị $Q_1, Q_3$. Trong bài toán xác suất, cần đảm bảo $n(A)$ và $n(\\Omega)$ được đếm theo **cùng một mô hình** (cùng có thứ tự bằng chỉnh hợp/quy tắc nhân, hoặc cùng không thứ tự bằng tổ hợp).`,
    examples: [
      {
        id: 'ex_m10_10_1',
        title: 'Ví dụ 1: Tìm trung bình, tứ phân vị và khoảng tứ phân vị',
        problemMd: 'Cho mẫu số liệu đã sắp xếp: $2; \\; 4; \\; 5; \\; 6; \\; 8; \\; 8; \\; 9$. Tính số trung bình $\\bar{x}$, các tứ phân vị $Q_1, Q_2, Q_3$, khoảng tứ phân vị $\\Delta_Q$ và mốt $M_o$.',
        solutionMd: `Mẫu có $n = 7$ giá trị:
1. Số trung bình: $\\bar{x} = \\frac{2 + 4 + 5 + 6 + 8 + 8 + 9}{7} = \\frac{42}{7} = 6$.
2. Trung vị (phần tử thứ 4): $Q_2 = 6$.
3. Nửa bên trái là $\\{2; 4; 5\\} \\implies Q_1 = 4$. Nửa bên phải là $\\{8; 8; 9\\} \\implies Q_3 = 8$.
4. Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 = 8 - 4 = 4$. Mốt là $M_o = 8$ (xuất hiện 2 lần).`,
      },
      {
        id: 'ex_m10_10_2',
        title: 'Ví dụ 2: Tính xác suất phép thử gieo hai con xúc xắc',
        problemMd: 'Gieo một con xúc xắc cân đối đồng chất hai lần liên tiếp. Tính xác suất của biến cố $A$: "Tổng số chấm trong hai lần gieo bằng $7$".',
        solutionMd: `1. Mỗi lần gieo có $6$ kết quả, nên số phần tử không gian mẫu là $n(\\Omega) = 6 \\times 6 = 36$.
2. Các cặp kết quả có tổng bằng $7$ là: $(1; 6), (2; 5), (3; 4), (4; 3), (5; 2), (6; 1) \\implies n(A) = 6$.
3. Xác suất cần tìm là: $P(A) = \\frac{6}{36} = \\frac{1}{6}$.`,
      },
      {
        id: 'ex_m10_10_3',
        title: 'Ví dụ 3: Dùng biến cố đối kết hợp tổ hợp tính xác suất',
        problemMd: 'Một hộp chứa $5$ viên bi đỏ và $4$ viên bi xanh. Lấy ngẫu nhiên đồng thời $3$ viên bi. Tính xác suất để lấy được ít nhất $1$ viên bi đỏ.',
        solutionMd: `1. Không gian mẫu chọn $3$ bi trong $9$ bi: $n(\\Omega) = C_9^3 = 84$.
2. Xét biến cố đối $\\overline{A}$: "Không có viên bi đỏ nào" (tức cả $3$ viên đều màu xanh):
$$n(\\overline{A}) = C_4^3 = 4$$
3. Vậy xác suất của biến cố $A$ là:
$$P(A) = 1 - P(\\overline{A}) = 1 - \\frac{4}{84} = 1 - \\frac{1}{21} = \\frac{20}{21}$$`,
      },
    ],
    exercises: [
      {
        id: 'm10_l10_q1',
        topicTag: 'so_trung_binh',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Số trung bình cộng của mẫu số liệu {4; 6; 7; 8; 10} bằng:',
        options: [
          { id: 'a', label: 'A', text: '6' },
          { id: 'b', label: 'B', text: '7' },
          { id: 'c', label: 'C', text: '7,5' },
          { id: 'd', label: 'D', text: '8' },
        ],
        hint: 'Cộng cả 5 giá trị rồi chia cho 5.',
        correctOptionId: 'b',
        explanation: 'Số trung bình cộng là (4 + 6 + 7 + 8 + 10) / 5 = 35 / 5 = 7.',
      },
      {
        id: 'm10_l10_q2',
        topicTag: 'trung_vi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Trung vị của mẫu số liệu đã sắp xếp {3; 5; 7; 8; 11; 14} là:',
        options: [
          { id: 'a', label: 'A', text: '7' },
          { id: 'b', label: 'B', text: '7,5' },
          { id: 'c', label: 'C', text: '8' },
          { id: 'd', label: 'D', text: '8,5' },
        ],
        hint: 'Mẫu có 6 (số chẵn) giá trị nên trung vị là trung bình cộng của số thứ 3 và thứ 4.',
        correctOptionId: 'b',
        explanation: 'Vì n = 6 là số chẵn nên M_e = (7 + 8) / 2 = 7,5.',
      },
      {
        id: 'm10_l10_q3',
        topicTag: 'khong_gian_mau',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Gieo một đồng xu cân đối hai lần liên tiếp. Số phần tử của không gian mẫu Ω là:',
        options: [
          { id: 'a', label: 'A', text: '2' },
          { id: 'b', label: 'B', text: '3' },
          { id: 'c', label: 'C', text: '4' },
          { id: 'd', label: 'D', text: '6' },
        ],
        hint: 'Mỗi lần gieo có 2 khả năng (Sấp hoặc Ngửa).',
        correctOptionId: 'c',
        explanation: 'Ω = {SS, SN, NS, NN}, suy ra n(Ω) = 2 × 2 = 4.',
      },
      {
        id: 'm10_l10_q4',
        topicTag: 'xac_suat_co_dien',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 1,
        prompt: 'Gieo một con xúc xắc cân đối đồng chất một lần. Xác suất để mặt xuất hiện có số chấm là số chẵn bằng:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{6}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{1}{3}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{1}{2}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{2}{3}' },
        ],
        hint: 'Các mặt có số chấm chẵn là {2; 4; 6}.',
        correctOptionId: 'c',
        explanation: 'n(Ω) = 6 và biến cố A = {2; 4; 6} có n(A) = 3. Vậy P(A) = 3/6 = 1/2.',
      },
      {
        id: 'm10_l10_q5',
        topicTag: 'khoang_tu_phan_vi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tìm khoảng tứ phân vị Δ_Q của mẫu số liệu sau: 12; 15; 17; 18; 20; 22; 25.',
        options: [
          { id: 'a', label: 'A', text: '5' },
          { id: 'b', label: 'B', text: '7' },
          { id: 'c', label: 'C', text: '10' },
          { id: 'd', label: 'D', text: '13' },
        ],
        hint: 'Tìm Q₁ (trung vị nửa dưới) và Q₃ (trung vị nửa trên) rồi tính Δ_Q = Q₃ − Q₁.',
        correctOptionId: 'b',
        explanation: 'Mẫu có 7 giá trị nên Q₂ = 18. Nửa dưới {12; 15; 17} cho Q₁ = 15; nửa trên {20; 22; 25} cho Q₃ = 22. Vậy Δ_Q = 22 − 15 = 7.',
      },
      {
        id: 'm10_l10_q6',
        topicTag: 'phuong_sai',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Tính phương sai s² của mẫu số liệu {2; 4; 6; 8}.',
        options: [
          { id: 'a', label: 'A', text: '4' },
          { id: 'b', label: 'B', text: '5' },
          { id: 'c', label: 'C', text: '6' },
          { id: 'd', label: 'D', text: '20' },
        ],
        hint: 'Tính số trung bình x̄ = 5 trước, sau đó dùng s² = (1/4) Σ(xᵢ − x̄)².',
        correctOptionId: 'b',
        explanation: 'Số trung bình x̄ = (2 + 4 + 6 + 8)/4 = 5. Phương sai s² = [(2 − 5)² + (4 − 5)² + (6 − 5)² + (8 − 5)²]/4 = (9 + 1 + 1 + 9)/4 = 5.',
      },
      {
        id: 'm10_l10_q7',
        topicTag: 'xac_suat_to_hop',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Một hộp có 6 viên bi đỏ và 4 viên bi xanh. Lấy ngẫu nhiên đồng thời 2 viên bi. Xác suất để cả 2 viên bi đều màu đỏ là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{3}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{2}{5}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{3}{5}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{2}{15}' },
        ],
        hint: 'Tính n(Ω) = C₁₀² và n(A) = C₆².',
        correctOptionId: 'a',
        explanation: 'Ta có n(Ω) = C₁₀² = 45 và n(A) = C₆² = 15. Vậy P(A) = 15/45 = 1/3.',
      },
      {
        id: 'm10_l10_q8',
        topicTag: 'xac_suat_xuc_xac',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 2,
        prompt: 'Gieo đồng thời hai con xúc xắc cân đối đồng chất. Xác suất để tổng số chấm trên hai con xúc xắc bằng 8 là:',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{9}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{5}{36}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{1}{6}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{7}{36}' },
        ],
        hint: 'Liệt kê các cặp (a; b) với a, b ∈ {1, ..., 6} sao cho a + b = 8.',
        correctOptionId: 'b',
        explanation: 'n(Ω) = 36. Các cặp thỏa mãn a + b = 8 là (2; 6), (3; 5), (4; 4), (5; 3), (6; 2) — gồm 5 kết quả. Vậy P = 5/36.',
      },
      {
        id: 'm10_l10_q9',
        topicTag: 'xac_suat_bien_co_doi',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Một tổ gồm 6 học sinh nam và 4 học sinh nữ. Chọn ngẫu nhiên 3 học sinh đi trực ban. Tính xác suất để trong 3 học sinh được chọn có ÍT NHẤT 1 học sinh nữ.',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{1}{6}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{2}{3}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{5}{6}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{11}{12}' },
        ],
        hint: 'Dùng biến cố đối: "Cả 3 học sinh được chọn đều là nam".',
        correctOptionId: 'c',
        explanation: 'n(Ω) = C₁₀³ = 120. Biến cố đối Ā ("cả 3 đều là nam") có n(Ā) = C₆³ = 20. Do đó P(A) = 1 − 20/120 = 1 − 1/6 = 5/6.',
      },
      {
        id: 'm10_l10_q10',
        topicTag: 'xac_suat_chia_het',
        type: QuestionType.SINGLE_CHOICE,
        difficulty: 3,
        prompt: 'Chọn ngẫu nhiên một số nguyên dương từ 1 đến 30. Tính xác suất để số được chọn chia hết cho 3 HOẶC chia hết cho 5.',
        options: [
          { id: 'a', label: 'A', text: '', formula: '\\frac{8}{15}' },
          { id: 'b', label: 'B', text: '', formula: '\\frac{7}{15}' },
          { id: 'c', label: 'C', text: '', formula: '\\frac{2}{5}' },
          { id: 'd', label: 'D', text: '', formula: '\\frac{1}{2}' },
        ],
        hint: 'Đếm số bội của 3, số bội của 5 rồi trừ đi số bội chung của 15 (tránh đếm lặp).',
        correctOptionId: 'b',
        explanation: 'Từ 1 đến 30 có 10 số chia hết cho 3, 6 số chia hết cho 5, và 2 số chia hết cho cả 3 và 5 (là 15 và 30). Số phần tử của biến cố là 10 + 6 − 2 = 14. Vậy xác suất cần tìm là 14/30 = 7/15.',
      },
    ],
  },
];
