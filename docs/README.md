# STUDYVERSE – Documentation Hub

> **Nền tảng Web RPG kết hợp học tập cho học sinh THPT Việt Nam (Lớp 10–12) — Learn, Play, Explore, Evolve**
> *Trạng thái: Blueprint đã phê duyệt (Chưa triển khai code) | Quy mô đội ngũ: 4 thành viên | Phạm vi kiến trúc: Đa khối (10–12), đa bộ SGK, đa môn (Data-driven)*

## Danh mục Tài liệu Chuẩn

| Tài liệu | Nội dung chính | Đối tượng đọc chính |
|---|---|---|
| [01-gdd.md](./01-gdd.md) | **Game Design Document:** Định vị sản phẩm, thế giới Aetheria, nhân vật, vòng lặp gameplay, Quest data-driven, Tactical Combat & Boss, Economy, Progression & Mastery | Toàn bộ 4 thành viên |
| [02-architecture.md](./02-architecture.md) | **Software Architecture & UI/UX:** Modular Monolith, Event Bus + Event Catalog, Sequence Diagrams, Tech Stack, Monorepo Tree, Design System (*Arcane Futurism*), Bảo mật & Rủi ro | Toàn bộ 4 thành viên |
| [03-database.md](./03-database.md) | **Database Design:** ERD, Ownership theo module, Anti-cheat Ledger & Transactions, Cấu trúc dữ liệu đa khối/đa SGK, Prisma Schema đề xuất, Quy tắc Migration | Member 1, Member 2 |
| [04-api-contracts.md](./04-api-contracts.md) | **API Contract (REST v1):** Response Envelope, Error Codes chuẩn, Danh sách Endpoint, Request/Response DTO, Auth & AI Quota Guard | Toàn bộ 4 thành viên |
| [05-modules.md](./05-modules.md) | **Modules & 4-Person Ownership:** Phân loại Domain vs Presentation, Quy tắc Dependency, **Phân công chi tiết cho nhóm 4 người**, Giao thức phát triển song song | Toàn bộ 4 thành viên |
| [06-roadmap.md](./06-roadmap.md) | **Roadmap, Git Workflow & MVP Checklist:** Lộ trình 12 tuần (6 Phase) cho nhóm 4 người, Quy trình Git/PR/Migration, Checklist bàn giao MVP | Toàn bộ 4 thành viên |

---

## Quyết định Cốt lõi đã Chốt
1. **Triết lý "Game-first Learning":** Học tập không tách rời khỏi RPG; tiến trình chơi game (Level/XP/Gold) và năng lực học tập thực tế (Mastery) được tách bạch rõ ràng nhưng hỗ trợ lẫn nhau.
2. **Khung Đa khối – Đa SGK – Đa môn (Configurable Content):** Hệ thống không hardcode khối lớp hay môn học; nội dung nạp qua cấu trúc `Grade → Textbook → Subject (Realm) → Chapter (Zone) → Lesson → Question`. Nhóm có thể chọn nạp 1–2 môn bất kỳ cho đợt ra mắt đầu tiên (Vertical Slice) mà không cần sửa kiến trúc.
3. **100% Server-Authoritative:** Frontend không bao giờ tự tính sát thương, kết quả chiến đấu, XP, Gold hay lưu đáp án đúng khi câu hỏi chưa được nộp.
4. **Quy mô vận hành:** Tối ưu ownership và quy trình phát triển song song cho **nhóm 4 người** trên Monorepo (`pnpm workspace` + Next.js 15 + NestJS + PostgreSQL/Prisma + `packages/shared`).
