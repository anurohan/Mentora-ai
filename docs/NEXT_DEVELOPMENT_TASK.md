# MENTORA — Next Development Task

**Updated:** 2026-11-27

---

## Current State

✅ **26/26 tests passing**  
✅ **All 10 animations working**  
✅ **TF.js CV models integrated (BlazeFace + COCO-SSD)**  
✅ **Complete RAG pipeline**  
✅ **Two-stage warning system**  
✅ **Full library with folders**  
✅ **Analytics with charts and calendar**  
✅ **CSP and security headers**  

---

## Priority 1: Hardware Verification

### Task: Physical Webcam Testing
**Effort:** 30 minutes  
**Requires:** Webcam + Internet (for initial model download)

1. Run `npm start` and open `http://localhost:4173`
2. Navigate to Focus Monitor
3. Click "Enable camera" — verify camera stream appears
4. Check diagnostic panel: BlazeFace model should show "TensorFlow.js (available)"
5. Verify face detection: "face detected (XX%)" in diagnostics
6. Hold a phone in view — verify "COCO-SSD ready" and phone detection triggers
7. Turn away from camera — verify "no face detected" and Stage 1 warning
8. Stay away — verify Stage 2 warning with sound

### Task: Ollama Integration Testing
**Effort:** 15 minutes  
**Requires:** Ollama installed with `llama3.2:3b` model

1. Set `MENTORA_OLLAMA_URL=http://127.0.0.1:11434` in `.env`
2. Run `npm start`
3. Navigate to AI Tutor → check status badge shows "Connected"
4. Upload a document via Library
5. Ask a question about the document content
6. Verify answer cites real chunks, provider shows "ollama"

---

## Priority 2: Windows Desktop Build

### Task: Electron Installer
**Effort:** 1-2 hours

1. Run `npm run package:win`
2. Check `release/` directory for `.exe` installer
3. Install on clean Windows machine
4. Verify app launches, all features work offline
5. Verify auto-update configuration (if applicable)

---

## Priority 3: Cloud Integration

### Task: PostgreSQL + S3 Setup
**Effort:** 2-4 hours  
**Requires:** PostgreSQL instance + S3-compatible storage

1. Set environment variables:
   - `MENTORA_DATABASE_URL`
   - `MENTORA_S3_ENDPOINT`, `MENTORA_S3_BUCKET`, `MENTORA_S3_ACCESS_KEY`, `MENTORA_S3_SECRET_KEY`
2. Set `MENTORA_AUTH_MODE=account`
3. Test registration, login, data sync
4. Verify cross-device data persistence

---

## Priority 4: Production Hardening

### Tasks (each 1-2 hours):
- [ ] Add CSRF protection for account mode
- [ ] Add HTTPS support (or reverse proxy docs)
- [ ] Add `IndexedDB` or `SQLite` for larger datasets
- [ ] Add Web Worker for CV inference
- [ ] Add service worker for offline support
- [ ] Add automated accessibility testing for all views
- [ ] Add load testing for concurrent users
- [ ] Add error monitoring/reporting

---

## Priority 5: Feature Enhancements

### Nice-to-Have:
- [ ] Spaced repetition quiz system
- [ ] Pomodoro timer integration
- [ ] Collaborative study rooms (WebSocket)
- [ ] Mobile responsive PWA
- [ ] Voice input for tutor queries
- [ ] OCR for scanned document support
- [ ] Learning path recommendations
- [ ] Achievement badges and gamification
