# Next development task

Priority: P2 — Windows packaging and external verification.

Create a dedicated electron-builder app directory/manifest so `npm run package:win` includes the required application package manifest; rebuild and launch the installer. Hardware and live cloud verification remain external blockers.

Completed evidence: multi-format extraction, provenance retrieval, Ollama fallback, ten deterministic animations, focus permissions/noise foundation, warning preferences, measured analytics, adaptive weather fallback, library folders/quotas, sync queue contracts, and a real Chrome core journey are covered by 22 automated tests plus browser E2E. Hardware verification, OCR, conversation history, live cloud services, extended browser coverage, and packaging remain unfinished.

## 2026-11-27 implementation checkpoint

- All ten existing animation definitions are now exposed and exercised in the browser E2E journey.
- Ollama availability/model probing is exposed at `/api/tutor/status`; no unavailable provider is represented as a fake answer.
- Optional PostgreSQL and object-storage adapters are implemented in `src/cloud.ts`; live configuration and multi-device verification remain external blockers.
- Authenticated local backup/restore endpoints are implemented and owner-scoped tests pass.
- Current validation: `npm run build` passes; `npm test` passes 25/25.

Next: configure and live-test Ollama, then perform physical CV verification, live cloud verification, and a clean Windows installer cycle. Do not promote those statuses without real evidence.

## 2026-11-27 current execution

- Tutor grounding guard, provider fallback, citations, and owner-scoped conversation history are implemented in `src/server.ts`; Ollama remains **BLOCKED** because `127.0.0.1:11434` is not running in this environment.
- All ten existing animation engines are visible through the Animation Studio selector and the serial browser suite exercises controls for every definition.
- Cloud retry behavior and authenticated PostgreSQL sync routes are implemented; live database/object-storage configuration remains **BLOCKED**.
- `npm test` passes 25/25 with test concurrency forced to 1 because the two integration suites use fixed ports. A Windows packaging attempt reached unpacked Electron output but did not produce an installer; the volume became constrained while packaging and clean-install verification remains **NOT_STARTED**.

## Camera and CV audit checkpoint — 2026-11-27

- The camera path is a real opt-in browser `getUserMedia` stream with visible status and cleanup, but physical Windows webcam behavior remains **UNVERIFIED** because no explicit hardware-test consent was provided.
- Optional browser `FaceDetector` is the only face-related inference path. It is conditional, unpinned, capped at one face, and does not provide identity recognition.
- Eye/blink, head pose, gaze, true away-from-desk, and phone detection are **NOT_IMPLEMENTED**. The FPS display measures video playback frames and does not establish CV performance or CPU/GPU utilization.
- See [MENTORA_CAMERA_CV_REALITY_REPORT.md](../MENTORA_CAMERA_CV_REALITY_REPORT.md), [MENTORA_CV_MODEL_INVENTORY.md](../MENTORA_CV_MODEL_INVENTORY.md), and [MENTORA_CV_TEST_RESULTS.md](../MENTORA_CV_TEST_RESULTS.md) for evidence and the controlled future test protocol.

## 2026-11-27 login-free development mode

- Default local mode is implemented and tested: direct dashboard, refresh-safe state loading, persisted server-owned local identity, no auth controls, and no client-supplied identity trust.
- Account authentication remains available only with `MENTORA_AUTH_MODE=account`; the security suite runs in that mode to preserve regression coverage.
- Cloud endpoints return `503 LOCAL_MODE_CLOUD_DISABLED` in local mode. Live cloud setup, hardware CV verification, Ollama inference, and installer verification remain external blockers.
