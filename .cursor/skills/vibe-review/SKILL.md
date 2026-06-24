---
name: vibe-review
description: Phase 5 / F5 — risk-first review. Output review.md, zero blocking findings.
---

# Review

Checklist:
- Đúng AC / plan?
- Regression, scope creep?
- Secrets leaked?

Output: `docs/review.md` hoặc `docs/features/<id>/review.md`
Severity: `blocking` | `minor` — fix minor auto; blocking → Implement.

Bootstrap: pass → Test. Feature: pass → Ship.
