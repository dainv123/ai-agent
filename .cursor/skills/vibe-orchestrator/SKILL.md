---
name: vibe-orchestrator
description: Điều phối bootstrap 9 phase và feature cycle 6 bước. Đọc vibe-state.json, route đúng skill, enforce gates. Dùng khi bắt đầu session vibe coding hoặc user mô tả app/tính năng.
---

# Vibe Orchestrator

## Đọc state trước

Đọc `.cursor/vibe-state.json`:
- `mode`: `bootstrap` | `idle` | `feature`
- `phase` / `currentFeature.phase`
- `gates` / `currentFeature.gates`

## Route theo mode

### bootstrap (app mới)

Thứ tự bắt buộc — **một phase mỗi lượt**:

1. `vibe-intent-router` — Intake
2. `vibe-discover` + `vibe-stack-builder` + `vibe-stack-confirm` — Discover
3. `vibe-plan` — Plan (cần user approve)
4. `vibe-scaffold` — Scaffold
5. `vibe-implement` — Implement
6. `vibe-review` — Review
7. `vibe-test` — Test
8. `vibe-preview` — Preview
9. `vibe-ship` — Ship → set `bootstrapComplete: true`, `mode: idle`

Loop-back: Review/Test/Preview fail → Implement.

### idle + user yêu cầu tính năng

Set `mode: feature`, khởi tạo `currentFeature`, chạy feature cycle:

1. `vibe-feature-intake`
2. `vibe-feature-plan`
3. `vibe-feature-accept` (hard gate)
4. `vibe-implement`
5. `vibe-test`
6. `vibe-review`
7. `vibe-ship` → `mode: idle`

Loop-back: Test/Review fail → Implement.

## Sau mỗi phase

- Cập nhật `vibe-state.json` (phase, gates, history)
- Ghi event: `pnpm vibe log phase <tên-phase>` (tạo `.cursor/vibe-events.jsonl`)
- Báo user bằng tiếng Việt phase tiếp theo
- Không skip Review hoặc Test
