---
name: vibe-stack-builder
description: Phase 1b — user chọn từng lớp stack (FE, BE, DB, ORM, test) với gợi ý + Tùy chọn khác. Đọc packages/templates/stacks.json.
---

# Stack Builder

Đọc `packages/templates/stacks.json`.

## Flow

1. Hỏi entry: preset shortcut | tự chọn từng lớp | "bạn chọn giúp"
2. Hỏi từng layer qua AskQuestion (tối đa 2 layer/lượt):
   - frontend, backend, database, orm, unitTest, e2e
   - Mỗi câu: options từ catalog + **Tùy chọn khác**
3. Ghi `stack.layers` vào vibe-state.json
4. Hand off → `vibe-stack-confirm`

Preset chỉ prefill — user vẫn sửa từng layer được.
