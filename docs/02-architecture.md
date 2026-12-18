# 02. SOFTWARE ARCHITECTURE & UI/UX DESIGN SYSTEM

> **Kiến trúc:** Modular Monolith + Internal Event Bus | **Monorepo:** `pnpm workspace` + Turborepo

---

## 1. Kiến trúc Tổng thể (System Architecture)

STUDYVERSE áp dụng mô hình **Modular Monolith** trên NestJS để đảm bảo:
1. Tốc độ triển khai và debug nhanh cho nhóm **4 người** (không gánh chi phí vận hành của Microservices).
2. Tách biệt rạch ròi từng nghiệp vụ qua ranh giới Module, dễ tách dịch vụ về sau nếu cần scale.
3. Loại bỏ vòng phụ thuộc chéo (circular dependency) bằng **Internal Event Bus (`@nestjs/event-emitter`)**.

```mermaid
flowchart TB
    subgraph Client["apps/website (Next.js 15 + React 19 + Tailwind v4)"]
        UI["Game UI: Hub, World Map SVG, Lesson Codex, Boss Arena, AURA Drawer"]
        State["TanStack Query (Server State) + Zustand (HUD & Animation State)"]
        UI --> State
    end

    Shared["packages/shared (Zod Schemas, API Contracts, Enums, Pure Helpers)"]
    Client -.-> Shared
    Server -.-> Shared

    subgraph Server["apps/server (NestJS Modular Monolith)"]
        API["REST API v1 Controllers + JWT Guard + Throttler Guard"]

        subgraph DomainModules["Domain Modules"]
            MAuth["auth"]
            MChar["character (Profile + Inventory + Supply Shop)"]
            MLearn["learning (Grades, Textbooks, Subjects, Chapters, Lessons)"]
            MPrac["practice (Question Bank, Grading, Anti-repeat)"]
            MWorld["world-map (Read Aggregator)"]
            MCombat["combat (Bosses, Turn Engine, Shield Mechanics)"]
            MQuest["quest (Rule Evaluator, Daily/Main/Side)"]
            MProg["progression (Mastery & Unlock Evaluator)"]
            MReward["reward (XP/Level/Gold Ledger, Achievements)"]
            MAI["ai-tutor (AURA Socratic Proxy + Quota)"]
        end

        EventBus(("Internal Event Bus - EventEmitter2"))

        API --> DomainModules
        MLearn -- "lesson.completed" --> EventBus
        MPrac -- "practice.answered" --> EventBus
        MCombat -- "battle.won / battle.lost" --> EventBus
        EventBus --> MQuest
        EventBus --> MProg
        EventBus --> MReward
    end

    subgraph Infra["Data & External Services"]
        PG[("PostgreSQL + Prisma ORM (packages/database)")]
        LLM["LLM Provider API (Gemini 2.5 Flash via Backend)"]
    end

    DomainModules --> PG
    MAI --> LLM
```

---

## 2. Danh mục Domain Events (Internal Event Catalog)

Các module tạo sự kiện chỉ bắn Event chứa payload chuẩn định nghĩa tại `apps/server/src/common/events/domain-events.ts`, không import trực tiếp `QuestService`, `ProgressionService` hay `RewardService`.

| Event Name | Producer | Consumers | Payload chính |
|---|---|---|---|
| `lesson.completed` | `learning` | `reward`, `quest`, `progression` | `{ userId, lessonId, chapterId, subjectId, rewardXp, rewardGold }` |
| `practice.answered` | `practice` | `reward`, `quest`, `progression` | `{ userId, questionId, lessonId, chapterId, topicTag, isCorrect, difficulty, source }` |
| `battle.won` | `combat` | `reward`, `quest`, `progression` | `{ userId, bossId, bossType, chapterId, rank, isFirstClear, rewardXp, rewardGold }` |
| `battle.lost` | `combat` | `quest` | `{ userId, bossId, chapterId, weakTopicTags[] }` |
| `character.leveled_up` | `reward` | `quest`, `character` | `{ userId, oldLevel, newLevel }` |

### Ví dụ Luồng dữ liệu thực tế: Một lượt Đánh Boss & Nhận Thưởng

```mermaid
sequenceDiagram
    actor Player as Học sinh (Browser)
    participant FE as Next.js Combat UI
    participant Combat as CombatModule
    participant Prac as PracticeModule
    participant Bus as EventBus
    participant Reward as RewardModule
    participant Quest as QuestModule
    participant DB as PostgreSQL

    Player->>FE: Chọn OVERDRIVE + Đáp án
    FE->>Combat: POST /api/v1/battles/:id/turn { action, answer, turnNumber }
    Combat->>DB: Load BattleSession + Kiểm tra ownership & turnNumber
    Combat->>Prac: verifyAnswer(questionId, answer)
    Prac-->>Combat: { isCorrect: true, explanationMd, topicTag }
    Combat->>Combat: Tính Damage, Combo, Shield Break (Pure Engine)
    Combat->>DB: Ghi BattleTurn + Cập nhật BossHP = 0 (VICTORY)
    Combat->>Bus: emit("battle.won", payload)
    par Phản ứng độc lập qua EventBus
        Bus->>Reward: grantRewards(XP, Gold, idempotencyKey) trong DB Transaction
        Bus->>Quest: incrementMatchingQuests(userId, "BATTLE_WON")
    end
    Combat-->>FE: Trả về { turnResult, bossHp: 0, victorySummary, rewards }
    FE-->>Player: Chạy hiệu ứng Vỡ Khiên -> Màn hình Victory + Cập nhật HUD
```

---

## 3. Đánh giá & Chốt Tech Stack

Đối chiếu với nền tảng hiện hữu trong `apps/website/package.json`:

| Tầng | Công nghệ chốt | Lý do chọn |
|---|---|---|
| **Frontend Core** | **Next.js 15 (App Router)**, **React 19**, **TypeScript 5.8**, **Tailwind CSS v4** | Đã khởi tạo sẵn trong `apps/website`, tối ưu SSR cho Landing Page và Client interactivity cho Game UI. |
| **FE State & Fetch** | **TanStack Query v5** + **Zustand v5** (đã cài) | TanStack Query quản lý cache API (Character, Quests, World Map); Zustand quản lý UI/HUD state, combat animation queue và AURA Drawer. |
| **Math & Motion** | **KaTeX** (đã cài) + `react-markdown` + `remark-math` + `rehype-katex` + **Motion (Framer Motion)** + **Lucide React** (đã cài) | Hiển thị chính xác công thức Toán/Lý/Hóa; animation nhẹ đạt 60fps trên web/mobile. |
| **Backend Core** | **NestJS**, **TypeScript**, `@nestjs/event-emitter`, `@nestjs/throttler`, `@nestjs/swagger` | Chuẩn hóa Modular Monolith, DI rõ ràng, tự sinh tài liệu Swagger cho FE tích hợp. |
| **Shared Contracts** | **Zod** (`packages/shared`) + `nestjs-zod` | Một nguồn chân lý duy nhất cho validation và TypeScript types giữa FE và BE. |
| **Database** | **PostgreSQL** + **Prisma ORM** (`packages/database`) | Hỗ trợ quan hệ chặt, JSONB (content blocks, quest rules, answers) và ACID transactions cho XP/Gold. |
| **Authentication** | **JWT Access Token (15m)** + **Refresh Token (HttpOnly Cookie)** + `argon2`/`bcrypt` | An toàn, gọn nhẹ, không phụ thuộc phức tạp giữa Next.js và NestJS. |
| **AI Tutor Proxy** | **Google Gemini API (`@google/genai` — Gemini 2.5 Flash)** qua NestJS | Tốc độ phản hồi nhanh, hỗ trợ tiếng Việt & công thức khoa học tốt, chi phí thấp, hỗ trợ streaming. |
| **Monorepo** | **pnpm workspace** + **Turborepo** | Cài đặt nhanh, chia sẻ package nội bộ (`@studyverse/shared`, `@studyverse/database`), chạy `typecheck`/`test`/`build` song song. |

---

## 4. Cấu trúc Source Code Đầy đủ (Monorepo)

```text
STUDYVERSE/
├── .github/
│   ├── workflows/ci.yml         # CI: lint, typecheck, unit test cho mọi PR
│   └── PULL_REQUEST_TEMPLATE.md
├── apps/
│   ├── website/                 # Next.js 15 Frontend
│   │   ├── public/assets/       # SVG/WebP nén: realms, bosses, avatars, items
│   │   └── src/
│   │       ├── app/             # Route layer mỏng (page.tsx chỉ render feature)
│   │       │   ├── (public)/    # /, /login, /register
│   │       │   └── (game)/      # Layout có Game HUD + AURA Global Drawer
│   │       │       ├── onboarding/
│   │       │       ├── hub/
│   │       │       ├── world/
│   │       │       ├── learn/
│   │       │       ├── practice/
│   │       │       ├── battle/
│   │       │       ├── quests/
│   │       │       ├── character/
│   │       │       └── tutor/
│   │       ├── features/        # Tách biệt tuyệt đối theo tính năng
│   │       │   ├── auth/
│   │       │   ├── character/
│   │       │   ├── world-map/
│   │       │   ├── learning/
│   │       │   ├── practice/
│   │       │   ├── combat/
│   │       │   ├── quests/
│   │       │   └── ai-tutor/
│   │       ├── components/      # Design System dùng chung (Button, Card, HpBar, MathText)
│   │       ├── stores/          # Zustand stores (hudStore, tutorDrawerStore)
│   │       ├── lib/             # apiClient (auto-refresh JWT), queryClient, utils
│   │       └── styles/          # globals.css, design-tokens.css, katex.css
│   │
│   └── server/                  # NestJS Modular Monolith Backend
│       └── src/
│           ├── main.ts
│           ├── app.module.ts
│           ├── config/          # Env validation (Zod)
│           ├── common/          # Guards, Decorators, Filters, Domain Events
│           └── modules/         # 10 Domain Modules độc lập
│               ├── auth/
│               ├── character/
│               ├── learning/
│               ├── practice/
│               ├── world-map/
│               ├── combat/
│               ├── quest/
│               ├── progression/
│               ├── reward/
│               └── ai-tutor/
│
├── packages/
│   ├── shared/                  # @studyverse/shared (Zod contracts, enums, constants)
│   │   └── src/
│   │       ├── enums/
│   │       ├── contracts/
│   │       ├── constants/
│   │       └── types/
│   └── database/                # @studyverse/database (Prisma schema, migrations, seeds)
│       ├── prisma/
│       ├── seeds/               # Bộ dữ liệu JSON/TS tách theo Grade/Subject/Boss/Quest
│       └── src/index.ts
│
├── docs/                        # Bộ tài liệu sống (01-gdd.md -> 06-roadmap.md)
├── .env.example
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

---

## 5. Sơ đồ Màn hình & Design System ("Arcane Futurism")

### 5.1. Sơ đồ Màn hình (Sitemap)
```mermaid
flowchart LR
    Root["STUDYVERSE"] --> Pub["Public"]
    Root --> Game["Game Shell (HUD + AURA Drawer)"]

    Pub --> P1["/ Landing Page"]
    Pub --> P2["/login & /register"]

    Game --> G1["/onboarding (Tạo Nhân vật)"]
    Game --> G2["/hub (Nexus Citadel Dashboard)"]
    Game --> G3["/world (World Map 2D SVG)"]
    Game --> G4["/world/:realmSlug (Realm & Chapter Nodes)"]
    Game --> G5["/learn/:lessonId (Lesson Codex + Checkpoints)"]
    Game --> G6["/practice/:chapterId (Practice Skirmish)"]
    Game --> G7["/battle/:bossId (Turn-based Boss Arena)"]
    Game --> G8["/quests (Quest Board)"]
    Game --> G9["/character (Profile, Inventory & Citadel Supply)"]
    Game --> G10["/tutor (AURA AI Tutor Full Page)"]
```

### 5.2. Design Tokens chuẩn
- **Nền & Bề mặt (Ưu tiên dễ đọc chữ dài & công thức):**
  - `--bg-void`: `#090B14` | `--bg-surface`: `#121629` | `--bg-elevated`: `#1B213D`
- **Màu thương hiệu & Ngữ nghĩa Gameplay:**
  - `--accent-arcane`: `#7C5CFF` (Tím pha lê — CTA chính)
  - `--accent-aether`: `#22D3EE` (Cyan phát sáng — Focus, World Map paths, AURA AI)
  - `--accent-gold`: `#F5B742` (Vàng kim — Gold, Rank S, Achievements)
  - `--hp-player`: `#22C55E` | `--hp-boss`: `#F43F5E` | `--shield`: `#38BDF8`
- **Typography:**
  - Tiêu đề/HUD: `Be Vietnam Pro` hoặc `Space Grotesk` (hỗ trợ dấu tiếng Việt chuẩn).
  - Nội dung bài học/câu hỏi: `Inter` / `Plus Jakarta Sans` + `KaTeX`.
  - Chỉ số số học (HP, XP, Gold, Combo): `JetBrains Mono` (`font-variant-numeric: tabular-nums`).
- **Quy tắc hiệu năng & Responsive:**
  - World Map dùng **SVG tương tác + ảnh WebP nén (< 150KB)**, tọa độ Node theo `% (mapPosX, mapPosY)`.
  - Chỉ animate thuộc tính GPU (`transform`, `opacity`), có tùy chọn **Low Effects Mode** cho máy yếu.
  - Tự động bật **Focus Mode** (thu gọn thanh HUD) khi vào `/learn` và `/battle`.

---

## 6. Bảo mật, Chống gian lận & Quản trị Rủi ro

| Rủi ro trọng yếu | Biện pháp kỹ thuật bắt buộc |
|---|---|
| **Lộ đáp án qua Network / DevTools** | Repository chỉ `select` các trường hiển thị khi gửi câu hỏi cho Client; tuyệt đối không trả `correctAnswer` cho tới khi người chơi nộp bài/lượt đánh. |
| **Gian lận XP/Gold hoặc Double-Click Race Condition** | Mọi cộng/trừ XP & Gold đi qua `RewardService` sử dụng `prisma.$transaction` + cột `@unique idempotencyKey`. |
| **Prompt Injection & Cháy ví AI Tutor** | Khi ngữ cảnh là trận đánh/câu hỏi chưa nộp, Backend không đưa đáp án đúng vào prompt; giới hạn `20 tin nhắn/ngày/học sinh` và rate-limit `5 req/phút`. |
| **Sai công thức hoặc lỗi dữ liệu học tập** | Xây bộ validator kiểm tra JSON Seed & cú pháp KaTeX trước khi nạp vào DB; tách thư mục seed theo từng môn để dễ rà soát chéo. |
| **Lệch kiểu dữ liệu giữa FE và BE** | Toàn bộ DTO dùng chung từ `packages/shared` (Zod schemas); CI tự chặn merge nếu `pnpm typecheck` fail. |
