# 05. MODULES ARCHITECTURE & PHÂN CÔNG NHÓM 4 NGƯỜI

> **Quy mô áp dụng chính:** Nhóm **4 thành viên** (2 Backend/Game Systems + 2 Frontend/UI-UX).
> *Mục tiêu: Ownership tuyệt đối theo thư mục, giảm tối đa conflict Git và phát triển song song ngay từ Tuần 1.*

---

## 1. Phân loại Module & Ranh giới Trách nhiệm

| Module | Vai trò kiến trúc | Sở hữu dữ liệu? | Phụ thuộc trực tiếp | Giao tiếp sự kiện |
|---|---|---|---|---|
| `auth` | Core Infra | Có (`User`, `RefreshToken`) | — | — |
| `character` | Domain Độc lập | Có (`Character`, `Item`, `CharacterItem`) | `reward` (trừ Gold khi mua shop) | Nghe `character.leveled_up` |
| `reward` | Core Ledger | Có (`XPTransaction`, `CurrencyTransaction`, `Achievement`) | `character` (cập nhật tổng trong transaction) | Nghe `lesson.completed`, `practice.answered`, `battle.won`; Bắn `character.leveled_up` |
| `quest` | Domain Độc lập | Có (`Quest`, `UserQuest`) | `reward` (khi user bấm Claim) | Nghe `lesson.completed`, `practice.answered`, `battle.won`, `battle.lost` |
| `progression` | Domain Độc lập | Có (`LearningProgress`) | `learning`, `combat` (chỉ đọc) | Nghe `lesson.completed`, `practice.answered`, `battle.won` |
| `learning` | Domain Độc lập | Có (`Grade`, `Textbook`, `Subject`, `Chapter`, `Lesson`) | `practice` (chấm checkpoints) | Bắn `lesson.completed` |
| `practice` | Domain Độc lập | Có (`Question`, `PracticeAttempt`) | `learning` (đọc metadata) | Bắn `practice.answered` |
| `combat` | Domain Orchestrator | Có (`Boss`, `BattleSession`, `BattleTurn`) | `character`, `practice`, `progression` | Bắn `battle.won`, `battle.lost` |
| `world-map` | **Presentation / Read Aggregator** | **Không** (chỉ tổng hợp dữ liệu hiển thị) | `learning`, `progression`, `combat` (read-only) | — |
| `ai-tutor` | Domain Độc lập | Có (`TutorConversation`, `TutorMessage`) | `learning`, `practice`, `combat` (read-only context) | — |

### Quy tắc Kiến trúc bắt buộc
1. **Cấm Circular Dependency:** Nếu Module A import Module B, Module B không bao giờ import Module A; mọi thông báo ngược chiều đi qua **EventBus**.
2. **Mỗi Backend module tuân thủ cấu trúc chuẩn:**
   ```text
   modules/<name>/
   ├── <name>.module.ts
   ├── <name>.controller.ts
   ├── <name>.service.ts
   ├── <name>.repository.ts      # Gói gọn mọi câu truy vấn Prisma của module
   ├── <name>-engine.pure.ts     # (Nếu có) Logic thuần không phụ thuộc DB để unit test
   └── __tests__/
   ```
3. **Cách thêm Module mới (không ảnh hưởng hệ thống cũ):** Tạo folder trong `server/src/modules/` + `website/src/features/` + contract trong `packages/shared/src/contracts/` → đăng ký vào `app.module.ts` và phát Domain Event chuẩn.
4. **Cách thay thế 1 Module (VD: đổi LLM provider hoặc Combat formula):** Mọi gọi bên ngoài đi qua Public Interface/Token; chỉ cần giữ nguyên Zod contract trong `packages/shared`.

---

## 2. Bảng Phân công Chi tiết cho Nhóm 4 Người

### Member 1 — Tech Lead & Core Backend (Platform / RPG Economy & Progression)
- **Phạm vi sở hữu:**
  - Monorepo setup (`pnpm-workspace`, `turbo.json`, CI `.github/workflows/ci.yml`), `packages/shared`, `packages/database` (review & merge migration).
  - Backend Modules: `auth`, `character` (kèm Citadel Supply Shop), `reward` (XP/Level/Gold Ledger + Achievements), `quest`, `progression` (Mastery & Unlock Evaluator), `common/events` (EventBus).
- **Thư mục sở hữu chính:**
  - `apps/server/src/common/`
  - `apps/server/src/modules/{auth,character,reward,quest,progression}/`
  - `packages/shared/` & `packages/database/prisma/`
- **Tiêu chí bàn giao:**
  - Auth JWT + Refresh Cookie an toàn; mọi giao dịch XP/Gold có `@unique idempotencyKey` và pass test race-condition.
  - EventBus hoạt động thông suốt: bắn `lesson.completed` hoặc `battle.won` tự động nhảy tiến trình Quest & Mastery.

### Member 2 — Game Systems & Content Backend (Learning / Combat / AI)
- **Phạm vi sở hữu:**
  - Backend Modules: `learning`, `practice` (4 dạng câu hỏi + Grading Engine + Anti-repeat), `combat` (Boss Battle Turn Engine + Shield Phase + Weakness Report), `world-map` (Read Aggregator), `ai-tutor` (AURA Socratic Proxy + Quota + Anti-Spoiler).
  - Hệ thống **Content Seeder** (`packages/database/seeds/`) + Validator JSON/KaTeX để nạp dữ liệu linh hoạt theo khối/SGK/môn khi chốt nội dung.
- **Thư mục sở hữu chính:**
  - `apps/server/src/modules/{learning,practice,combat,world-map,ai-tutor}/`
  - `packages/database/seeds/`
- **Tiêu chí bàn giao:**
  - Unit test đạt 100% cho `combat-engine.pure.ts` (Damage, Combo, Focus, Shield Break) và `grading-engine.pure.ts` (4 dạng câu hỏi chuẩn GDPT 2018).
  - Không bao giờ trả `correctAnswer` trong API lấy câu hỏi; AURA không lộ đáp án khi đang trong trận Boss.

### Member 3 — Frontend Lead (Design System / Game HUD / World Map / Boss Battle)
- **Phạm vi sở hữu:**
  - Kiến trúc FE (`lib/apiClient` tự refresh token, `queryClient`, `stores/` Zustand), Design System (`components/` dùng chung: `Button`, `Card`, `HpBar`, `XpBar`, `Modal`, `MathText` KaTeX).
  - App Shell (Game HUD + Focus Mode + Mobile Nav).
  - Các màn hình RPG trọng tâm: **Landing Page (`/`)**, **Nexus Citadel Hub (`/hub`)**, **World Map & Realm Map (`/world`, `/world/:slug`)**, **Boss Battle Arena (`/battle/:bossId`)** cùng hiệu ứng tấn công/vỡ khiên/Victory/Weakness Report.
- **Thư mục sở hữu chính:**
  - `apps/website/src/{components,lib,stores,styles}/`
  - `apps/website/src/features/{world-map,combat}/`
  - `apps/website/src/app/(public)/page.tsx`, `apps/website/src/app/(game)/{hub,world,battle}/`
- **Tiêu chí bàn giao:**
  - World Map SVG 60fps, hiển thị rõ 4 trạng thái (`LOCKED / UNLOCKED / COMPLETED / COMING_SOON`).
  - Boss Battle Arena phản hồi tức thì, chạy mượt trên cả Desktop và Mobile, công thức KaTeX không vỡ layout.

### Member 4 — Frontend Systems & UI/UX Designer (Learning / Practice / Quests / AI Tutor)
- **Phạm vi sở hữu:**
  - Thiết kế UI/UX (Figma wireframe & visual guide *Arcane Futurism*, bộ SVG/WebP tài nguyên cho Avatar/Boss/Items).
  - Các màn hình hệ thống & học tập: **Auth & Onboarding (`/login`, `/register`, `/onboarding`)**, **Lesson Codex (`/learn/:lessonId`)** + Checkpoint Runner, **Practice Arena (`/practice/:chapterId`)** (Question Renderer cho 4 dạng câu hỏi dùng chung với Combat!), **Quest Board (`/quests`)**, **Character & Citadel Supply (`/character`)**, **AURA AI Tutor Global Drawer & `/tutor`**.
  - Phối hợp QA E2E các luồng người dùng cuối.
- **Thư mục sở hữu chính:**
  - `apps/website/public/assets/`
  - `apps/website/src/features/{auth,learning,practice,quests,character,ai-tutor}/`
  - `apps/website/src/app/(public)/{login,register}/`, `apps/website/src/app/(game)/{onboarding,learn,practice,quests,character,tutor}/`
- **Tiêu chí bàn giao:**
  - Component `QuestionRenderer` (4 dạng chuẩn GDPT 2018 + KaTeX) sạch, tái sử dụng được bởi cả Practice và Boss Battle (Member 3 nhúng trực tiếp).
  - AURA Drawer mở được từ Lesson và Weakness Report với đúng ngữ cảnh (`contextType`, `contextId`).

---

## 3. Giao thức Phát triển Song song (Zero-Blocking Protocol)

### Việc có thể chạy ĐỒNG THỜI vs. Việc phải CHỜ NHAU

| Hoạt động | Quan hệ | Cách xử lý để không bị chờ |
|---|---|---|
| **Chốt Zod Contracts (`packages/shared`)** | Phải xong trước ở đầu mỗi Phase (Ngày 1–2) | Member 1 + 2 + 3 + 4 họp 45 phút chốt schema Request/Response rồi merge vào `develop` ngay. |
| **BE viết Service vs. FE dựng UI** | **Chạy song song 100%** | FE dùng mock fixture tuân đúng Type từ `@studyverse/shared` trong 3–4 ngày đầu, nối API thật vào cuối tuần. |
| **Member 1 (`reward`/`quest`) vs. Member 2 (`learning`/`combat`)** | **Chạy song song 100%** | Giao tiếp bằng Event Catalog (`domain-events.ts`) đã chốt sẵn từ Phase 1. |
| **Member 3 (`combat` UI) vs. Member 4 (`QuestionRenderer`)** | Chỉ giao nhau ở 1 component | Member 4 hoàn thiện props interface của `QuestionRenderer` trước ở Phase 3 để Member 3 tích hợp vào Boss Battle ở Phase 5 mà không phải chờ. |

> *Ghi chú mở rộng:* Nếu sau này đội mở rộng lên 5–6 người, tách phần **UI/UX + Assets + Content Seeding/QA** ra khỏi Member 4 & Member 2 sang Member 5/6 mà không phải thay đổi bất kỳ ranh giới thư mục nào ở trên.
