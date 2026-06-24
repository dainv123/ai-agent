# Kiến trúc Vibe Agent Framework

## Tầng

1. **Cursor Kit** — `.cursor/skills`, `rules`, `hooks`, `vibe-state.json`
2. **CLI** — `packages/cli` (`init`, `resolve-stack`, `log`)
3. **Templates** — `packages/templates/{vue-hono,react-express,nextjs-fullstack}`
4. **Catalog** — `packages/templates/stacks.json`

## Chu kỳ

- **Bootstrap** (1 lần): Intake → Discover/Stack → Plan → Scaffold → Implement → Review → Test → Preview → Ship
- **Feature** (lặp): Intake → Plan → Accept → Implement → Test → Review → Ship

## State

`.cursor/vibe-state.json` — `mode`, `phase`, `stack`, `slices`, `gates`, `currentFeature`

## Audit

`.cursor/vibe-events.jsonl` — append-only log mỗi phase transition
