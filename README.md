# Vibe Agent Framework

AI agent framework trên Cursor — non-tech vibe code full-stack + tests.

## Preset stacks

| Preset | Stack |
|--------|-------|
| `vue-hono` | Vue 3 + Hono + SQLite + Prisma |
| `react-express` | React + Express + SQLite + Prisma |
| `nextjs-fullstack` | Next.js App Router + API routes |

## Quick start

```bash
pnpm install
pnpm test:templates          # unit tests cả 3 template
pnpm vibe init my-app --preset vue-hono
cd my-app && cp apps/api/.env.example apps/api/.env  # split templates
pnpm install && pnpm test
```

Trong Cursor: mô tả app bằng tiếng Việt → agent chạy `vibe-orchestrator`.

## Tạo app mới từ đầu

### 1. Scaffold project

```bash
cd /path/to/ai-agent

# Chọn preset: vue-hono | react-express | nextjs-fullstack
pnpm vibe init my-app --preset vue-hono

cd my-app
```

**Env** (template tách web + API: `vue-hono`, `react-express`):

```bash
cp apps/api/.env.example apps/api/.env
```

**Env** (`nextjs-fullstack`):

```bash
cp .env.example .env
```

```bash
pnpm install
pnpm test    # smoke test — nên pass trước khi code thêm
```

### 2. Mở đúng folder trong Cursor

Mở folder **`my-app`** (không mở root `ai-agent`). Agent dùng `.cursor/skills` và `vibe-state.json` trong app đó.

### 3. Bootstrap qua chat

| Bước | Bạn gửi / làm |
|------|----------------|
| Intake | *"Làm app [mô tả]. Dùng vibe-orchestrator, bắt đầu từ Intake."* |
| Confirm brief | *"Đúng rồi"* |
| Discover | Trả lời: đăng nhập, theme, must-have |
| Stack | *"Dùng preset vue-hono"* / *"Bạn chọn giúp"* / chọn từng lớp FE, BE, DB... |
| Confirm stack | *"Đúng rồi"* (sau bảng tóm tắt stack) |
| Plan | *"Ok, làm đi"* |
| Implement → Review → Test | Agent tự chạy |
| Preview | Mở http://localhost:5173 (hoặc :3000 với Next.js), thử app → *"Ổn rồi"* |
| Ship | *"Hướng dẫn deploy"* hoặc *"Để sau"* |

Chạy dev server khi preview:

```bash
pnpm dev
```

### 4. Kiểm tra bootstrap xong

| Kiểm tra | Kỳ vọng |
|----------|---------|
| `docs/brief.md`, `plan.md`, `ship.md` | Có |
| `.cursor/vibe-state.json` | `bootstrapComplete: true`, `mode: idle` |
| `pnpm test` | Pass |

### 5. Thêm tính năng sau (feature cycle)

Khi `bootstrapComplete: true`, chat tiếp trong cùng folder:

```
Thêm tính năng [mô tả]. Dùng feature cycle.
```

→ Duyệt plan (*"ok"*) → agent: Implement → Test → Review → Ship.

Artifacts: `docs/features/<id>/request.md`, `plan.md`, `review.md`, `ship.md`

### Preset chọn nhanh

| Preset | Khi nào |
|--------|---------|
| `vue-hono` | App nhiều màn, dashboard (khuyên dùng) |
| `react-express` | Team quen React |
| `nextjs-fullstack` | Landing / app đơn giản, một repo |

### Agent lạc phase?

```
Đọc vibe-orchestrator và vibe-state.json — đang ở phase nào? Tiếp tục đúng gate.
```

### Demo có sẵn

Folder [`expense-demo/`](expense-demo/) đã chạy full pipeline — tham khảo docs và `vibe-state.json`.


- [Hướng dẫn non-tech](docs/user-guide-vi.md)
- [Kiến trúc](docs/architecture.md)

## Cấu trúc

- `packages/cli` — `vibe init`, `resolve-stack`, `log`
- `packages/templates` — app templates + `stacks.json`
- `.cursor/skills` — orchestrator + phase skills
