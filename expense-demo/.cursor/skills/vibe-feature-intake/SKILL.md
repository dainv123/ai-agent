---
name: vibe-feature-intake
description: F0 — parse yêu cầu tính năng mới khi bootstrapComplete. Một feature per cycle.
---

# Feature Intake

Trigger: user nói "thêm", "làm thêm", "build feature" khi `mode: idle`.

1. Parse → `docs/features/<id>/request.md`
2. Confirm scope 1 feature với user
3. Khởi tạo `currentFeature` trong vibe-state
4. → `vibe-feature-plan`

Stack không đổi — đọc từ `vibe-state.stack`.
