# 04. API CONTRACTS (REST API v1)

> **Nguồn chân lý duy nhất:** Toàn bộ Request/Response schema được định nghĩa bằng **Zod** trong `packages/shared/src/contracts/` và export TypeScript types cho cả `apps/website` lẫn `apps/server`.

---

## 1. Quy ước Chung (Global Conventions)

### 1.1. Base URL & Versioning
- Prefix: `/api/v1`
- Tài liệu Swagger tự sinh trên môi trường dev: `/api/docs`

### 1.2. Response Envelope Thống nhất
```json
// Thành công (200 / 201)
{
  "data": { "...": "..." },
  "meta": {
    "timestamp": "2026-12-18T14:30:00.000Z",
    "requestId": "req_01j..."
  }
}

// Lỗi (4xx / 5xx)
{
  "error": {
    "code": "BATTLE_LOCKED",
    "message": "Bạn cần hoàn thành tối thiểu 2 bài học trong chương này để mở khóa Boss.",
    "details": {}
  },
  "meta": {
    "timestamp": "2026-12-18T14:30:00.000Z",
    "requestId": "req_01j..."
  }
}
```

### 1.3. Bộ Mã Lỗi Chuẩn (Domain Error Codes)
| HTTP Status | Error Code | Ý nghĩa |
|---|---|---|
| `400` | `VALIDATION_ERROR` | Payload sai định dạng Zod schema |
| `401` | `UNAUTHORIZED` / `TOKEN_EXPIRED` | Thiếu hoặc hết hạn Access Token |
| `403` | `FORBIDDEN` / `CONTENT_LOCKED` / `BATTLE_LOCKED` | Chưa đủ điều kiện mở khóa khu vực/Boss |
| `404` | `RESOURCE_NOT_FOUND` | Không tìm thấy bài học, câu hỏi, trận đấu |
| `409` | `ALREADY_CLAIMED` / `INSUFFICIENT_GOLD` / `INSUFFICIENT_FOCUS` / `TURN_MISMATCH` | Vi phạm nghiệp vụ hoặc request trùng lặp |
| `429` | `AI_QUOTA_EXCEEDED` / `RATE_LIMITED` | Hết hạn mức hỏi AURA trong ngày hoặc vượt tần suất gọi |

---

## 2. Danh sách Endpoints theo Module

### 2.1. Authentication (`modules/auth`)
| Method | Endpoint | Quyền | Request Body | Response `data` |
|---|---|---|---|---|
| `POST` | `/auth/register` | Public | `{ email, password }` | `{ accessToken, user: { id, email, role } }` *(Set HttpOnly Refresh Cookie)* |
| `POST` | `/auth/login` | Public | `{ email, password }` | `{ accessToken, user, hasCharacter: boolean }` |
| `POST` | `/auth/refresh` | Refresh Cookie | — | `{ accessToken }` |
| `POST` | `/auth/logout` | Auth | — | `{ loggedOut: true }` *(Thu hồi Refresh Token)* |

### 2.2. Character, Inventory & Citadel Supply (`modules/character`)
| Method | Endpoint | Quyền | Request Body | Response `data` |
|---|---|---|---|---|
| `POST` | `/character` | Auth | `{ displayName, avatarId, gradeLevel, textbookSlug }` | `{ character }` |
| `GET` | `/character/me` | Auth | — | `{ character, nextLevelXp, inventory[], achievements[], recentTransactions[] }` |
| `PATCH` | `/character/me` | Auth | `{ displayName?, avatarId?, equippedTitle?, equippedFrame?, gradeLevel?, textbookSlug? }` | `{ character }` |
| `GET` | `/shop/items` | Auth | — | `{ items: [{ code, name, description, type, priceGold, effectJson, ownedQty }] }` |
| `POST` | `/shop/purchase` | Auth | `{ itemCode, quantity, clientRequestId }` | `{ goldRemaining, inventoryItem }` |

### 2.3. World Map & Exploration (`modules/world-map`)
| Method | Endpoint | Quyền | Query / Params | Response `data` |
|---|---|---|---|---|
| `GET` | `/world/catalog` | Auth | — | `{ grades[], textbooks[] }` *(Dùng cho bộ lọc Lớp/SGK)* |
| `GET` | `/world/map` | Auth | `?gradeLevel=10&textbookSlug=kntt` | `{ grade, textbook, realms: [{ slug, name, realmName, realmTheme, status, mapPosX, mapPosY, masteryPercent, bossesCleared, totalBosses }] }` |
| `GET` | `/world/realms/:realmSlug` | Auth | `?textbookSlug=kntt` | `{ realm, chapters: [{ id, title, realmZoneName, status, unlockReason?, masteryPercent, lessons[], bosses[] }] }` |

> *Ghi chú trạng thái Node:* `status` trả về 1 trong 3 giá trị: `"LOCKED" | "UNLOCKED" | "COMPLETED"` (với vùng chưa có nội dung trả `"COMING_SOON"`).

### 2.4. Learning (`modules/learning`)
| Method | Endpoint | Quyền | Request Body | Response `data` |
|---|---|---|---|---|
| `GET` | `/lessons/:lessonId` | Auth | — | `{ lesson: { id, title, estimatedMins, contentBlocks[] }, checkpoints: PublicQuestion[], progress }` |
| `POST` | `/lessons/:lessonId/complete` | Auth | `{ checkpointAnswers: [{ questionId, answer, timeSpentMs }] }` | `{ passed, checkpointResults[], lessonCompleted, xpGranted, goldGranted, leveledUp, newMasteryScore }` |

> **Bảo mật:** `PublicQuestion` tuyệt đối KHÔNG chứa trường `correctAnswer`.

### 2.5. Practice (`modules/practice`)
| Method | Endpoint | Quyền | Request Body | Response `data` |
|---|---|---|---|---|
| `POST` | `/practice/session` | Auth | `{ chapterId?, lessonId?, topicTags?, count: 5..15 }` | `{ sessionId, questions: PublicQuestion[] }` |
| `POST` | `/practice/submit` | Auth | `{ questionId, answer, timeSpentMs }` | `{ isCorrect, correctAnswer, explanationMd, xpGranted, dailyXpRemaining, masteryScore }` |

### 2.6. Combat & Boss Battle (`modules/combat`)
| Method | Endpoint | Quyền | Request Body | Response `data` |
|---|---|---|---|---|
| `POST` | `/battles/start` | Auth | `{ bossId }` | `{ battleState, currentQuestion: PublicQuestion, usableInventory[] }` *(Resume nếu đang có session `IN_PROGRESS`)* |
| `POST` | `/battles/:sessionId/item` | Auth | `{ itemCode }` | `{ battleState, effectMessage, oracleHint? }` |
| `POST` | `/battles/:sessionId/turn` | Auth | `{ action: "STRIKE" \| "OVERDRIVE" \| "GUARD_SCAN", answer, turnNumber, timeSpentMs }` | `{ isCorrect, correctAnswer, explanationMd, damageToBoss, damageToPlayer, shieldBroken, combatLog[], battleState, nextQuestion?, victorySummary?, weaknessReport? }` |
| `POST` | `/battles/:sessionId/abandon` | Auth | — | `{ status: "ABANDONED" }` |

#### Cấu trúc `victorySummary` & `weaknessReport`
```json
// Khi status === "VICTORY"
{
  "rank": "A",
  "isFirstClear": true,
  "xpGranted": 150,
  "goldGranted": 80,
  "leveledUp": false,
  "unlockedTargets": [{ "type": "CHAPTER", "id": "ch_02", "title": "..." }]
}

// Khi status === "DEFEAT"
{
  "weakTopics": [{ "topicTag": "giao_tap_hop", "wrongCount": 2, "lessonId": "les_02" }],
  "recommendedAction": { "practiceUrl": "/practice/ch_01?topics=giao_tap_hop" }
}
```

### 2.7. Quest (`modules/quest`)
| Method | Endpoint | Quyền | Request Body | Response `data` |
|---|---|---|---|---|
| `GET` | `/quests` | Auth | — | `{ main[], daily[], side[] }` *(Tự động đảm bảo đã sinh 3 Daily Quest của ngày hiện tại)* |
| `POST` | `/quests/:userQuestId/claim` | Auth | — | `{ xpGranted, goldGranted, itemGranted?, leveledUp, character }` |

### 2.8. AI Tutor – AURA (`modules/ai-tutor`)
| Method | Endpoint | Quyền | Request Body | Response `data` |
|---|---|---|---|---|
| `GET` | `/tutor/conversations` | Auth | — | `{ conversations[], dailyQuota: { used, limit } }` |
| `GET` | `/tutor/conversations/:id` | Auth | — | `{ conversation, messages[] }` |
| `POST` | `/tutor/chat` | Auth | `{ conversationId?, contextType, contextId?, message }` | SSE stream (`text/event-stream`) hoặc JSON `{ conversationId, replyMd, remainingDailyQuota }` |

> **Quy tắc bảo vệ của AURA:**
> - Rate limit: tối đa `5 requests / phút` / user.
> - Daily quota: tối đa `20 tin nhắn / ngày` / user (đọc từ `TutorMessage` trong ngày UTC+7).
> - Nếu `contextType === "BATTLE_ACTIVE"`, Backend kiểm tra `BattleSession.status === "IN_PROGRESS"` và áp dụng **Anti-Spoiler System Prompt** (không truyền đáp án đúng cho LLM, chỉ gợi ý kiến thức nền).
