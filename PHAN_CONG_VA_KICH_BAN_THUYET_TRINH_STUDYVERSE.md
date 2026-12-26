# PHÂN CÔNG NHIỆM VỤ CHI TIẾT & KỊCH BẢN THUYẾT TRÌNH DỰ ÁN STUDYVERSE
**Cuộc thi “Học sinh, sinh viên với ý tưởng khởi nghiệp” lần thứ IX (SV_STARTUP)**  
**Đơn vị:** Trường THPT Chuyên Thái Nguyên — Lớp Tin 11  
**Khối dự thi:** Khối THPT • **Lĩnh vực:** c) Giáo dục  
**Khớp 100% với bản trình chiếu:** `STUDYVERSE_PitchDeck_QuocGia_Final.pptx` (12 slide)  
**Sản phẩm trực tuyến:** https://studyversev2.vercel.app

---

## PHẦN I. PHÂN CÔNG NHIỆM VỤ CHI TIẾT TỪNG THÀNH VIÊN

### 1. Bảng tổng hợp nhân sự & vai trò
| STT | Họ và tên (Tin 11) | Vai trò chính | Mảng sở hữu trong dự án | Slide phụ trách | Nhiệm vụ sân khấu |
| :---: | :--- | :--- | :--- | :---: | :--- |
| 1 | **Nguyễn Hữu Trường** | Trưởng nhóm – Kiến trúc | Ý tưởng tổng thể, kiến trúc Monorepo, xác thực tài khoản SHA-256, trang quản trị `/admin` | 01, 02, 08, 11, 12 | Mở bài, chốt bài, điều phối Q&A |
| 2 | **Kiều Phạm Bảo An** | Kiểm thử & chỉnh sửa | Kiểm thử toàn bộ 18 tuyến trang, rà soát độ chính xác toán học 30 bài giảng (90 ví dụ, 300 câu nền), chuẩn hóa câu chữ | 04, 05 | Thuyết trình giải pháp & kiểm chứng chất lượng |
| 3 | **Đoàn Sơn Lâm** | Kỹ thuật & xây dựng | Bản đồ kiến thức 6–12, bộ tự sinh đề 3 phần chuẩn Bộ GDĐT 2025 (102+ mẫu), đánh giá 4 kỳ & ôn tập liên tục | 06 | Thuyết trình lõi công nghệ + **Demo trực tiếp** |
| 4 | **Nguyễn Song Hào** | Kỹ thuật & marketing | Cộng đồng học thuật KaTeX, hệ thống huy hiệu, góp ý 1–5 sao, cài đặt giao diện/song ngữ, phân tích đối thủ & tài chính | 07, 10 | Thuyết trình lợi thế cạnh tranh, tài chính & tác động |
| 5 | **Nguyễn Thế Lâm** | Marketing & điều hướng | Hướng dẫn tân thủ 4 bước, phân tích thị trường TAM/SAM/SOM, mô hình kinh doanh BMC, kế hoạch truyền thông & video | 03, 09 | Thuyết trình vấn đề, thị trường, BMC + **Điều khiển slide** |

**Giáo viên hướng dẫn (Tổ Toán – Trường THPT Chuyên Thái Nguyên):**
- **Cô Đàm Thị Điểm:** Cố vấn chuyên môn Toán học GDPT 2018, thẩm định định hướng sư phạm và cấu trúc đề thi 3 phần.
- **Cô Nguyễn Thị Nhung:** Cố vấn chuyên môn Toán học, rà soát chất lượng học liệu và đồng hành hoàn thiện hồ sơ dự thi.

---

### 2. Chi tiết nhiệm vụ của từng thành viên

#### Thành viên 1: Nguyễn Hữu Trường (Trưởng nhóm – Kiến trúc hệ thống)
- **Nhiệm vụ xây dựng dự án:**
  - Khởi xướng ý tưởng STUDYVERSE và định hình triết lý sản phẩm (*tự học chuẩn hóa thay vì gamification rỗng*).
  - Thiết kế kiến trúc **Modular Monolith + Monorepo** (`apps/website`, `packages/shared`, `apps/server` sẵn sàng GĐ 2).
  - Xây dựng cơ chế đăng ký/đăng nhập bảo mật băm mật khẩu **SHA-256**, lưu phiên đăng nhập và phân quyền tài khoản quản trị (`/admin`).
  - Xây dựng bảng điều khiển `/admin` (quản lý tài khoản, đọc góp ý, nạp/chỉnh sửa học liệu từ tệp `.md`).
  - Quản trị kho mã nguồn GitHub (giấy phép mở MIT), nhánh `main`/`develop` và triển khai trực tuyến trên Vercel.
- **Nhiệm vụ chuẩn bị thi & trình chiếu:**
  - Duyệt tổng thể hồ sơ thuyết minh, slide và thống nhất thời lượng toàn đội.
  - Đứng vị trí trung tâm khi thuyết trình: mở màn tạo ấn tượng, trình bày kiến trúc/rủi ro (Slide 08), chốt tầm nhìn (Slide 11–12).
  - Làm **điều phối viên Q&A**: nghe câu hỏi Giám khảo, trả lời phần chiến lược/kiến trúc/pháp lý AI và chuyển mic đúng người cho các câu hỏi chuyên sâu.

#### Thành viên 2: Kiều Phạm Bảo An (Kiểm thử & Chỉnh sửa học liệu)
- **Nhiệm vụ xây dựng dự án:**
  - Lập kịch bản kiểm thử và chạy kiểm tra thực tế trên **18/18 tuyến trang** (cả máy tính và điện thoại, chế độ sáng/kem/tối, tiếng Việt/tiếng Anh).
  - Rà soát toàn bộ nội dung học thuật của **30 bài giảng Toán 10–12**, **90 ví dụ giải từng bước** và **300 câu luyện tập nền** (đảm bảo đúng chuẩn GDPT 2018, công thức KaTeX không lỗi hiển thị, đúng tỉ lệ 4 dễ – 4 trung bình – 2 khó).
  - Biên tập, chuẩn hóa toàn bộ câu từ giao diện theo phong cách học thuật nghiêm túc, thân thiện với học sinh THPT.
- **Nhiệm vụ chuẩn bị thi & trình chiếu:**
  - Kiểm tra lần cuối chính tả, số liệu, căn lề trên cả file PDF thuyết minh và 12 slide Pitch Deck.
  - Trình bày **Slide 04 & Slide 05**: giải thích rõ vòng lặp tự học 5 bước và chứng minh sản phẩm đã chạy thật, đã được kiểm thử kỹ lưỡng.
  - Phụ trách Q&A về **chất lượng học liệu, tính sư phạm và quy trình kiểm chứng toán học**.

#### Thành viên 3: Đoàn Sơn Lâm (Kỹ thuật & Xây dựng lõi sản phẩm)
- **Nhiệm vụ xây dựng dự án:**
  - Xây dựng **Bản đồ kiến thức đa khối (lớp 6 đến lớp 12 × 6 môn)**, mở sâu toàn bộ phân khu Toán 10–12 và đặt kiến trúc chờ sẵn cho khối 6–9 cùng 5 môn còn lại.
  - Phát triển **Bộ tự sinh đề tham số hóa (102+ khuôn mẫu tách biệt theo từng bài học)**: tách 100% Đại số – Hình học – Xác suất (0% lạc đề), chống trùng 2 tầng, cấp mã đề riêng.
  - Xây dựng cấu trúc **Đề thi thử Tốt nghiệp THPT 3 phần chuẩn Bộ GDĐT 2025** (12 câu 4 lựa chọn + 4 câu Đúng/Sai 16 ý + 6 câu Trả lời ngắn, chấm tự động thang 10 điểm).
  - Xây dựng **Phòng đánh giá định kỳ 4 kỳ (GK1–CK2)**, chuyên đề nâng cao, chế độ **ôn tập liên tục không lặp đề** và cơ chế **Báo cáo lỗ hổng kiến thức**.
- **Nhiệm vụ chuẩn bị thi & trình chiếu:**
  - Trình bày **Slide 06** — slide "ăn điểm" công nghệ mạnh nhất của bài thi.
  - Chịu trách nhiệm **trình diễn trực tiếp (Live Demo)** trên web `studyversev2.vercel.app` (bấm sinh đề mới tại chỗ để Giám khảo thấy đề đổi tham số, không trùng, chấm điểm và trả lời giải ngay lập tức).
  - Phụ trách Q&A về **thuật toán tự sinh đề, chống trùng, cách mở rộng sang Lý/Hóa/Văn/Sử**.

#### Thành viên 4: Nguyễn Song Hào (Kỹ thuật & Marketing)
- **Nhiệm vụ xây dựng dự án:**
  - Xây dựng không gian **Cộng đồng học thuật hỗ trợ gõ công thức KaTeX**, cho phép học sinh chia sẻ lời giải, bài viết ôn tập.
  - Xây dựng **Hệ thống huy hiệu thành tích** và bảng xếp hạng theo tuần/tháng/học kỳ để duy trì động lực tự học.
  - Xây dựng hệ thống **Góp ý & Đánh giá 1–5 sao** và trang **Cài đặt cá nhân hóa** (chế độ màu sáng/kem/tối, song ngữ Việt–Anh, cỡ chữ).
  - Nghiên cứu đối thủ cạnh tranh, xây dựng bảng so sánh lợi thế và bảng dự toán chi phí vận hành tinh gọn.
- **Nhiệm vụ chuẩn bị thi & trình chiếu:**
  - Trình bày **Slide 07 & Slide 10**: làm bật sự khác biệt giữa STUDYVERSE với web tĩnh/AI phổ thông, minh bạch việc dùng AI, trình bày cấu trúc chi phí 1–2,5 triệu/tháng và tác động xã hội (ESG).
  - Phụ trách Q&A về **cạnh tranh thị trường, mô hình giữ chân người dùng, chi phí vận hành và khả năng duy trì miễn phí**.

#### Thành viên 5: Nguyễn Thế Lâm (Marketing & Điều hướng trải nghiệm)
- **Nhiệm vụ xây dựng dự án:**
  - Thiết kế **luồng hướng dẫn tân thủ 4 bước (Onboarding Guide)** giúp học sinh mới biết cách tự học, làm bài và đặt mục tiêu ngay lần đầu truy cập.
  - Khảo sát và tổng hợp **nỗi đau tự học của học sinh THPT**, xây dựng mô hình quy mô thị trường **TAM – SAM – SOM** và **Business Model Canvas (9 khối)**.
  - Xây dựng kế hoạch truyền thông nội bộ (Đoàn trường, CLB STEM/Tin học/Toán) và sản xuất **video giới thiệu sản phẩm** (tối đa 3 phút, 720p+ theo Phụ lục 02 Bộ GDĐT).
- **Nhiệm vụ chuẩn bị thi & trình chiếu:**
  - Trình bày **Slide 03 & Slide 09**: đặt vấn đề thực tiễn thuyết phục, giải thích rõ thị trường và mô hình kinh doanh 9 khối.
  - Phụ trách **điều khiển chuyển slide (clicker/laptop)** xuyên suốt phần thi của cả đội (đảm bảo chuyển slide khớp nhịp nói của từng bạn, không bị trễ hay bấm nhầm).
  - Phụ trách Q&A về **chiến lược tiếp cận người dùng (Go-to-Market), đối tượng chi trả (phụ huynh/trường học) và truyền thông**.

---

## PHẦN II. LỊCH TRÌNH THUYẾT TRÌNH THEO 12 SLIDE (TỔNG ~7 PHÚT 45 GIÂY)

> **Lưu ý điều chỉnh thời gian:**
> - **Bản chuẩn vòng Chung kết (7–8 phút):** Nói đầy đủ kịch bản bên dưới.
> - **Bản rút gọn (5 phút):** Rút gọn mỗi slide 10–15 giây (bỏ các ví dụ liệt kê phụ ở Slide 04, 06, 09; giữ nguyên số liệu chính và thông điệp cốt lõi).

| Slide | Chủ đề chính | Người trình bày | Thời lượng |
| :---: | :--- | :--- | :---: |
| **01** | Trang bìa & Lời chào mở màn | Nguyễn Hữu Trường | 20 giây |
| **02** | Tổng quan dự án, ý nghĩa tên gọi & Đội ngũ | Nguyễn Hữu Trường | 35 giây |
| **03** | Vấn đề thực tiễn & Thị trường TAM–SAM–SOM | Nguyễn Thế Lâm | 45 giây |
| **04** | Giải pháp sư phạm 5 bước khép kín | Kiều Phạm Bảo An | 40 giây |
| **05** | Minh chứng sản phẩm trực tuyến (18/18 trang) | Kiều Phạm Bảo An | 30 giây |
| **06** | Đột phá công nghệ: Tự sinh đề 3 phần & Ôn tập liên tục | Đoàn Sơn Lâm | 65 giây |
| **07** | Lợi thế cạnh tranh & Trung thực học thuật | Nguyễn Song Hào | 50 giây |
| **08** | Kiến trúc hệ thống 3 tầng & Quản trị rủi ro | Nguyễn Hữu Trường | 50 giây |
| **09** | Mô hình kinh doanh (Business Model Canvas 9 khối) | Nguyễn Thế Lâm | 45 giây |
| **10** | Tài chính tinh gọn, Go-to-Market & Tác động xã hội | Nguyễn Song Hào | 45 giây |
| **11** | Lộ trình 3 giai đoạn & Tầm nhìn dài hạn | Nguyễn Hữu Trường | 30 giây |
| **12** | Lời cảm ơn & Mời trải nghiệm thực tế | Nguyễn Hữu Trường | 15 giây |
| | **TỔNG CỘNG** | **5 thành viên phối hợp nhịp nhàng** | **~7 phút 50 giây** |

---

## PHẦN III. KỊCH BẢN THUYẾT TRÌNH CHI TIẾT THEO TỪNG NGƯỜI

*(Ký hiệu trong ngoặc vuông `[...]` là hành động sân khấu / tương tác với màn hình, KHÔNG đọc thành tiếng.)*

---

### SLIDE 01 — LỜI CHÀO MỞ MÀN (20 giây)
- **Người trình bày:** **Nguyễn Hữu Trường** (Trưởng nhóm)
- **Điều khiển slide:** Nguyễn Thế Lâm (giữ Slide 01)
- **Hành động:** `[Cả 5 thành viên đứng ngay ngắn, cúi chào đồng đều trước khi Trường bắt đầu nói. Giọng dõng dạc, tự tin, nhìn bao quát Hội đồng Giám khảo.]`

> **Lời thoại (Nguyễn Hữu Trường):**
> “Kính thưa Quý Hội đồng Giám khảo, Quý Thầy Cô giáo và Quý Đại biểu!
> Chúng em là nhóm học sinh lớp Tin 11 đến từ Trường THPT Chuyên Thái Nguyên, dưới sự hướng dẫn của cô Đàm Thị Điểm và cô Nguyễn Thị Nhung — Tổ Toán.
> Hôm nay, chúng em rất vinh dự được mang đến Cuộc thi *Học sinh, sinh viên với ý tưởng khởi nghiệp lần thứ IX* dự án **STUDYVERSE** — nền tảng tự học tương tác, tự sinh đề luyện tập chuẩn chương trình GDPT 2018 và đánh giá năng lực dành cho học sinh THPT.”

`[Thế Lâm chuyển sang Slide 02]`

---

### SLIDE 02 — TỔNG QUAN DỰ ÁN & ĐỘI NGŨ (35 giây)
- **Người trình bày:** **Nguyễn Hữu Trường**
- **Hành động:** `[Tay chỉ nhẹ về phía 3 thẻ chỉ số nổi bật bên trái, sau đó hướng về phía đội ngũ.]`

> **Lời thoại (Nguyễn Hữu Trường):**
> “Thưa Quý Giám khảo, cái tên **STUDYVERSE** là sự kết hợp giữa *Study* — việc tự học bài bản, và *Universe* — một không gian tri thức đa khối liên thông từ lớp 6 đến lớp 12.
> Khác với những dự án dừng ở mức bản vẽ ý tưởng, STUDYVERSE hiện đã là một sản phẩm mã nguồn mở theo giấy phép MIT **đang vận hành trực tuyến** tại địa chỉ `studyversev2.vercel.app`. Hệ thống biên dịch 0 lỗi trên **18 tuyến trang**, tích hợp sẵn **30 bài giảng Toán 10–12**, **90 ví dụ giải chi tiết**, **300 câu luyện tập nền** và hơn **102 khuôn mẫu tự sinh đề động**.
> Toàn bộ nền tảng này được xây dựng bởi 5 thành viên lớp Tin 11 chúng em với phân công rõ ràng từ kiến trúc, kiểm thử, kỹ thuật đến truyền thông.
> Vậy điều gì đã thôi thúc chúng em xây dựng STUDYVERSE? Xin mời bạn **Nguyễn Thế Lâm** chia sẻ về bài toán thực tiễn mà học sinh THPT đang đối mặt.”

`[Trường trao mic cho Thế Lâm. Thế Lâm bấm chuyển sang Slide 03]`

---

### SLIDE 03 — VẤN ĐỀ THỰC TIỄN & QUY MÔ THỊ TRƯỜNG (45 giây)
- **Người trình bày:** **Nguyễn Thế Lâm** (Marketing & Điều hướng)
- **Hành động:** `[Đứng tự tin, nhấn mạnh 3 điểm nghẽn bên trái rồi đưa tay chỉ sang 3 tầng TAM – SAM – SOM bên phải.]`

> **Lời thoại (Nguyễn Thế Lâm):**
> “Kính thưa Quý Giám khảo, là những học sinh THPT trực tiếp học theo chương trình GDPT 2018, chúng em nhận thấy 3 điểm nghẽn rất rõ khi tự học:
> **Thứ nhất**, học liệu bị phân mảnh theo 3 bộ sách giáo khoa, thiếu một lộ trình liên thông từ lớp 10 đến lớp 12.
> **Thứ hai**, các kho đề hiện nay phần lớn là đề PDF tĩnh, lặp đi lặp lại, rất ít nền tảng đáp ứng chuẩn cấu trúc đề thi Tốt nghiệp THPT 3 phần mới của Bộ GDĐT từ năm 2025.
> **Thứ ba**, khi gặp bài khó, nhiều bạn có thói quen dùng AI để chép luôn đáp án thay vì tự tư duy, dẫn đến học trước quên sau mà không biết mình đang hổng ở chuyên đề nào.
>
> Về quy mô thị trường, theo ước tính sơ bộ, tổng thị trường **TAM** bao gồm khoảng 2,8 triệu học sinh THPT trên toàn quốc; thị trường mục tiêu **SAM** là khoảng 45.000 học sinh THPT tại tỉnh Thái Nguyên; và trong giai đoạn thí điểm đầu tiên, chúng em đặt mục tiêu **SOM** rất thực tế là tiếp cận 200 đến 500 học sinh tại Trường THPT Chuyên Thái Nguyên và các trường THPT trên địa bàn.
> Để giải quyết triệt để 3 điểm nghẽn này, STUDYVERSE hoạt động như thế nào? Xin mời bạn **Kiều Phạm Bảo An** trình bày.”

`[Thế Lâm trao mic cho Bảo An và chuyển sang Slide 04]`

---

### SLIDE 04 — GIẢI PHÁP SẢN PHẨM & CƠ CHẾ SƯ PHẠM 5 BƯỚC (40 giây)
- **Người trình bày:** **Kiều Phạm Bảo An** (Kiểm thử & Chỉnh sửa)
- **Hành động:** `[Đưa tay lướt theo sơ đồ 5 bước từ trái sang phải, nhấn mạnh thanh "Vòng phản hồi sư phạm".]`

> **Lời thoại (Kiều Phạm Bảo An):**
> “Kính thưa Quý Giám khảo, STUDYVERSE không phải là một trang web chỉ gom bài tập lên mạng. Chúng em thiết kế một **chu trình tự học 5 bước khép kín**:
> - **Bước 1 — Bản đồ kiến thức:** Tổ chức trực quan 7 khối từ lớp 6 đến lớp 12 với 6 môn học, trong đó giai đoạn 1 mở sâu toàn bộ Toán lớp 10, 11 và 12.
> - **Bước 2 — Kho bài giảng chuẩn hóa:** Gồm 30 bài giảng công thức toán KaTeX sắc nét, 90 ví dụ có nút ẩn/hiện lời giải để học sinh tự nháp trước, và 300 câu hỏi phân hóa đúng tỷ lệ 4 dễ – 4 trung bình – 2 khó.
> - **Bước 3 — Tự sinh đề động:** Tạo đề mới tức thì từ hơn 102 khuôn mẫu tách bài và đề thi thử 3 phần chuẩn Bộ GDĐT.
> - **Bước 4 — Đánh giá định kỳ:** Gồm 4 kỳ kiểm tra từ giữa kỳ I đến cuối kỳ II, chuyên đề nâng cao và chế độ ôn tập liên tục.
> - **Bước 5 — Chẩn đoán & Cộng đồng:** Ngay sau khi nộp bài, hệ thống xuất **Báo cáo lỗ hổng kiến thức**, chỉ rõ học sinh yếu chương nào để quay lại đúng bài giảng đó và sinh bộ 10 câu mới củng cố ngay lập tức.”

`[Thế Lâm chuyển sang Slide 05]`

---

### SLIDE 05 — MINH CHỨNG SẢN PHẨM THỰC TẾ (30 giây)
- **Người trình bày:** **Kiều Phạm Bảo An**
- **Hành động:** `[Chỉ vào 2 ảnh chụp giao diện thật trên slide.]`

> **Lời thoại (Kiều Phạm Bảo An):**
> “Trên màn hình là ảnh chụp thực tế từ sản phẩm đang chạy trực tuyến tại `studyversev2.vercel.app`.
> Bên trái là **Trang tổng quan học thuật** được thiết kế tối giản theo tông sáng dịu mắt để học lâu không mỏi mắt, chỉ giữ 4 mục điều hướng cốt lõi và menu 3 gạch gọn gàng.
> Bên phải là **Bản đồ kiến thức đa khối từ lớp 6 đến lớp 12**, hiển thị rõ phân khu Toán 10–12 đang mở và các khối/môn tiếp theo đã sẵn sàng kích hoạt theo lộ trình.
> Với vai trò kiểm thử, em đã trực tiếp rà soát toàn bộ 18 tuyến trang trên cả máy tính và điện thoại, đảm bảo biên dịch 0 lỗi TypeScript và hiển thị công thức toán chính xác.
> Tiếp theo, xin mời bạn **Đoàn Sơn Lâm** giới thiệu sâu hơn về điểm đột phá công nghệ cốt lõi của STUDYVERSE.”

`[Bảo An trao mic cho Sơn Lâm. Thế Lâm chuyển sang Slide 06]`

---

### SLIDE 06 — ĐỘT PHÁ CÔNG NGHỆ: TỰ SINH ĐỀ 3 PHẦN & ÔN TẬP LIÊN TỤC (65 giây)
- **Người trình bày:** **Đoàn Sơn Lâm** (Kỹ thuật & Xây dựng)
- **Hành động:** `[Nói chậm rãi, chắc chắn ở các con số. Nếu BTC cho phép Live Demo 20 giây ngay tại slide này hoặc cuối giờ, Sơn Lâm thao tác bấm "Sinh đề mới" trực tiếp trên trình duyệt.]`

> **Lời thoại (Đoàn Sơn Lâm):**
> “Kính thưa Quý Giám khảo, nếu các trang web ôn tập truyền thống chỉ hiển thị đi hiển thị lại vài chục đề cố định, thì điểm đột phá kỹ thuật lớn nhất của STUDYVERSE nằm ở **Bộ tự sinh đề tham số hóa chuẩn cấu trúc thi Tốt nghiệp THPT 2025 của Bộ GDĐT**.
>
> Mỗi lần học sinh bấm tạo đề, hệ thống tự động sinh một đề thi hoàn chỉnh thang **10 điểm** gồm đúng **3 phần**:
> - **Phần I — 12 câu trắc nghiệm 4 lựa chọn** (3,0 điểm): bao phủ Hình học Oxyz, tiệm cận xiên, mũ – lôgarit, tích phân và thống kê ghép nhóm.
> - **Phần II — 4 câu trắc nghiệm Đúng/Sai với 16 ý** (4,0 điểm): chấm lũy tiến đúng quy chế Bộ GDĐT (từ 0,1 lên 1,0 điểm/câu), gắn với các bài toán thực tế như chuyển động tăng giảm tốc, chẩn đoán y học Bayes hay 2 drone trong không gian Oxyz.
> - **Phần III — 6 câu trả lời ngắn điền số** (3,0 điểm): như quy hoạch tuyến tính, cực trị vệ tinh trên mặt cầu hay xác suất thực tế.
>
> Đằng sau bộ sinh đề này là **3 cơ chế kỹ thuật khác biệt**:
> **Một là**, tách biệt 100% phân môn — hơn 102 khuôn mẫu được gắn chặt theo từng bài học; chọn Hình học sẽ chỉ sinh câu Hình học, **0% lạc đề sang Đại số**.
> **Hai là**, chống trùng lặp 2 tầng — vừa khóa trùng trong cùng một đề, vừa lưu lịch sử qua các lần bấm, đồng thời cấp mã đề riêng kèm lời giải chi tiết sau khi nộp.
> **Ba là**, chế độ **ôn tập liên tục không lặp đề** — tự động tăng độ khó theo từng chặng từ nhận biết đến vận dụng cao và cho phép lọc riêng phân môn yếu để rèn sâu.
>
> Vậy so với các nền tảng hiện có trên thị trường, STUDYVERSE có lợi thế cạnh tranh gì? Xin mời bạn **Nguyễn Song Hào** trình bày.”

`[Sơn Lâm trao mic cho Song Hào. Thế Lâm chuyển sang Slide 07]`

---

### SLIDE 07 — LỢI THẾ CẠNH TRANH & TRUNG THỰC HỌC THUẬT (50 giây)
- **Người trình bày:** **Nguyễn Song Hào** (Kỹ thuật & Marketing)
- **Hành động:** `[Chỉ vào bảng so sánh 3 cột, sau đó nhấn mạnh khung "Kê khai minh bạch sử dụng AI" ở dưới cùng.]`

> **Lời thoại (Nguyễn Song Hào):**
> “Kính thưa Quý Giám khảo, trên bảng so sánh có thể thấy rõ vị thế khác biệt của STUDYVERSE:
> - Các **web ôn tập truyền thống** có nội dung ổn định nhưng đề bị tĩnh, ít cập nhật đủ 3 phần mới và không chẩn đoán được lỗ hổng theo từng bài.
> - Các **công cụ AI phổ thông** trả lời nhanh nhưng dễ sai số toán học, không theo đúng chương trình GDPT 2018 và dễ khiến học sinh ỷ lại chép đáp án.
> - **STUDYVERSE** kết hợp điểm mạnh của cả hai: chuẩn sư phạm theo đúng từng bài học, sinh đề động 0% trùng lặp, tích hợp không gian **cộng đồng gõ công thức KaTeX**, hệ thống huy hiệu và đặc biệt ở Giai đoạn 2 sẽ kích hoạt **Trợ lý AI gợi mở khóa đáp án** — chỉ hướng dẫn tư duy từng bước thay vì đưa thẳng kết quả.
>
> Đồng thời, đúng tinh thần trung thực của cuộc thi, chúng em kê khai minh bạch: toàn bộ ý tưởng, kiến trúc, kiểm chứng toán học cho 30 bài giảng, 300 câu hỏi và kiểm thử 18 tuyến trang đều do 5 thành viên trực tiếp thực hiện; công cụ lập trình AI chỉ đóng vai trò hỗ trợ tăng tốc viết mã dưới sự kiểm soát của đội thi.
> Để vận hành ổn định tất cả tính năng này, kiến trúc kỹ thuật của chúng em được thiết kế ra sao? Xin mời nhóm trưởng **Nguyễn Hữu Trường** trình bày.”

`[Song Hào trao mic cho Trường. Thế Lâm chuyển sang Slide 08]`

---

### SLIDE 08 — KIẾN TRÚC KỸ THUẬT & QUẢN TRỊ RỦI RO (50 giây)
- **Người trình bày:** **Nguyễn Hữu Trường** (Trưởng nhóm – Kiến trúc)
- **Hành động:** `[Chỉ vào sơ đồ 3 tầng bên trái và 4 rủi ro bên phải.]`

> **Lời thoại (Nguyễn Hữu Trường):**
> “Thưa Quý Giám khảo, để một dự án học sinh có thể phát triển lâu dài mà không bị 'đập đi xây lại', chúng em lựa chọn kiến trúc **Modular Monolith trên nền Monorepo** gồm 3 tầng tách biệt:
> - **Tầng 1 — Giao diện web** (`apps/website`) xây dựng bằng Next.js 15, React 19, TypeScript, Tailwind CSS và KaTeX, đã triển khai hoàn chỉnh 18 tuyến trang tương thích cả máy tính lẫn điện thoại.
> - **Tầng 2 — Hợp đồng dữ liệu chung** (`packages/shared`) định nghĩa kiểu dữ liệu thống nhất cho học liệu, bài tập và tiến độ.
> - **Tầng 3 — Dịch vụ lõi & Dữ liệu** (`apps/server` với NestJS và PostgreSQL) đã thiết kế sẵn khung để kích hoạt đồng bộ đa thiết bị và Trợ lý AI ở Giai đoạn 2.
>
> Chúng em cũng lường trước **4 rủi ro cốt lõi** và đặt sẵn biện pháp kiểm soát:
> 1. *Rủi ro sai sót học liệu* → có cô Đàm Thị Điểm và cô Nguyễn Thị Nhung thẩm định, kết hợp quy trình nạp học liệu chuẩn `.md`.
> 2. *Rủi ro chi phí AI tăng cao* → đặt hạn mức lượt hỏi theo ngày và ưu tiên API tối ưu chi phí.
> 3. *Rủi ro gian lận điểm/lạm dụng AI* → khóa đáp án ở chế độ thi thử và lưu mật khẩu băm SHA-256.
> 4. *Rủi ro duy trì vận hành* → mở mã nguồn theo giấy phép MIT để các khóa học sinh Tin học và CLB STEM cùng kế thừa.
>
> Tiếp theo, xin mời bạn **Nguyễn Thế Lâm** trình bày Mô hình kinh doanh của dự án.”

`[Trường trao mic cho Thế Lâm. Thế Lâm chuyển sang Slide 09]`

---

### SLIDE 09 — MÔ HÌNH KINH DOANH (BUSINESS MODEL CANVAS 9 KHỐI) (45 giây)
- **Người trình bày:** **Nguyễn Thế Lâm** (Marketing & Điều hướng)
- **Hành động:** `[Chỉ lần lượt từ giữa (ô 4 Giải pháp giá trị) sang phải (Khách hàng – Kênh) rồi xuống 2 ô đáy (Chi phí – Doanh thu).]`

> **Lời thoại (Nguyễn Thế Lâm):**
> “Kính thưa Quý Giám khảo, STUDYVERSE áp dụng mô hình **Business Model Canvas 9 khối** theo triết lý *tinh gọn — mở rộng linh hoạt — lấy người học làm trung tâm*.
> - **Giải pháp giá trị cốt lõi (ô 4):** Toàn bộ phần lõi tự học gồm 30 bài giảng, bộ tự sinh đề 3 phần và đánh giá định kỳ được **miễn phí 100% vĩnh viễn** để không một học sinh nào bị rào cản tài chính khi tiếp cận tri thức.
> - **Phân khúc khách hàng (ô 7):** Nhóm cốt lõi là học sinh THPT lớp 10–12 (B2C), mở rộng xuống THCS lớp 6–9 và hướng tới các tổ chuyên môn, nhà trường (B2B2C).
> - **Kênh phân phối & Quan hệ (ô 5–6):** Triển khai trực tiếp trên web, kho mã nguồn mở GitHub và lan tỏa qua Đoàn trường, CLB STEM/Toán/Tin.
> - **Cơ chế tự chủ tài chính (ô 8–9):** Nhờ hạ tầng tinh gọn, chi phí thí điểm chỉ ước tính khoảng 1,0 đến 2,5 triệu đồng/tháng. Nguồn thu duy trì đến từ gói nâng cao **STUDYVERSE Plus** (dự kiến 39.000 – 59.000 đồng/tháng, chủ yếu phụ huynh chi trả cho báo cáo chẩn đoán chuyên sâu và Trợ lý AI ở GĐ 2) cùng gói xã hội hóa tổ chuyên môn.
>
> Cụ thể cơ cấu tài chính, lộ trình tiếp cận thị trường và tác động xã hội ra sao, xin mời bạn **Nguyễn Song Hào** trình bày.”

`[Thế Lâm trao mic cho Song Hào và chuyển sang Slide 10]`

---

### SLIDE 10 — TÀI CHÍNH TINH GỌN, TIẾP CẬN THỊ TRƯỜNG & TÁC ĐỘNG XÃ HỘI (45 giây)
- **Người trình bày:** **Nguyễn Song Hào** (Kỹ thuật & Marketing)
- **Hành động:** `[Chỉ phần phân bổ chi phí bên trái, rồi hướng sang 3 bước Go-to-Market và 3 chỉ số tác động bên phải.]`

> **Lời thoại (Nguyễn Song Hào):**
> “Thưa Quý Giám khảo, với quy mô thí điểm từ 500 đến 1.000 học sinh, tổng chi phí vận hành giả định của STUDYVERSE chỉ rơi vào khoảng **1,0 đến 2,5 triệu đồng mỗi tháng** — bao gồm hạ tầng web tĩnh gần như 0 đồng trên Vercel, máy chủ cơ sở dữ liệu đám mây và ngân sách API AI có giới hạn lượt. Theo tính toán giả định, chỉ cần đạt mức chuyển đổi khoảng 5% đến 8% sang gói Plus hoặc nhận tài trợ xã hội hóa từ 1 đến 2 nhà trường, dự án đã hoàn toàn tự chủ chi phí vận hành.
>
> Về **chiến lược tiếp cận thị trường (Go-to-Market)**, chúng em đi theo 3 bước chắc chắn:
> - **Bước 1:** Thí điểm ngay tại Trường THPT Chuyên Thái Nguyên qua các lớp Tin – Toán để thu thập dữ liệu phản hồi thật.
> - **Bước 2:** Mở rộng qua mạng lưới CLB STEM và các trường THPT trên địa bàn tỉnh Thái Nguyên.
> - **Bước 3:** Nhân rộng ra toàn quốc thông qua cộng đồng mã nguồn mở và các kênh học tập trực tuyến.
>
> Giá trị lớn nhất mà STUDYVERSE theo đuổi không chỉ là doanh thu, mà là **tác động xã hội bền vững**: thu hẹp khoảng cách học liệu giữa thành thị và nông thôn nhờ miễn phí 100% lõi tự học, đồng thời rèn luyện năng lực tự học chủ động cho học sinh trong kỷ nguyên AI.
> Để khép lại phần trình bày, xin mời nhóm trưởng **Nguyễn Hữu Trường** chia sẻ về lộ trình phát triển sắp tới.”

`[Song Hào trao mic cho Trường. Thế Lâm chuyển sang Slide 11]`

---

### SLIDE 11 — LỘ TRÌNH TRIỂN KHAI & TẦM NHÌN TƯƠNG LAI (30 giây)
- **Người trình bày:** **Nguyễn Hữu Trường** (Trưởng nhóm)
- **Hành động:** `[Chỉ 3 cột Giai đoạn 1 → 2 → 3, nhấn mạnh sự phân tách minh bạch giữa phần đã làm và phần sắp làm.]`

> **Lời thoại (Nguyễn Hữu Trường):**
> “Kính thưa Quý Giám khảo, chúng em xây dựng lộ trình phát triển 3 giai đoạn rất rõ ràng và thực tế:
> - **Giai đoạn 1 (Hiện tại — Đã hoàn thành):** Đã vận hành 18 tuyến trang trực tuyến 0 lỗi, 30 bài giảng Toán 10–12, bộ tự sinh đề 3 phần, ôn tập liên tục và mở mã nguồn MIT.
> - **Giai đoạn 2 (Quý I – II / 2027):** Thí điểm 200 đến 500 học sinh tại Thái Nguyên, kích hoạt Trợ lý AI gợi mở khóa đáp án, đồng bộ dữ liệu PostgreSQL đa thiết bị và mở thêm phân khu Vật lý, Hóa học.
> - **Giai đoạn 3 (Quý III / 2027 – 2028):** Phủ đủ 6 môn THPT, mở khóa khối THCS từ lớp 6 đến lớp 9 và ra mắt cổng tổ chuyên môn cho giáo viên, từng bước nhân rộng hệ sinh thái tự học mở từ Thái Nguyên ra cả nước.”

`[Thế Lâm chuyển sang Slide 12]`

---

### SLIDE 12 — LỜI CẢM ƠN & MỜI TRẢI NGHIỆM (15 giây)
- **Người trình bày:** **Nguyễn Hữu Trường** (cả 5 bạn cùng đứng thẳng, mỉm cười, cúi chào khi kết thúc)

> **Lời thoại (Nguyễn Hữu Trường):**
> “Tầm nhìn của chúng em rất giản dị: biến **STUDYVERSE** thành người bạn đồng hành tự học tin cậy suốt 3 năm THPT, giúp học sinh Việt Nam tự chủ tư duy trong kỷ nguyên AI.
> Một lần nữa, chúng em xin trân trọng cảm ơn Quý Hội đồng Giám khảo, Quý Thầy Cô và Quý Đại biểu đã lắng nghe. Đội thi STUDYVERSE rất mong nhận được những góp ý quý báu từ Hội đồng và sẵn sàng trình diễn trực tiếp sản phẩm ngay tại đây ạ!”

`[Cả 5 thành viên đồng loạt cúi chào. Sơn Lâm mở sẵn tab https://studyversev2.vercel.app trên laptop chờ lệnh Demo hoặc bước vào Q&A.]`

---

## PHẦN IV. MA TRẬN HỎI – ĐÁP (Q&A) PHÂN CÔNG THEO CHUYÊN MÔN

| STT | Câu hỏi Giám khảo hay đặt ra | Người trả lời chính | Người hỗ trợ | Hướng trả lời sắc bén (ngắn gọn, trung thực) |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Dự án đã có bao nhiêu người dùng thử nghiệm thực tế chưa?** | Nguyễn Hữu Trường | Nguyễn Thế Lâm | Trả lời thẳng thắn: GĐ 1 tập trung hoàn thiện 100% sản phẩm chạy thật (18 trang, 30 bài, 102+ mẫu đề) và kiểm thử nội bộ lớp Tin 11. GĐ 2 ngay sau cuộc thi sẽ triển khai thí điểm 200–500 HS tại THPT Chuyên Thái Nguyên và đo lường trực tiếp qua mục Góp ý 1–5 sao trên web. *(Nếu kịp làm khảo sát 30–50 bạn trước ngày thi thì đọc số liệu thật ngay tại đây!)* |
| 2 | **Các em tự sinh đề bằng AI hay bằng thuật toán? Có bị sai đáp án không?** | Đoàn Sơn Lâm | Kiều Phạm Bảo An | Khẳng định: **100% bằng thuật toán tham số hóa trên hơn 102 khuôn mẫu toán học** do đội thi lập trình và kiểm chứng công thức nghiệm chính xác, KHÔNG để AI tự bịa đề, nên tốc độ sinh đề tức thì (0 đồng API) và **0% sai lệch đáp án, 0% lạc phân môn**. |
| 3 | **Toán học sinh đề tham số được, vậy sau này mở sang Ngữ văn, Lịch sử thì làm thế nào?** | Đoàn Sơn Lâm | Nguyễn Hữu Trường | Nêu rõ 2 cơ chế song song: Các môn tự nhiên (Toán, Lý, Hóa) dùng bộ sinh đề tham số hóa; các môn xã hội (Văn, Sử, Anh) dùng **hệ thống nạp học liệu chuẩn `.md` qua cổng `/admin`** kết hợp ngân hàng câu hỏi gắn thẻ kỹ năng và cộng đồng giáo viên/CLB cùng đóng góp theo giấy phép MIT. |
| 4 | **Học sinh THPT không có thẻ thanh toán và thích dùng miễn phí, làm sao bán được gói Plus 39k–59k?** | Nguyễn Thế Lâm | Nguyễn Song Hào | Nhấn mạnh: Người dùng là học sinh nhưng **người chi trả là phụ huynh** (để có báo cáo chẩn đoán lỗ hổng chi tiết và Trợ lý AI gợi mở an toàn, rẻ hơn rất nhiều so với học thêm). Song song đó là hướng **B2B2C xã hội hóa qua tổ chuyên môn / nhà trường**. |
| 5 | **Các em đã kê khai dùng công cụ AI hỗ trợ code, vậy đâu là phần thực sự do các em làm?** | Nguyễn Hữu Trường | Kiều Phạm Bảo An | Trả lời tự tin: AI chỉ hỗ trợ sinh khung mã giao diện nhanh hơn; còn **ý tưởng sư phạm, kiến trúc Monorepo, thuật toán tách bài & chống trùng 2 tầng, kiểm chứng 300 câu Toán GDPT 2018 và kiểm thử toàn bộ 18 tuyến trang** là công sức trực tiếp của 5 thành viên và 2 cô hướng dẫn Tổ Toán. |
| 6 | **Tại sao lại chọn làm mã nguồn mở (MIT) nếu muốn khởi nghiệp thương mại?** | Nguyễn Hữu Trường | Nguyễn Song Hào | Giải thích theo mô hình **Open-Core** (rất phổ biến trong EdTech/Tech toàn cầu): Mở lõi phần mềm để cộng đồng giáo viên, học sinh tin tưởng, dễ thẩm định minh bạch và cùng mở rộng môn học; còn giá trị thương mại nằm ở **dịch vụ vận hành đám mây, đồng bộ dữ liệu, phân tích cá nhân hóa và hạ tầng Trợ lý AI**. |
| 7 | **Con số 2,8 triệu HS THPT và 45.000 HS Thái Nguyên các em lấy từ đâu?** | Nguyễn Thế Lâm | Nguyễn Song Hào | Trả lời trung thực đúng như ghi chú trên slide: Đây là **số liệu ước tính sơ bộ** theo quy mô học sinh phổ thông toàn quốc và tỉnh Thái Nguyên để hình dung độ lớn thị trường; mục tiêu hành động thực tế của nhóm bám sát con số **SOM 200–500 HS thí điểm**. *(Trước ngày thi nên tra số chính xác từ Niên giám Bộ GDĐT để đọc trích dẫn luôn!)* |
| 8 | **Cơ chế "AI gợi mở khóa đáp án" hoạt động ra sao để học sinh không lách luật xin đáp án?** | Nguyễn Hữu Trường | Đoàn Sơn Lâm | Giải thích: Tích hợp qua backend ở GĐ 2 với **System Prompt khóa cứng vai trò sư phạm** (chỉ gợi ý công thức/bước tiếp theo), tách biệt hoàn toàn với chế độ Đánh giá định kỳ (vô hiệu hóa AI trong khi làm bài thi thử). |

---

## PHẦN V. CHECKLIST TỔNG DUYỆT 24 GIỜ TRƯỚC GIỜ G

1. **Tập chạy đồng hồ (ít nhất 3 lượt):** Cả 5 bạn đứng tập chuyền mic thật, bấm giờ từng người đúng bảng Phần II. Đảm bảo không ai nói quá giờ làm lẹm thời gian của bạn sau.
2. **Kiểm tra kỹ thuật trình chiếu:**
   - Mở `STUDYVERSE_PitchDeck_QuocGia_Final.pptx` trên đúng máy tính dùng để chiếu, kiểm tra font `Segoe UI` hiển thị chuẩn tiếng Việt, không lỗi dấu.
   - Mở sẵn 2 tab trình duyệt (đã đăng nhập sẵn 1 tài khoản mẫu): Tab 1 ở `https://studyversev2.vercel.app` (Trang tổng quan), Tab 2 ở mục **Tự sinh đề 3 phần** để Sơn Lâm bấm demo ngay trong 15 giây nếu Giám khảo yêu cầu.
   - Lưu dự phòng 1 bản PDF của slide + 1 bản video quay màn hình demo phòng trường hợp hội trường mất mạng Wi-Fi.
3. **Phong thái sân khấu:**
   - Trang phục đồng phục Trường THPT Chuyên Thái Nguyên (hoặc áo sơ mi trắng chỉnh tề, đeo thẻ/phù hiệu trường).
   - Khi 1 bạn đang nói, 4 bạn còn lại đứng thẳng, mắt hướng về người nói hoặc Hội đồng Giám khảo (tuyệt đối không cúi mặt bấm điện thoại hay nói chuyện riêng).
   - Chuyển mic dứt khoát bằng câu nối đã soạn sẵn ở cuối mỗi slide.
