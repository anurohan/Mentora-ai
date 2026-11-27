# MENTORA requirements traceability

Audit date: 2026-11-24 (Asia/Calcutta)

Status is assigned only from repository evidence and the checks listed in the Test column. `VERIFIED` is reserved for repeatable end-to-end evidence; none was established in this audit. Implementation completion below counts requirements with any implementation evidence (`IN_PROGRESS`, `IMPLEMENTED`, `TESTED`, or `VERIFIED`), and is intentionally different from verified completion.

| ID | Feature | Implementation | Test | Status | Evidence |
|---|---|---|---|---|---|
| ENV-001 | Windows/local runtime | `package.json`, `START_MENTORA.bat`, `src/index.ts` | `npm run audit` | IMPLEMENTED | Node 22.23.1 and win32 reported; no installer |
| ARC-001 | Local-first application foundation | `src/server.ts`, `public/` | Source review | IMPLEMENTED | Node HTTP server, static browser client, JSON store |
| AUTH-001 | Registration | `src/server.ts` `/api/register`, `public/app.js` | `npm test` | TESTED | Registration returns a bearer token; test covers account creation |
| AUTH-002 | Login | `src/server.ts` `/api/login`, `public/app.js` | `npm test` | TESTED | Login verifies scrypt/legacy passwords and returns a token |
| AUTH-003 | Logout | `public/app.js` | Source review | IMPLEMENTED | Client removes local user state; no server session to revoke |
| AUTH-004 | Profile persistence and ownership | `src/server.ts`, `public/app.js` | Security inspection | IN_PROGRESS | Bearer ownership is enforced; durable profile settings and session persistence remain |
| AI-001 | Syllabus upload | `public/app.js`, `src/server.ts` | Source review | IN_PROGRESS | Only comma-separated manual topics; no PDF syllabus upload/parser |
| AI-002 | Topic extraction | `src/extraction.ts`, `src/server.ts` | `npm test` | TESTED | PDF, DOCX, PPTX, TXT and Markdown extraction with provenance pass fixture tests |
| AI-003 | Topic-wise summaries | — | Feature search | NOT_STARTED | No summary endpoint or persisted summaries |
| AI-004 | Contextual AI tutor | `src/server.ts` `/api/tutor`, `src/retrieval.ts`, `public/app.js` | `npm test` | IN_PROGRESS | Ollama adapter, retrieval citations and honest fallback exist; conversation history remains |
| AI-005 | Follow-up questions | `src/server.ts` `/api/tutor` | Source review | IN_PROGRESS | Endpoint accepts a topic only and does not retain conversation context |
| ANI-001 | Interactive 2D animations | `public/app.js` `animationBind` | Source review | IMPLEMENTED | Five canvas templates with play, pause, step, restart controls |
| ANI-002 | 3D educational animations | — | Feature search | NOT_STARTED | No 3D library, renderer, or scene implementation |
| MON-001 | Camera permission, initialization, and face presence signal | `public/app.js`, `public/enhancements.js` | Source review; physical test not authorized | PARTIALLY_IMPLEMENTED | Real opt-in `getUserMedia` stream path and optional browser `FaceDetector`; no pinned model, one-face cap, and no physical verification |
| MON-002 | Eye visibility and blink estimation | — | Feature search | NOT_IMPLEMENTED | No eye landmark, eyelid, or blink model |
| MON-003 | Head pose and looking-away signals | — | Feature search | NOT_IMPLEMENTED | No pose or gaze model; visibility warnings are not head-pose detection |
| MON-004 | Mobile phone detection | — | Feature search | NOT_IMPLEMENTED | No phone-trained object-detection model or inference pipeline |
| MON-005 | Away-from-desk estimation | `public/enhancements.js` | Source review; physical test not authorized | PARTIALLY_IMPLEMENTED | Hidden-tab event only; no camera-based body/desk inference |
| MON-006 | Camera failure, recovery, consent, status, and local media handling | `public/app.js`, `public/enhancements.js`, `desktop/main.cjs` | Source review; physical test not authorized | PARTIALLY_IMPLEMENTED | Catch/retry/stop controls and visible status exist; no track-ended recovery or hardware test; no raw camera upload path found |
| WARN-001 | Visual first/second warning | `public/enhancements.js` | Source review | IMPLEMENTED | Visibility-change warning UI and cooldown exist |
| WARN-002 | Custom warning sound | `public/enhancements.js` | Source review | IN_PROGRESS | Generated oscillator sound exists; no user selection or settings persistence |
| WARN-003 | Persist warning events | `src/server.ts` activity API | Source review | NOT_STARTED | Warnings are not stored as warning records |
| HIST-001 | Daily study tracking | `src/server.ts`, `public/app.js` | Live state smoke | IN_PROGRESS | Sessions persist, but dates are not grouped into daily reports |
| HIST-002 | Weekly/monthly analytics | `public/app.js` `analytics` | Source review | IN_PROGRESS | Total/session count only; no weekly/monthly aggregation |
| HIST-003 | Study session timeline | `public/app.js` `journey` | Source review | IMPLEMENTED | Stored sessions render in reverse chronological order |
| HIST-004 | Historical calendar/reports | — | Feature search | NOT_STARTED | No calendar or daily report view |
| LIB-001 | Personal file storage | `src/server.ts` `/api/library/upload` | `npm test` | TESTED | Upload storage and owner isolation pass; full quotas/preview remain |
| LIB-002 | Document search/retrieval | `src/server.ts` library routes | `npm test` | IN_PROGRESS | Owner-scoped search/download/delete work; no content extraction or RAG retrieval |
| UI-001 | Weather/festival/season themes | `src/environment.ts`, `src/server.ts` | `npm test` | IN_PROGRESS | Offline resolver supports time, seasons, supported festival overrides and focus reduced-motion; live weather/calendar adapters remain |
| UI-002 | Explore and Focus modes | `public/app.js`, `public/styles.css` | Source review | IN_PROGRESS | Navigation and focus monitor exist; explicit modes are not implemented |
| SYNC-001 | Durable local storage | `src/server.ts`, `data/mentora.json` | Build/source review | IMPLEMENTED | JSON file is loaded and saved by the server; no automated restart test |
| SYNC-002 | Cloud synchronization | `.env.example` only | Feature search | NOT_STARTED | No adapter, queue, conflict handling, or cloud API |
| SEC-001 | Authentication and authorization security | `src/server.ts`, `tests/security.test.mjs` | `npm test` | TESTED | Bearer auth, anonymous denial, isolation, IDOR and logout tests pass |
| SEC-002 | Privacy/accessibility controls | `public/app.js`, `public/enhancements.js` | Source review | IN_PROGRESS | Explicit camera/mic permission and local-media intent; no accessibility audit or deletion controls |
| QA-001 | Automated QA coverage | `package.json`, `tests/security.test.mjs` | `npm test`, `npm run lint` | TESTED | 5 security tests pass; lint script remains missing |
| QA-002 | Developer audit dashboard | `public/qa-dashboard.html`, `public/qa-dashboard.js`, `reports/project-audit.json` | Static source review | IMPLEMENTED | Unlinked local dashboard with module/status/priority/test filters |

## Completion calculation

## 2026-11-27 login-free development mode

- `MENTORA_AUTH_MODE=local` is the default. The server creates and persists the fixed local identity `local-development-user`; no client identity header is trusted. Status: **IMPLEMENTED** and covered by `tests/local-mode.test.mjs`.
- The browser entry point renders the dashboard directly, has no login/register/logout control, and refreshes through `/api/state`. Status: **TESTED** by the Chrome E2E journey.
- `/api/register` and `/api/login` are unavailable in local mode while the existing account authentication code remains reusable under `MENTORA_AUTH_MODE=account`. Status: **IMPLEMENTED**.
- `/api/cloud/*` is explicitly unavailable in local mode and does not reach PostgreSQL or object storage. Status: **TESTED** locally; live cloud behavior remains **BLOCKED**.
- Local-mode persistence and ownership checks remain active across restart. No account data is deleted or migrated silently.

## 2026-11-27 implementation update

- Animation studio now browser-tests all ten existing engine definitions and exercises step, back, reset, speed, zoom, and explanation controls for each. Status: **BROWSER_TESTED** for the deterministic engine/UI integration.
- `src/cloud.ts` provides configured PostgreSQL sync records and object-storage PUT/GET/DELETE adapters; `/api/cloud/status` reports configuration. No live service is configured, so cloud status remains **BLOCKED**.
- Authenticated `/api/backup` and owner-scoped `/api/restore` were added and covered by automated tests. Local backup/restore is **AUTOMATED_TESTED**; corruption recovery and production durability remain open.
- `/api/tutor/status` checks the configured Ollama `/api/tags` endpoint and required model without fabricating availability. Live model inference remains **BLOCKED** when the provider/model is unavailable.
- `/api/tutor` now refuses unsupported questions, constrains configured Ollama prompts to retrieved source chunks, returns `grounded` and provenance citations, and persists owner-scoped tutor history. Status: **IMPLEMENTED**; live provider inference: **BLOCKED**.
- `/api/cloud/sync` and `/api/cloud/records` connect authenticated users to the configured PostgreSQL adapter with bounded batches, retryable writes, and timestamp conflict protection. Status: **IMPLEMENTED**; live service: **BLOCKED**.

- Total requirements: **35**
- Requirements with implementation evidence: **26/35 = 74.3%** (`IN_PROGRESS` + `IMPLEMENTED` + `TESTED` + `VERIFIED`)
- Requirements with complete implementation status: **13/35 = 37.1%** (`IMPLEMENTED` + `TESTED` + `VERIFIED`)
- Requirements verified end-to-end: **0/35 = 0%**

The requested implementation percentage is reported as 74.3% because it measures implementation evidence, not completeness. The stricter 37.1% figure is included to prevent partial work from being mistaken for a finished feature.
