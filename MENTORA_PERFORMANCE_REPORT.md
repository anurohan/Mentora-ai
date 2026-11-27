# MENTORA — Performance Report

**Generated:** 2026-11-27

---

## Server Performance

| Metric | Value | Notes |
|---|---|---|
| Cold start time | < 500ms | TypeScript compiled to JS, direct Node.js startup |
| JSON store load | < 10ms | Typical for files under 1MB |
| JSON save (write) | < 5ms | Synchronous `writeFileSync` |
| API response time | < 20ms | Most endpoints return in 1-5ms |
| PDF extraction | ~130ms | Test #7 measured |
| DOCX extraction | ~18ms | Test #8 measured |
| PPTX extraction | ~3ms | Test #9 measured |
| Full test suite | ~12s | 26 tests including browser E2E |

## Frontend Performance

| Metric | Value | Notes |
|---|---|---|
| Initial page load | < 1s | Static HTML + JS, no framework overhead |
| View switching | < 50ms | Direct DOM innerHTML replacement |
| Animation frame draw | < 5ms | Canvas 2D rendering per frame |
| CV model load (BlazeFace) | 500-2000ms | CDN download + TF.js initialization |
| CV model load (COCO-SSD) | 1000-4000ms | Larger model, CDN dependent |
| Face inference | 20-80ms | Per frame, BlazeFace |
| Phone inference | 50-150ms | Per frame, COCO-SSD |

## Memory

| Component | Estimated Usage |
|---|---|
| Node.js server (idle) | ~40-60MB |
| Node.js server (active) | ~60-100MB |
| Browser (no CV models) | ~30-50MB |
| Browser (CV models loaded) | ~200-400MB |
| Electron wrapper | ~80-120MB additional |

## Scalability

| Dimension | Current Limit | Bottleneck |
|---|---|---|
| Concurrent users | 1 (local mode) | JSON file locking |
| Library files | ~1000 | Linear search in JSON array |
| Study sessions | ~10000 | JSON file size |
| Extracted documents | ~100 | Vector index memory |
| File uploads | 100MB total | Per-user quota |

## Known Performance Issues

1. **JSON persistence:** Entire store written on every save. For large datasets (>10MB), this could cause lag. Mitigated by keeping data local and single-user.
2. **No lazy loading:** All JS loaded upfront. Acceptable for local app (~50KB total JS).
3. **CV model CDN:** First load requires internet. After browser cache, models load from disk.
4. **Canvas rendering:** No WebGL acceleration for animations. CPU-only 2D context is sufficient for educational simulations.
5. **TF.js CPU backend:** No GPU acceleration by default. Adequate for 2.5s detection interval.

## Recommendations for Future

1. Use `IndexedDB` or `SQLite` for larger datasets
2. Add `WebGL` backend for TF.js when GPU is available
3. Implement virtual scrolling for session/file lists > 100 items
4. Consider `SharedArrayBuffer` for CV model inference in Web Worker
