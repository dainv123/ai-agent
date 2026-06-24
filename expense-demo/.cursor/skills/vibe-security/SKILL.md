---
name: vibe-security
description: Phase 5b Security — audit deps, basic OWASP gate sau Review bootstrap hoặc trước Ship feature lớn.
---

# Vibe Security (optional gate)

Chạy khi app sắp ship hoặc feature chạm auth/data nhạy cảm:

1. `pnpm audit --audit-level=high` (nếu có)
2. Không commit `.env`, secrets trong diff
3. API: validate input (Zod), không log body nhạy cảm

Output: ghi vào `docs/review.md` section Security.
Blocking: critical CVE, secret trong code.
