# 03. DATABASE DESIGN (ERD, OWNERSHIP & PRISMA SCHEMA)

> **Hệ quản trị:** PostgreSQL | **ORM:** Prisma (`packages/database`) | **Thiết kế:** Đa khối (10–12), đa bộ SGK, đa môn học (Data-driven)

---

## 1. Sơ đồ Quan hệ Dữ liệu (ERD)

```mermaid
erDiagram
    User ||--o| Character : "owns"
    User ||--o{ RefreshToken : "holds"
    Character ||--o{ CharacterItem : "owns"
    Item ||--o{ CharacterItem : "catalog"

    Grade ||--o{ Subject : "contains"
    Textbook ||--o{ Chapter : "organizes"
    Subject ||--o{ Chapter : "contains"
    Chapter ||--o{ Lesson : "contains"
    Lesson ||--o{ Question : "tests"
    Chapter ||--o{ Boss : "guarded_by"

    User ||--o{ LearningProgress : "tracks"
    Lesson ||--o{ LearningProgress : "measured_by"
    User ||--o{ PracticeAttempt : "submits"
    Question ||--o{ PracticeAttempt : "answered_in"

    User ||--o{ BattleSession : "fights"
    Boss ||--o{ BattleSession : "encountered_in"
    BattleSession ||--o{ BattleTurn : "records"

    Quest ||--o{ UserQuest : "assigned_to"
    User ||--o{ UserQuest : "progresses"

    User ||--o{ XPTransaction : "earns"
    User ||--o{ CurrencyTransaction : "transacts"
    Achievement ||--o{ UserAchievement : "unlocked_by"
    User ||--o{ UserAchievement : "achieves"

    User ||--o{ TutorConversation : "chats"
    TutorConversation ||--o{ TutorMessage : "contains"
```

---

## 2. Quyền Sở hữu Dữ liệu theo Module (Table Ownership)

> **Quy tắc:** Chỉ Module chủ sở hữu mới có quyền **ghi (`create/update/delete`)** trực tiếp vào bảng của mình. Module khác muốn thay đổi dữ liệu phải gọi Public Service hoặc bắn Domain Event.

| Module sở hữu | Các bảng thuộc sở hữu | Ghi chú bảo toàn dữ liệu |
|---|---|---|
| `auth` | `User`, `RefreshToken` | Lưu mật khẩu đã hash (`argon2`/`bcrypt`), không bao giờ trả `passwordHash`. |
| `character` | `Character`, `Item`, `CharacterItem` | `Character.gold`, `level`, `currentXp` được cập nhật đồng bộ qua `reward` transaction. |
| `learning` | `Grade`, `Textbook`, `Subject`, `Chapter`, `Lesson` | Hỗ trợ mở rộng nhiều khối/SGK/môn qua cờ `isPublished`. |
| `practice` | `Question`, `PracticeAttempt` | Cột `correctAnswer` bị loại khỏi mọi query trả về Client khi chưa nộp bài. |
| `progression` | `LearningProgress` | Lưu `isCompleted` và `masteryScore (0–100)` tách biệt với RPG Level. |
| `combat` | `Boss`, `BattleSession`, `BattleTurn` | Lưu trọn trạng thái trận đấu trên Server (`askedQuestionIds`, `weakTopicTags`, `bossShieldRemaining`). |
| `quest` | `Quest`, `UserQuest` | `UserQuest` có khóa duy nhất `(userId, questId, assignedDate)` để hỗ trợ Daily reset sạch sẽ. |
| `reward` | `XPTransaction`, `CurrencyTransaction`, `Achievement`, `UserAchievement` | Sổ cái bất biến (append-only ledger) chống gian lận với `@unique idempotencyKey`. |
| `ai-tutor` | `TutorConversation`, `TutorMessage` | Lưu lịch sử hội thoại theo ngữ cảnh và `tokensUsed` để kiểm soát hạn mức ngày. |

---

## 3. Thiết kế Giao dịch, Chống Gian lận & Nạp Dữ liệu

### 3.1. Sổ cái & Chống gian lận XP/Gold
- Mọi thay đổi XP và Gold đều chạy trong `prisma.$transaction`:
  1. Insert bản ghi vào `XPTransaction` hoặc `CurrencyTransaction` với `idempotencyKey` duy nhất (VD: `lesson_complete:{userId}:{lessonId}`, `quest_claim:{userQuestId}`, `battle_win:{battleSessionId}`).
  2. Nếu trùng key → PostgreSQL throw unique violation (`P2002`) → transaction rollback → chống tuyệt đối double-click hay replay attack.
  3. Cập nhật số dư/Level/MaxHP/BaseATK trên `Character` trong cùng transaction.
  4. Khi mua vật phẩm (`delta < 0`), kiểm tra điều kiện nguyên tử `where: { id: characterId, gold: { gte: totalPrice } }` để đảm bảo không bao giờ âm Gold.

### 3.2. Kiến trúc Content Seeder cho Đa khối / Đa bộ SGK
Để tránh nghẽn dữ liệu khi chưa chốt bộ môn cố định, thư mục `packages/database/seeds/` được tổ chức mô-đun:
```text
packages/database/seeds/
├── index.ts                 # Orchestrator chạy idempotent (upsert theo slug/code)
├── core/
│   ├── grades.seed.ts       # Lớp 10, 11, 12
│   ├── textbooks.seed.ts    # KNTT, CTST, Cánh Diều
│   ├── items.seed.ts        # 3 Consumables + Cosmetics cơ bản
│   └── achievements.seed.ts
└── realms/                  # Thêm môn/khối nào chỉ cần thêm 1 folder JSON/TS
    └── <subject-grade>/     # VD: math-10-kntt/, physics-12-kntt/
        ├── subject.json
        ├── chapters.json
        ├── lessons.json
        ├── questions.json
        ├── bosses.json
        └── quests.json
```

### 3.3. Quy tắc Tiến hóa Schema (Schema Evolution)
1. Mọi thay đổi bắt buộc tạo migration bằng `prisma migrate dev --name <mo_ta_ngan>`, không dùng `db push` cho nhánh chung.
2. Không xóa hoặc đổi tên cột đang được code sử dụng ngay lập tức; dùng mô hình **Expand & Contract** (thêm cột mới nullable → đồng bộ dữ liệu → bỏ cột cũ ở PR sau).
3. Các trường cấu hình mở rộng (`contentBlocks`, `optionsJson`, `conditionJson`, `unlockRuleJson`, `effectJson`) dùng `Json` kèm Zod validator trong `packages/shared` để thêm loại block/quest mới mà không phải chạy migration liên tục.

---

## 4. Prisma Schema Đề xuất (`packages/database/prisma/schema.prisma`)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ==================== ENUMS ====================

enum Role {
  STUDENT
  ADMIN
}

enum QuestionType {
  SINGLE_CHOICE
  MULTI_CHOICE
  TRUE_FALSE_GROUP // 4 mệnh đề a, b, c, d chuẩn đề thi THPT 2025+
  SHORT_ANSWER     // Trả lời ngắn (số, phân số, biểu thức chuẩn hóa)
}

enum QuestType {
  MAIN_STORY
  DAILY
  MASTERY_SIDE
}

enum QuestStatus {
  ACTIVE
  COMPLETED // Đạt điều kiện, chờ người chơi bấm Claim
  CLAIMED   // Đã nhận thưởng
  EXPIRED
}

enum BattleStatus {
  IN_PROGRESS
  VICTORY
  DEFEAT
  ABANDONED
}

enum BossType {
  MINI_BOSS
  CHAPTER_BOSS
}

enum ItemType {
  CONSUMABLE
  COSMETIC_TITLE
  COSMETIC_FRAME
}

// ==================== AUTH & CHARACTER ====================

model User {
  id           String   @id @default(cuid())
  email        String   @unique
  passwordHash String
  role         Role     @default(STUDENT)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  character            Character?
  refreshTokens        RefreshToken[]
  learningProgress     LearningProgress[]
  practiceAttempts     PracticeAttempt[]
  battleSessions       BattleSession[]
  userQuests           UserQuest[]
  xpTransactions       XPTransaction[]
  currencyTransactions CurrencyTransaction[]
  achievements         UserAchievement[]
  tutorConversations   TutorConversation[]
}

model RefreshToken {
  id        String   @id @default(cuid())
  userId    String
  tokenHash String   @unique
  expiresAt DateTime
  createdAt DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
}

model Character {
  id             String    @id @default(cuid())
  userId         String    @unique
  displayName    String
  avatarId       String    @default("scholar_01")
  equippedTitle  String?
  equippedFrame  String?
  gradeLevel     Int       @default(10) // 10, 11, 12
  textbookSlug   String    @default("kntt") // kntt, ctst, cd
  level          Int       @default(1)
  currentXp      Int       @default(0)
  totalXp        Int       @default(0)
  gold           Int       @default(100)
  maxHp          Int       @default(100)
  baseAtk        Int       @default(20)
  streakDays     Int       @default(0)
  lastActiveDate DateTime?
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt

  user  User            @relation(fields: [userId], references: [id], onDelete: Cascade)
  items CharacterItem[]
}

model Item {
  id          String   @id @default(cuid())
  code        String   @unique // hp_potion, aegis_scroll, oracle_crystal
  name        String
  description String
  type        ItemType
  priceGold   Int
  effectJson  Json
  isActive    Boolean  @default(true)

  owners CharacterItem[]
}

model CharacterItem {
  id          String @id @default(cuid())
  characterId String
  itemId      String
  quantity    Int    @default(1)

  character Character @relation(fields: [characterId], references: [id], onDelete: Cascade)
  item      Item      @relation(fields: [itemId], references: [id])

  @@unique([characterId, itemId])
}

// ==================== LEARNING & WORLD CONTENT ====================

model Grade {
  id       Int       @id // 10, 11, 12
  name     String    // "Lớp 10"
  subjects Subject[]
}

model Textbook {
  id       String    @id @default(cuid())
  slug     String    @unique // "kntt", "ctst", "cd"
  name     String
  chapters Chapter[]
}

model Subject {
  id          String   @id @default(cuid())
  gradeId     Int
  slug        String   @unique // VD: "math-10", "physics-12"
  name        String
  realmName   String   // VD: "Axiom Spire"
  realmTheme  String   // VD: "math_realm"
  description String
  mapPosX     Float    // Tọa độ % trên World Map SVG (0..100)
  mapPosY     Float
  isPublished Boolean  @default(false)
  orderIndex  Int      @default(0)

  grade    Grade     @relation(fields: [gradeId], references: [id])
  chapters Chapter[]

  @@index([gradeId, isPublished])
}

model Chapter {
  id             String   @id @default(cuid())
  subjectId      String
  textbookId     String
  slug           String   @unique
  title          String
  realmZoneName  String
  orderIndex     Int
  unlockRuleJson Json?    // VD: { "requiredBossCode": "..." }
  isPublished    Boolean  @default(false)

  subject  Subject  @relation(fields: [subjectId], references: [id])
  textbook Textbook @relation(fields: [textbookId], references: [id])
  lessons  Lesson[]
  bosses   Boss[]

  @@index([subjectId, textbookId, orderIndex])
}

model Lesson {
  id            String   @id @default(cuid())
  chapterId     String
  slug          String   @unique
  title         String
  orderIndex    Int
  estimatedMins Int      @default(10)
  rewardXp      Int      @default(40)
  rewardGold    Int      @default(15)
  contentBlocks Json     // Mảng block Markdown + KaTeX: theory, keyPoint, example, image
  mapPosX       Float    @default(20)
  mapPosY       Float    @default(50)

  chapter   Chapter            @relation(fields: [chapterId], references: [id], onDelete: Cascade)
  questions Question[]
  progress  LearningProgress[]

  @@index([chapterId, orderIndex])
}

// ==================== PRACTICE & QUESTION BANK ====================

model Question {
  id            String       @id @default(cuid())
  lessonId      String
  topicTag      String
  type          QuestionType
  difficulty    Int          @default(2) // 1..4
  promptMd      String       // Markdown + KaTeX
  mediaUrl      String?
  optionsJson   Json?        // Chỉ phần đề/lựa chọn gửi cho Client
  correctAnswer Json         // Ẩn tuyệt đối khi chưa nộp
  explanationMd String
  hintMd        String?
  isCheckpoint  Boolean      @default(false)
  isActive      Boolean      @default(true)

  lesson   Lesson            @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  attempts PracticeAttempt[]

  @@index([lessonId, difficulty, isActive])
  @@index([topicTag])
}

model LearningProgress {
  id              String    @id @default(cuid())
  userId          String
  lessonId        String
  isCompleted     Boolean   @default(false)
  completedAt     DateTime?
  masteryScore    Float     @default(0) // 0..100
  questionsSolved Int       @default(0)
  questionsRight  Int       @default(0)
  updatedAt       DateTime  @updatedAt

  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  lesson Lesson @relation(fields: [lessonId], references: [id], onDelete: Cascade)

  @@unique([userId, lessonId])
}

model PracticeAttempt {
  id           String   @id @default(cuid())
  userId       String
  questionId   String
  submittedAns Json
  isCorrect    Boolean
  timeSpentMs  Int
  source       String   // "CHECKPOINT" | "PRACTICE" | "BATTLE"
  createdAt    DateTime @default(now())

  user     User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  question Question @relation(fields: [questionId], references: [id], onDelete: Cascade)

  @@index([userId, questionId, createdAt])
}

// ==================== COMBAT & BOSS ====================

model Boss {
  id              String   @id @default(cuid())
  chapterId       String
  code            String   @unique
  name            String
  title           String
  type            BossType
  spriteId        String
  maxHp           Int
  baseAtk         Int
  shieldThreshold Float    @default(0.4)
  shieldHitsReq   Int      @default(2)
  rewardXp        Int
  rewardGold      Int
  unlockRuleJson  Json     // VD: { "minCompletedLessons": 2 }
  mapPosX         Float    @default(80)
  mapPosY         Float    @default(50)

  chapter  Chapter         @relation(fields: [chapterId], references: [id], onDelete: Cascade)
  sessions BattleSession[]
}

model BattleSession {
  id                  String       @id @default(cuid())
  userId              String
  bossId              String
  status              BattleStatus @default(IN_PROGRESS)
  playerHp            Int
  playerMaxHp         Int
  playerFocus         Int          @default(0)
  comboCount          Int          @default(0)
  aegisActive         Boolean      @default(false)
  potionsUsed         Int          @default(0)
  oracleUsed          Int          @default(0)
  bossHp              Int
  bossMaxHp           Int
  bossShieldRemaining Int          @default(0)
  bossStunned         Boolean      @default(false)
  turnCount           Int          @default(0)
  currentQuestionId   String?
  askedQuestionIds    String[]
  weakTopicTags       String[]
  rank                String?      // "S" | "A" | "B"
  startedAt           DateTime     @default(now())
  endedAt             DateTime?

  user  User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  boss  Boss         @relation(fields: [bossId], references: [id])
  turns BattleTurn[]

  @@index([userId, bossId, status])
}

model BattleTurn {
  id              String   @id @default(cuid())
  battleSessionId String
  turnNumber      Int
  action          String   // "STRIKE" | "OVERDRIVE" | "GUARD_SCAN" | "USE_ITEM"
  questionId      String?
  isCorrect       Boolean?
  damageToBoss    Int      @default(0)
  damageToPlayer  Int      @default(0)
  createdAt       DateTime @default(now())

  session BattleSession @relation(fields: [battleSessionId], references: [id], onDelete: Cascade)

  @@index([battleSessionId, turnNumber])
}

// ==================== QUEST, REWARD & LEDGER ====================

model Quest {
  id             String    @id @default(cuid())
  code           String    @unique
  type           QuestType
  title          String
  description    String
  conditionJson  Json
  rewardXp       Int
  rewardGold     Int
  rewardItemCode String?
  orderIndex     Int       @default(0)
  isActive       Boolean   @default(true)

  userQuests UserQuest[]
}

model UserQuest {
  id           String      @id @default(cuid())
  userId       String
  questId      String
  status       QuestStatus @default(ACTIVE)
  currentCount Int         @default(0)
  targetCount  Int
  assignedDate String      // "PERMANENT" hoặc "YYYY-MM-DD" cho Daily
  completedAt  DateTime?
  claimedAt    DateTime?

  user  User  @relation(fields: [userId], references: [id], onDelete: Cascade)
  quest Quest @relation(fields: [questId], references: [id])

  @@unique([userId, questId, assignedDate])
  @@index([userId, status])
}

model XPTransaction {
  id             String   @id @default(cuid())
  userId         String
  amount         Int
  sourceType     String   // "LESSON" | "QUEST" | "BATTLE" | "PRACTICE"
  sourceId       String
  idempotencyKey String   @unique
  createdAt      DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, createdAt])
}

model CurrencyTransaction {
  id             String   @id @default(cuid())
  userId         String
  delta          Int      // Dương = thưởng, Âm = chi tiêu
  balanceAfter   Int
  sourceType     String   // "LESSON" | "QUEST" | "BATTLE" | "SHOP_BUY"
  sourceId       String
  idempotencyKey String   @unique
  createdAt      DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, createdAt])
}

model Achievement {
  id            String  @id @default(cuid())
  code          String  @unique
  title         String
  description   String
  icon          String
  conditionJson Json
  rewardTitle   String?

  unlocks UserAchievement[]
}

model UserAchievement {
  id            String   @id @default(cuid())
  userId        String
  achievementId String
  unlockedAt    DateTime @default(now())

  user        User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  achievement Achievement @relation(fields: [achievementId], references: [id])

  @@unique([userId, achievementId])
}

// ==================== AI TUTOR (AURA) ====================

model TutorConversation {
  id          String   @id @default(cuid())
  userId      String
  contextType String   // "GENERAL" | "LESSON" | "BATTLE_REVIEW" | "BATTLE_ACTIVE"
  contextId   String?
  title       String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  user     User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  messages TutorMessage[]

  @@index([userId, updatedAt])
}

model TutorMessage {
  id             String   @id @default(cuid())
  conversationId String
  role           String   // "user" | "assistant"
  contentMd      String
  tokensUsed     Int      @default(0)
  createdAt      DateTime @default(now())

  conversation TutorConversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)

  @@index([conversationId, createdAt])
}
```
