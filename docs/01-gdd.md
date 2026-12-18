# 01. GAME DESIGN DOCUMENT (GDD) – STUDYVERSE

> **Chủ đề:** Arcane Futurism Web RPG | **Đối tượng:** Học sinh THPT Việt Nam (Lớp 10–12, Chương trình GDPT 2018)

---

## 1. Tầm nhìn & Định vị Sản phẩm

### 1.1. Tuyên ngôn định vị
STUDYVERSE là một **Web RPG Học tập (Knowledge-Driven Web RPG)**, không phải website học trực tuyến gắn thêm thanh XP. Mọi hành động cốt lõi trong game — khám phá vùng đất, hoàn thành nhiệm vụ, tung chiêu phá khiên Boss, tích lũy tài nguyên — đều được vận hành trực tiếp bởi việc hiểu bài và vận dụng kiến thức phổ thông.

### 1.2. Hai trụ cột đánh giá thành công
- **Trụ cột Game (Engagement):** Học sinh có lý do rõ ràng để quay lại mỗi ngày (hoàn thành Daily Quest, mua vật phẩm chuẩn bị tái đấu Boss, mở khóa khu vực mới).
- **Trụ cột Học tập (Mastery):** Mỗi phiên chơi 20 phút giúp học sinh hoàn thành trọn vẹn 1 đơn vị kiến thức hoặc giải quyết 8–12 câu hỏi có giải thích rõ ràng, cải thiện chỉ số **Mastery** thực tế.

### 1.3. Ranh giới Phạm vi MVP (Scope Guardrails)
- **KHÔNG làm ở MVP:** MMORPG, PvP thời gian thực, Chat cộng đồng, Guild, Marketplace giao dịch giữa người chơi, đồ họa 3D nặng, đa loại tiền tệ phức tạp, chấm tự luận mở bằng AI.
- **Linh hoạt về nội dung (Configurable Vertical Slice):** Kiến trúc hỗ trợ đầy đủ Lớp 10–12, nhiều bộ SGK (*Kết nối tri thức*, *Chân trời sáng tạo*, *Cánh diều*) và nhiều môn học. Khi triển khai MVP, nhóm chỉ cần nạp dữ liệu sâu cho số lượng môn/khối được chọn ở giai đoạn Seed mà không phải sửa code; các vùng đất chưa có dữ liệu tự động hiển thị trạng thái *"Đang bị phong ấn — Sắp mở khóa"*.

---

## 2. Thế giới AETHERIA (World Building & Lore)

### 2.1. Cốt truyện thống nhất
**Aetheria** là quần đảo tri thức cổ đại vận hành bởi tinh thể năng lượng (Arcane-Tech). Một dị thường gọi là **The Entropy (Bão Nhiễu Loạn)** đã làm rạn nứt các *Lõi Tri Thức (Knowledge Cores)*, biến các quy luật khoa học và tri thức thành những thực thể hỗn loạn (*Anomalies* và *Bosses*).

Người chơi nhập vai một **Arcane Scholar (Học giả Dẫn lối)** khởi hành từ thành phố trung tâm **Nexus Citadel**, đồng hành cùng tinh linh dẫn đường **AURA (AI Tutor)** để khám phá từng vùng đất, khôi phục Lõi Tri Thức và thanh tẩy các Boss.

### 2.2. Cấu trúc Vùng đất (Realms — Data-Driven)
Mỗi môn học trong hệ thống được ánh xạ sang một **Realm** trên bản đồ thế giới qua cấu hình cơ sở dữ liệu (không hardcode trong UI):

| Mã Theme (`realmTheme`) | Tên Vùng đất đề xuất | Lĩnh vực kiến thức | Phong cách thị giác |
|---|---|---|---|
| `citadel` | **Nexus Citadel** | Trung tâm (Hub) | Thành phố pha lê nổi, sắc tím–lam phát sáng |
| `math_realm` | **Axiom Spire (Tháp Tiên Đề)** | Toán học | Đô thị hình học lơ lửng, lưới neon lam, mê cung logic |
| `physics_realm` | **Aether Forge (Lò Rèn Lực Trường)** | Vật lý | Trạm cơ học năng lượng, quỹ đạo tinh thể, cuộn từ trường |
| `chem_realm` | **Alchemix Lab (Phòng Luyện Nguyên Tố)** | Hóa học | Phòng thí nghiệm giả kim tương lai, tinh thể phản ứng lục bảo |
| `lit_realm` | **Chronicle Archive (Thư Viện Vĩnh Cửu)** | Ngữ văn | Thư viện cổ đại lơ lửng với cuộn văn bản ánh vàng kim |
| `hist_realm` | **Eon Ruins (Di Tích Thời Gian)** | Lịch sử | Cổng thời gian, di tích nền văn minh ánh hổ phách |
| `bio_realm` / `eng_realm` | *(Mở rộng bằng DB config)* | Sinh học / Tiếng Anh / ... | Tự động hiển thị khi `Subject.isPublished = true` |

---

## 3. Hệ thống Nhân vật (Character System)

Giữ thiết kế tinh giản để dễ cân bằng và dễ phát triển trong MVP:

### 3.1. Định danh & Tùy chỉnh
- **Tên nhân vật (`displayName`)** & **Avatar** (chọn từ bộ 6–8 Preset Arcane Scholar có sẵn).
- **Cấu hình học tập:** `gradeLevel` (10 / 11 / 12) và `textbookSlug` (`kntt` / `ctst` / `cd`) — người chơi có thể thay đổi linh hoạt trong hồ sơ.
- **Cosmetics nhẹ:** Danh hiệu (`equippedTitle`) và Khung Avatar (`equippedFrame`) mở khóa qua Thành tích hoặc mua bằng Gold.

### 3.2. Chỉ số cốt lõi (4 chỉ số chiến đấu & kinh tế)
- `Level` & `XP`: Cấp độ hành trình.
- `Max HP`: Khởi đầu `100 HP`, mỗi Level cộng thêm `+8 Max HP`.
- `Base ATK` (*Arcane Power*): Khởi đầu `20 ATK`, mỗi Level cộng thêm `+2 ATK`.
- `Gold`: Đơn vị tiền tệ duy nhất trong toàn bộ hệ thống.

### 3.3. Kinh tế tối giản (Micro-Economy & Citadel Supply)
Để Gold thực sự có ý nghĩa trong gameplay mà không cần hệ thống trang bị phức tạp, **Citadel Supply** cung cấp 3 vật phẩm tiêu hao dùng trực tiếp trong Boss Battle + một số danh hiệu/khung:

| Mã vật phẩm | Tên vật phẩm | Giá (Gold) | Tác dụng trong Combat | Giới hạn |
|---|---|---|---|---|
| `hp_potion` | **Elixir of Clarity** | 40 | Hồi `35% Max HP` ngay lập tức | Tối đa 2 bình / trận |
| `aegis_scroll` | **Aegis Scroll** | 50 | Tạo lá chắn chặn sát thương của 1 lần trả lời sai kế tiếp và **giữ nguyên Combo** | 1 lớp khiên tại một thời điểm |
| `oracle_crystal` | **Oracle Crystal** | 30 | Kích hoạt **gợi ý Socratic cấp sâu từ AURA** cho câu hỏi hiện tại mà không mất lượt | Tối đa 2 viên / trận |

---

## 4. Vòng lặp Gameplay & Trải nghiệm Người dùng (Core Loop)

```mermaid
flowchart TD
    A["Landing Page"] --> B["Auth (Đăng ký / Đăng nhập)"]
    B --> C{"Đã có Nhân vật?"}
    C -- "Chưa" --> D["Onboarding: Đặt tên, chọn Avatar, Lớp & Bộ SGK"]
    C -- "Rồi" --> E["Nexus Citadel (Hub)"]
    D --> E

    E --> F["World Map (Chọn Vùng đất / Môn học)"]
    E --> G["Quest Board (Theo dõi & Nhận thưởng)"]
    E --> H["Character & Citadel Supply (Mua vật phẩm)"]
    E --> I["AURA AI Tutor (Hỏi đáp kiến thức)"]

    F --> J["Realm Map (Bản đồ Chương & Node)"]
    J --> K["Lesson Node (Học lý thuyết + Micro-Checkpoints)"]
    J --> L["Practice Skirmish (Luyện tập theo chủ đề)"]
    J --> M["Boss Node (Mini-Boss / Chapter Boss)"]

    K --> N["Cập nhật Mastery + Event Quest + XP"]
    L --> N
    M --> O{"Kết quả trận đấu"}
    O -- "Thắng" --> P["Nhận XP + Gold + Xếp hạng S/A/B + Mở khóa mới"]
    O -- "Thua" --> Q["Weakness Report (Phân tích chủ đề sai)"]
    Q --> I
    Q --> L
    P --> E
    N --> E
```

---

## 5. Hệ thống Nhiệm vụ (Data-Driven Quest System)

Quest là cầu nối giữa hoạt động học tập và phần thưởng RPG. Tất cả Quest đều được cấu hình bằng dữ liệu trong DB:
- **`MAIN_STORY`:** Chuỗi nhiệm vụ chính theo tiến độ từng Chương (VD: *Hoàn thành 2 bài học đầu tiên → Hạ Mini-Boss → Thanh tẩy Chapter Boss*).
- **`DAILY`:** Làm mới hàng ngày lúc 00:00 (UTC+7), chọn ngẫu nhiên 3 nhiệm vụ nhẹ (VD: *Hoàn thành 1 bài học*, *Trả lời đúng 8 câu luyện tập*, *Đạt chuỗi Combo 5*).
- **`MASTERY_SIDE`:** Nhiệm vụ bổ trợ (VD: *Đạt Mastery ≥ 75% tại một chương*, hoặc ôn tập lại các chủ đề vừa sai sau khi thua Boss).

Mỗi Quest chứa `conditionJson` chuẩn hóa để `QuestService` tự động đối chiếu với **Domain Events**:
```json
{
  "eventType": "LESSON_COMPLETED",
  "filters": { "chapterId": "optional_chapter_id" },
  "targetCount": 2
}
```

---

## 6. Hệ thống Chiến đấu & Boss Battle (Knowledge Tactical Combat)

### 6.1. Nguyên tắc thiết kế
- **Turn-based & Server-Authoritative:** Phù hợp Web Application, không cần game engine 3D, chống gian lận 100%.
- **Không biến Boss Battle thành bài kiểm tra bọc skin:** Mỗi lượt người chơi đưa ra quyết định chiến thuật dựa trên thanh **Focus (0–4)**, trạng thái **Boss Shield** và **Vật phẩm tiêu hao**.

### 6.2. Tactical Triad (3 hành động mỗi lượt)
| Hành động | Chi phí Focus | Độ khó câu hỏi | Hiệu ứng khi Trả lời ĐÚNG | Hiệu ứng khi Trả lời SAI |
|---|---|---|---|---|
| **`STRIKE`** (Đòn thường) | 0 | Nhận biết / Thông hiểu (Lv.1–2) | Gây `1.0 × ATK × ComboMult`, **+1 Focus** | Reset Combo, nhận `1.0 × BossATK` |
| **`OVERDRIVE`** (Tất sát) | 2 Focus | Vận dụng / Vận dụng cao (Lv.3–4) | Gây `1.8 × ATK × ComboMult`, **xuyên giáp / phá mạnh Khiên Boss** | Mất 2 Focus, reset Combo, nhận `1.0 × BossATK` |
| **`GUARD_SCAN`** (Phòng thủ) | 1 Focus | Thông hiểu (Lv.2) | Gây `0.7 × ATK`, mở gợi ý cấp 1 miễn phí lượt sau | Giảm **50% sát thương** nhận vào từ Boss |

### 6.3. Công thức Sát thương & Cơ chế Boss Shield
$$\text{Damage} = \text{round}\left(\text{BaseATK} \times \text{SkillMult} \times \left(1 + 0.1 \times \min(\text{Combo}, 5)\right) \times \text{ShieldFactor}\right)$$

- **Boss Shield Phase (ở mốc HP ≤ 40%):**
  - Boss dựng *Khiên Hỗn Loạn (Entropy Shield)* làm giảm `70%` sát thương từ `STRIKE` (`ShieldFactor = 0.3`).
  - Để phá khiên (`bossShieldRemaining` mặc định = `2`), người chơi cần giải đúng câu hỏi dạng **Đúng/Sai 4 mệnh đề** hoặc **Trả lời ngắn** (hoặc tung `OVERDRIVE`).
  - Khi Khiên vỡ (**Shield Break**): Boss bị **Choáng 1 lượt** (`bossStunned = true`) và nhận sát thương `x1.5` ở đòn kế tiếp.

### 6.4. Xử lý Thắng / Thua & Chống lặp câu hỏi
- **Thắng (`bossHp <= 0`):** Chấm hạng `S` (HP ≥ 70%, accuracy ≥ 85%), `A` (HP ≥ 40%), `B` (còn lại). Lần thắng đầu tiên (`First Clear`) nhận **100% XP & Gold** + mở khóa khu vực kế tiếp; đánh lại (`Replay`) nhận **30%** (tối đa 3 lần/ngày).
- **Thua (`playerHp <= 0`):** **Không trừ XP hay Gold**. Server tổng hợp `weakTopicTags` để trả về **Weakness Report** kèm 2 lối đi tức thì: *Hỏi AURA giải thích các lỗ hổng* hoặc *Luyện nhanh 5 câu đúng chủ đề vừa sai*.
- **Anti-repeat & Adaptive Difficulty:**
  - Loại trừ câu hỏi đã xuất hiện trong `BattleSession.askedQuestionIds` và ưu tiên câu chưa trả lời đúng trong `7 ngày` gần nhất.
  - Nếu người chơi trả lời sai 2 lượt `STRIKE` liên tiếp ở độ khó 2, lượt kế tiếp tự hạ về độ khó 1 để tránh nản chí.

---

## 7. Hệ thống Học tập, Luyện tập & AI Tutor (AURA)

### 7.1. Cấu trúc Học liệu chuẩn GDPT 2018
- **Phân cấp:** `Grade (10/11/12)` → `Textbook (KNTT/CTST/CD)` → `Subject (Realm)` → `Chapter (Zone)` → `Lesson (Node)` → `Question`.
- **Định dạng hiển thị:** Mọi nội dung lý thuyết, ví dụ, câu hỏi và lời giải đều dùng **Markdown + KaTeX** để hiển thị chính xác công thức Toán/Lý/Hóa/Sinh.
- **4 dạng câu hỏi tự động chấm 100% ở MVP:**
  1. `SINGLE_CHOICE`: Trắc nghiệm 1 đáp án đúng.
  2. `MULTI_CHOICE`: Trắc nghiệm nhiều đáp án đúng.
  3. `TRUE_FALSE_GROUP`: 4 mệnh đề a, b, c, d (chuẩn cấu trúc đề thi THPT từ 2025).
  4. `SHORT_ANSWER`: Điền số / phân số / biểu thức ngắn (so khớp sau chuẩn hóa khoảng trắng & định dạng thập phân).
  *(Dạng `ESSAY` chấm bằng AI Rubric được đưa vào Post-MVP).*

### 7.2. AI Tutor – AURA (Socratic Companion)
- **Nhiệm vụ:** Giải thích lý thuyết theo cách dễ hiểu, gợi ý từng bước khi gặp câu khó, phân tích lỗi sai từ *Weakness Report*.
- **Nguyên tắc chống gian lận (Anti-Spoiler Guard):**
  - Khi ngữ cảnh là bài đang làm hoặc trận Boss đang diễn ra (`BATTLE_ACTIVE`), Backend **không bao giờ đưa `correctAnswer` vào system prompt của LLM**.
  - AURA được cấu hình theo phương pháp **Socratic**: chỉ đưa công thức liên quan, hỏi gợi mở hoặc chỉ ra bước đầu tiên — không đưa trực tiếp đáp án trừ khi trận đấu/câu hỏi đã chấm xong.

---

## 8. XP, Level, Mastery & Điều kiện Mở khóa (Progression)

### 8.1. Đường cong XP (XP Curve)
Lượng XP cần để lên từ cấp $L$ lên $L+1$:
$$\text{XP}_{\text{req}}(L) = 100 + 40 \times (L - 1) + 15 \times (L - 1)^2$$

| Cấp độ | XP cần lên cấp tiếp theo | Max HP | Base ATK |
|---|---|---|---|
| Lv.1 → Lv.2 | 100 XP | 100 | 20 |
| Lv.2 → Lv.3 | 155 XP | 108 | 22 |
| Lv.5 → Lv.6 | 500 XP | 132 | 28 |
| Lv.10 → Lv.11 | 1,675 XP | 172 | 38 |

### 8.2. Tách bạch Level (RPG) vs. Mastery (Kiến thức)
- **RPG Progress:** `Level`, số Quest hoàn thành, số Boss đã hạ, % Node đã khám phá.
- **Lesson Mastery (`0% – 100%`):**
  $$\text{LessonMastery} = 0.30 \times \text{ContentCompletedScore} + 0.70 \times \text{RecentWeightedAccuracy}$$
- **Điều kiện Mở khóa (Data-driven qua `unlockRuleJson`):**
  - Mở **Mini-Boss:** Hoàn thành tối thiểu 2 bài học trong chương.
  - Mở **Chapter Boss:** Hạ Mini-Boss HOẶC đạt Mastery trung bình chương ≥ 60%.
  - Mở **Chương kế tiếp:** Đánh bại Chapter Boss của chương hiện tại.

### 8.3. Chống farm vô hạn (Caps & Diminishing Returns)
- Mỗi `Lesson` chỉ cấp thưởng hoàn thành **1 lần duy nhất**.
- `Practice` cấp XP tối đa cho **30 câu trả lời đúng/ngày** (sau ngưỡng vẫn luyện tập & tăng Mastery bình thường).
- Mọi giao dịch XP/Gold bắt buộc lưu vào bảng sổ cái kèm `idempotencyKey` duy nhất.
