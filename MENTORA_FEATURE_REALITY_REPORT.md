# MENTORA Feature Reality Report

## What is real

The local Node/TypeScript server, JSON persistence, bearer sessions, password hashing, owner checks, request limits, baseline headers, document extraction, deterministic hashed-token retrieval, citations, local library endpoints, folders/quota, measured session analytics, warning preference persistence, weather fallback, and sync queue contracts are implemented. These statements are supported by source inspection and the passing automated tests.

## What is only partial or UI-level

The tutor has a real retrieval path and an Ollama adapter, but the fresh test deliberately observed `provider: unavailable`; no live inference or answer-quality evaluation was performed. The focus screen requests `getUserMedia` and shows streams, but camera access is not face/eye/pose/phone analysis. The microphone stream is permission-only. Warning UI and generated tones are not a persisted two-stage event system. The browser UI’s learning/library/settings views are simpler than the backend contracts. The ten-definition engine is tested as a JavaScript module, while the visible app’s animation selector contains five choices.

## What is absent or blocked

Topic summaries, conversation memory, 3D simulations, eye activity, head pose, phone detection, real away-from-desk estimation, microphone analysis, historical calendar, cloud adapter, live sync, backup/restore, full profile management, and a verified Windows installer are not complete. Weather is live only when a provider URL is configured; festival support is an explicit override list rather than a live regional calendar.

## Verdict by requested question

MENTORA is not 100% functional and is not ready for real students as a public release. It is a credible local foundation with a tested core slice, but advanced product promises are not met.

## Development-mode implementation update

The default development runtime is now login-free local single-user mode. A server-created `local-development-user` owns persisted local records; browser clients cannot select an identity. Existing account authentication remains available through `MENTORA_AUTH_MODE=account` for security regression tests and future reactivation. Cloud routes are disabled in local mode and return an honest unavailable response. This is locally automated-tested, not a production account or cloud verification claim.
