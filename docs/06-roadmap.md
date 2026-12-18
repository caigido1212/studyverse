# 06. ROADMAP 12 TUẦN, QUY TRÌNH GIT & CHECKLIST MVP

> **Giả định năng lực:** Nhóm **4 thành viên** làm việc bán thời gian (`15–20 giờ/tuần/người`). Nếu làm Full-time có thể rút ngắn xuống 6–7 tuần.
> **Tối ưu phụ thuộc:** Đã đảo thứ tự để hoàn thiện **Learning Core + Data Schema** trước khi nối **Quest/Progression** và **Boss Battle**, tránh phải viết mock tạm rồi sửa lại.

---

## 1. Tổng quan Lộ trình 6 Phase (12 Tuần)

```mermaid
flowchart LR
    P1["Phase 1: Tuần 1-2\nContracts, Schema & UI Kit"] --> P2["Phase 2: Tuần 3-4\nFoundation, Auth & HUD"]
    P2 --> P3["Phase 3: Tuần 5-6\nLearning Core, Seeder & World Map"]
    P3 --> P4["Phase 4: Tuần 7-8\nPractice, Quest, Shop & Mastery"]
    P4 --> P5["Phase 5: Tuần 9-10\nCombat Engine & Boss Battle"]
    P5 --> P6["Phase 6: Tuần 11-12\nAURA AI Tutor, QA & Launch"]
```

---

## 2. Kế hoạch Chi tiết theo từng Phase (Nhóm 4 Người)

### Phase 1 (Tuần 1–2): Architecture, Contracts & Design System Spec
- **Mục tiêu:** Mọi thành viên có chung nguồn chân lý (Monorepo, Prisma Schema v1, Zod Contracts, Figma UI) để tách nhánh code song song từ Tuần 3.
- **Phân công song song:**
  - **M1:** Dựng khung Monorepo (`pnpm-workspace`, `turbo.json`, `apps/server` NestJS, `packages/shared`, `packages/database` Prisma Schema + migration đầu tiên), CI workflow.
  - **M2:** Xây cấu trúc `packages/database/seeds/` (Grades 10–12, Textbooks KNTT/CTST/CD, Items, mẫu 1 chương demo để test pipeline) + JSON/KaTeX validator.
  - **M3:** Thiết lập Design Tokens (`Arcane Futurism`) trên Tailwind v4 + cấu trúc `apiClient`, `queryClient`, `MathText` (KaTeX) trong `apps/website`.
  - **M4:** Hoàn thiện Figma cho 6 màn cốt lõi (Hub, World Map, Lesson, Battle, Quests, Character) + chuẩn bị bộ tài nguyên SVG/WebP.
- **Definition of Done (DoD):** `pnpm install && pnpm typecheck` pass trên máy cả 4 người; chạy `pnpm db:seed` nạp dữ liệu mẫu thành công vào PostgreSQL local; Figma được cả nhóm duyệt.

### Phase 2 (Tuần 3–4): Foundation, Auth & Core Shell
- **Mục tiêu:** Có vòng đời tài khoản hoàn chỉnh từ Đăng ký → Tạo Nhân vật → Vào Nexus Citadel Hub hiển thị thông số thật từ DB.
- **Phân công song song:**
  - **M1:** Hoàn thiện `auth` (JWT + Refresh Cookie), `character` (CRUD + Onboarding), `reward` (XP/Level/Gold Ledger + Idempotency).
  - **M2:** Hoàn thiện `learning` API đọc cấu trúc đa khối/đa SGK/chương/bài + `world-map` API khung.
  - **M3:** Hoàn thiện Design System Components (`Button`, `Card`, `HpBar`, `XpBar`, `Modal`), App Shell Game HUD, Landing Page & Hub khung.
  - **M4:** Hoàn thiện màn hình Login, Register, Character Onboarding (`/onboarding`) và trang Character Profile cơ bản.
- **Definition of Done (DoD):** Người dùng tạo tài khoản, tạo nhân vật, chọn Lớp/Bộ SGK và thấy thanh Level/XP/Gold đồng bộ từ DB thật; refresh trang không mất phiên đăng nhập.

### Phase 3 (Tuần 5–6): Learning Core, World Map & Question Renderer
- **Mục tiêu:** Học sinh mở World Map, chọn vùng đất, vào chương học, đọc bài có công thức KaTeX, vượt qua Checkpoints và nhận XP thật.
- **Phân công song song:**
  - **M1:** Dựng EventBus (`domain-events.ts`), `progression` (tính Mastery & Unlock Evaluator) lắng nghe `lesson.completed`.
  - **M2:** Hoàn thiện `learning` (`POST /lessons/:id/complete`), `practice` Grading Engine cho 4 dạng câu hỏi (`SINGLE`, `MULTI`, `TRUE_FALSE_GROUP`, `SHORT_ANSWER`), nạp bộ dữ liệu học tập đã chốt cho giai đoạn MVP.
  - **M3:** Hoàn thiện **World Map 2D SVG** (`/world`) và **Realm Map** (`/world/:slug`) hiển thị đầy đủ trạng thái `LOCKED / UNLOCKED / COMPLETED / COMING_SOON`.
  - **M4:** Hoàn thiện **Lesson Codex (`/learn/:lessonId`)** + component tái sử dụng **`QuestionRenderer` (4 dạng + KaTeX)**.
- **Definition of Done (DoD):** Chạy xuyên suốt: World Map → Chọn bài học → Đọc lý thuyết KaTeX → Làm Checkpoints → Nhận XP thật (bấm lần 2 không nhận đúp) → Mastery tăng.

### Phase 4 (Tuần 7–8): Practice Arena, Quest Engine & Citadel Supply
- **Mục tiêu:** Khép kín vòng lặp kinh tế & động lực (Học/Luyện tập → Hoàn thành Quest → Claim Gold → Mua vật phẩm tiêu hao).
- **Phân công song song:**
  - **M1:** Hoàn thiện `quest` (Main/Daily/Side + Event Listeners + Claim có idempotency) và `character/shop` (`POST /shop/purchase` atomic transaction) + Achievements cơ bản.
  - **M2:** Hoàn thiện `practice` (thuật toán Anti-repeat 7 ngày, Dynamic difficulty, Daily XP Cap 30 câu/ngày) + Unit test Grading Engine.
  - **M3:** Nâng cấp Nexus Citadel Hub (`/hub`) hiển thị Daily Quests, nút "Tiếp tục hành trình", Mastery tổng quan, hiệu ứng Level-up toast.
  - **M4:** Hoàn thiện **Practice Arena (`/practice/:chapterId`)**, **Quest Board (`/quests`)** với hiệu ứng nhận thưởng, và tab **Citadel Supply Shop** trong `/character`.
- **Definition of Done (DoD):** Làm bài học hoặc luyện tập tự động tăng thanh tiến độ Quest; Claim Quest cộng XP/Gold an toàn; mua được `HP Potion` / `Aegis Scroll` / `Oracle Crystal` vào túi đồ.

### Phase 5 (Tuần 9–10): Combat Engine & Boss Battle Arena
- **Mục tiêu:** Ra mắt điểm nhấn quan trọng nhất của STUDYVERSE — trận đấu Boss chiến thuật theo lượt có Khiên Boss và Weakness Report.
- **Phân công song song:**
  - **M1:** Kiểm thử tích hợp Event `battle.won` / `battle.lost` với `reward`, `quest`, `progression` (mở khóa chương tiếp theo sau khi hạ Chapter Boss) + tối ưu truy vấn DB.
  - **M2:** Hoàn thiện `combat` module (`combat-engine.pure.ts`, `start`, `item`, `turn`, `abandon`, Boss Shield Phase 40% HP, First Clear vs Replay reward, Weakness Report) + 100% Unit Tests.
  - **M3:** Hoàn thiện **Boss Battle Arena (`/battle/:bossId`)**: Sprite Nhân vật vs Boss, HP/Focus/Shield bars, nút Tactical Triad (`STRIKE / OVERDRIVE / GUARD_SCAN`), khay vật phẩm, VFX đòn đánh/vỡ khiên, màn hình Victory & Weakness Report *(nhúng `QuestionRenderer` của M4)*.
  - **M4:** Tinh chỉnh UI/UX toàn ứng dụng, làm mượt luồng chuyển từ Weakness Report sang Practice ôn lỗi sai, bổ sung bộ đề & Boss data kiểm duyệt chéo.
- **Definition of Done (DoD):** Chơi trọn vẹn 1 chương từ đầu đến cuối: học bài → mở Mini-Boss → dùng Potion/Overdrive phá Khiên Boss → hạ Chapter Boss → mở khóa Chương tiếp theo; test thua Boss hiển thị đúng Weakness Report và không trừ XP/Gold.

### Phase 6 (Tuần 11–12): AURA AI Tutor, Security Audit & MVP Launch
- **Mục tiêu:** Tích hợp trợ lý AURA có bảo vệ chống lộ đáp án, kiểm thử toàn diện và đưa sản phẩm lên môi trường Production.
- **Phân công song song:**
  - **M1:** Security & Anti-cheat audit (rate limit, race condition Claim/Shop, bảo vệ token), cấu hình triển khai Production (Vercel cho FE + Railway/Render/VPS cho NestJS + Managed PostgreSQL + Backup).
  - **M2:** Hoàn thiện `ai-tutor` module (Gemini API proxy, SSE streaming, Socratic prompt, Anti-Spoiler khi `BATTLE_ACTIVE`, Daily Quota 20 tin nhắn/ngày).
  - **M3:** Tối ưu Responsive Mobile & hiệu năng (Lighthouse, Low Effects Mode), sửa bug UI/animation phát sinh.
  - **M4:** Hoàn thiện **AURA Global Drawer** (mở được trong Lesson & Weakness Report) + trang `/tutor`, tổ chức Playtest với 5–10 học sinh THPT và tổng hợp sửa lỗi.
- **Definition of Done (DoD):** Pass toàn bộ Checklist MVP ở Mục 4 bên dưới; hệ thống chạy ổn định trên URL Production.

---

## 3. Quy trình Git & Cộng tác Nhóm 4 Người

### 3.1. Nhánh & Quy tắc Đặt tên
- `main`: Nhánh Production (Protected — chỉ merge từ `develop` khi release).
- `develop`: Nhánh tích hợp chính (Protected — bắt buộc Pull Request + tối thiểu 1 review + CI xanh).
- Nhánh làm việc:
  - `feat/<module>-<mo-ta-ngan>` (VD: `feat/combat-boss-shield`)
  - `fix/<module>-<mo-ta-ngan>` (VD: `fix/quest-daily-timezone`)
  - `db/<mo-ta-ngan>` (cho PR thay đổi Prisma schema)
  - `docs/<mo-ta-ngan>`, `chore/<mo-ta-ngan>`

### 3.2. Quy tắc Commit (Conventional Commits)
- `<type>(<scope>): <mô tả ngắn gọn bằng tiếng Anh hoặc tiếng Việt nhất quán>`
- Ví dụ: `feat(combat): implement boss shield phase at 40 percent hp`, `fix(reward): enforce unique idempotencyKey on claim`.

### 3.3. Quy trình Đồng bộ Database & API Contract
1. **Thay đổi Prisma Schema (`packages/database`):**
   - Tạo PR `db/...` riêng biệt, nhỏ gọn **trước** PR tính năng để Member 1 review và merge sớm.
   - Sau khi merge vào `develop`, thông báo ngay cho cả nhóm chạy `git pull && pnpm db:sync`.
2. **Thay đổi API Contract (`packages/shared`):**
   - Ưu tiên backward-compatible (thêm field optional trước khi đổi/xóa field cũ).
   - Tag bắt buộc người sở hữu phía đối ứng (BE ↔ FE) vào PR review.
3. **Xử lý Conflict:** Người tạo PR tự `git rebase origin/develop` trên máy cá nhân, chạy lại `pnpm typecheck && pnpm test` xanh trước khi yêu cầu merge.

---

## 4. Checklist Hoàn thiện MVP (Launch Readiness)

### Gameplay & Học liệu
- [ ] Vòng lặp cốt lõi chơi mượt không ngắt quãng: *Đăng ký → Onboarding → World Map → Học Bài + Checkpoints → Hoàn thành Quest → Mua vật phẩm → Hạ Mini-Boss (phá Khiên) → Hạ Chapter Boss → Mở khu vực mới*.
- [ ] Hỗ trợ mượt việc chuyển đổi Lớp / Bộ SGK và hiển thị trạng thái *"Đang bị phong ấn"* cho các vùng chưa nạp nội dung.
- [ ] Toàn bộ câu hỏi và bài học nạp cho đợt ra mắt đầu tiên đã qua soát chéo (0 lỗi đáp án, 0 lỗi cú pháp KaTeX).
- [ ] Thua Boss không bị phạt XP/Gold và sinh đúng **Weakness Report** nối thẳng tới Practice & AURA.

### Kỹ thuật & Bảo mật
- [ ] CI xanh 100%: `lint`, `typecheck`, `build`, Unit test `combat-engine` & `grading-engine` & `reward-ledger`.
- [ ] Kiểm tra Network DevTools trên Lesson, Practice, Combat: **0 trường hợp lộ `correctAnswer` trước khi nộp**.
- [ ] Test đồng thời 5 request `POST /quests/:id/claim` và `POST /shop/purchase`: không cộng đúp XP/Gold, không âm Gold.
- [ ] AURA AI Tutor chạy hoàn toàn qua Backend (không lộ API Key), giới hạn quota/ngày và từ chối tiết lộ đáp án khi đang trong trận Boss.

### UI/UX & Vận hành
- [ ] Responsive chuẩn trên Desktop (`≥ 1280px`) và Mobile (`375px+`), công thức KaTeX dài tự cuộn ngang không tràn khung.
- [ ] Triển khai Production ổn định kèm Backup PostgreSQL tự động và ghi nhận lỗi (Error Tracking).
- [ ] Hoàn thành ít nhất 1 vòng Playtest thực tế với 5–10 học sinh THPT và xử lý hết lỗi nghiêm trọng (P0/P1).
