# STUDYVERSE — Learn, Play, Explore, Evolve

Nền tảng **Web RPG kết hợp học tập** cho học sinh THPT Việt Nam (Lớp 10–12), xây dựng trên kiến trúc **Modular Monolith + Monorepo (`pnpm workspace`)**.

## Cấu trúc dự án

```text
STUDYVERSE/
├── apps/
│   ├── website/      # Next.js 15 + React 19 + Tailwind v4 + KaTeX + Zustand
│   └── server/       # NestJS Modular Monolith skeleton (10 Domain Modules + EventBus)
├── packages/
│   ├── shared/       # Shared Enums, API Contracts, Types & RPG Pure Formulas
│   └── database/     # Prisma Schema (PostgreSQL) & Modular Content Seeds
└── docs/             # Bộ tài liệu thiết kế chuẩn (01-gdd.md -> 06-roadmap.md)
```

## Tài liệu thiết kế
Xem đầy đủ tại [docs/README.md](./docs/README.md).

## Khởi chạy nhanh trang web mẫu

```bash
pnpm install
pnpm dev
```

Mở trình duyệt tại `http://localhost:3000` để trải nghiệm:
- **Landing Page (`/`)**: Giới thiệu thế giới Aetheria (phong cách *Arcane Futurism*).
- **Nexus Citadel Hub (`/hub`)**: Trung tâm quản lý nhân vật, Quest & Citadel Supply.
- **World Map (`/world`)**: Bản đồ 2D SVG tương tác các vùng đất tri thức.
- **Lesson Codex (`/learn`)**: Giao diện học bài với công thức **KaTeX** & Micro-Checkpoint.
- **Boss Battle Arena (`/battle`)**: Trận chiến theo lượt với **Tactical Triad** (`STRIKE / OVERDRIVE / GUARD`), **Focus**, **Boss Shield Phase** và **AURA AI Tutor Drawer**.
