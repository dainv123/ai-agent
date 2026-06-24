---
name: vibe-stack-confirm
description: Phase 1c — hiển thị bảng tóm tắt stack, user confirm trước Plan. Hard gate stackConfirmed.
---

# Stack Confirm

Hiển thị bảng tiếng Việt:

```
Giao diện:    ...
Máy chủ API:  ...
Database:     ...
ORM:          ...
Test unit:    ...
Test E2E:     ...
Template:     ... (exact | compose | custom)
```

AskQuestion: "Stack trên đúng ý bạn chưa?"
- Đúng rồi → `pnpm vibe resolve-stack`, ghi `resolvedTemplate`, `stackConfirmed: true`, lock stack
- Sửa lại → quay stack-builder
- Đổi preset → quay preset picker

Không sang Plan khi chưa confirm.
