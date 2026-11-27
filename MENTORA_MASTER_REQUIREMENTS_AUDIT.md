# MENTORA Master Requirements Audit

Date: 2026-11-27 (Asia/Calcutta). Scope: repository inspection, fresh build/test execution, local browser E2E already included in the test suite, and packaging boundary inspection. No product behavior was changed; no private data was added or deleted.

## Evidence summary

- `npm test`: PASS, 23/23 tests.
- `npm run build`, `npm run verify`, `npm run audit`: PASS.
- Browser suite: PASS for one core journey and one serious/critical Axe scan; it uses headless Chrome and no physical media or live provider.
- Extraction fixtures cover PDF, DOCX, PPTX, TXT and Markdown provenance.
- Security tests cover bearer auth, scrypt, restart persistence, ownership and IDOR cases.
- No physical webcam/microphone run, live Ollama run, live cloud synchronization, clean Windows install/uninstall, or production backup/restore run was completed.
- The current browser app exposes five canvas animation choices; the separate engine defines ten. This is not evidence that all ten are user-accessible.

## Weighted requirement register

The machine-readable register is the normative detailed table. The high-level result is: 37 promised areas audited; 15 have meaningful implementation evidence at least partially, 10 are implemented/tested only in bounded local contracts, and 12 are absent or blocked for the promised behavior. No requirement receives `VERIFIED` for the complete product behavior.

| ID range | Area | Reality | Strongest status |
|---|---|---|---|
| R01–R04 | Auth, profile, persistence | Registration/login/logout, scrypt, persisted sessions and owner filtering exist; profile management/recovery/device management are absent. | AUTOMATED_TESTED / PARTIALLY_IMPLEMENTED |
| R05–R10 | Syllabus, extraction, provenance, RAG, tutor | Multi-format extraction and deterministic retrieval/citations exist; UI syllabus flow is narrower, Ollama was unavailable, summaries/follow-ups are absent. | AUTOMATED_TESTED / BLOCKED |
| R11–R12 | Animation studio | Engine tests ten definitions, but current UI exposes five simpler canvas templates and no 3D renderer. | PARTIALLY_IMPLEMENTED |
| R13–R20 | Focus monitor and warnings | Explicit media permissions and local UI controls exist; no eye, pose, phone, or mic analyser pipeline; warning UI is not persisted event telemetry. | UI_ONLY / PARTIALLY_IMPLEMENTED |
| R21–R25 | Analytics/history/library | Sessions, measured analytics, folders, quota and owner-scoped files exist; calendar, exports, and full UI management are incomplete. | AUTOMATED_TESTED / PARTIALLY_IMPLEMENTED |
| R26–R31 | Environment, modes, sync, offline, browser | Offline resolver/weather fallback and local JSON persistence exist; Explore/Focus product modes and live cloud sync do not. | AUTOMATED_TESTED / PARTIALLY_IMPLEMENTED |
| R32–R37 | Accessibility, security, Windows, backup, recovery | Core Axe result and security tests pass; full accessibility, installer, backup/restore and operational recovery remain unverified or absent. | BROWSER_TESTED / BLOCKED |

See [MENTORA_FEATURE_REALITY_REPORT.md](./MENTORA_FEATURE_REALITY_REPORT.md) for feature-by-feature interpretation.
