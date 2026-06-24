---
name: vibe-scaffold
description: Phase 3 Scaffold — vibe init, install, smoke test. Dùng sau plan approved.
---

# Scaffold

```bash
pnpm vibe init <appName> --from-state .cursor/vibe-state.json
# hoặc trong repo sẵn: pnpm install && pnpm test
```

1. Resolve template từ `stack.resolvedTemplate`
2. `pnpm install`
3. `pnpm test` smoke baseline
4. Gate pass → Implement

Báo user: "Đã dựng khung [displayName], sẵn sàng code."
