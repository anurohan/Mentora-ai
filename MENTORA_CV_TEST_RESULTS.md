# MENTORA camera and CV test results

Test date: 2026-11-27 (Asia/Calcutta)

## Test authorization

No physical webcam test was performed. The request requires explicit consent before using the available Windows webcam, and this audit did not receive that consent. No physical result is fabricated.

## Evidence-based test matrix

| Test | Result | Evidence |
|---|---|---|
| Inspect camera permission request path | **Source evidence** | [public/app.js](public/app.js:15) uses user-triggered `getUserMedia({video:true})`; [desktop/main.cjs](desktop/main.cjs:19) permits Electron media requests. |
| Inspect live stream attachment and cleanup | **Source evidence** | Stream is assigned to `#cameraPreview`; disable and clear paths stop tracks. |
| Inspect face inference path | **Source evidence only** | Optional browser `FaceDetector` is called on a video element; no physical frame was supplied. |
| Verify multiple faces | **Fail by implementation inspection** | Both relevant detector constructions cap results at one face. |
| Verify face present/absent transitions | **Unverified** | Conditional logic exists, but no camera run with controlled present/absent frames occurred. |
| Verify eyes/blinks | **Not implemented** | No eye/landmark/blink pipeline found. |
| Verify head pose and looking away | **Not implemented** | No pose/gaze pipeline found. |
| Verify away from desk | **Partial source behavior only** | Hidden-tab timing exists; camera-based desk presence does not. |
| Verify phone detection | **Not implemented** | No phone-trained object detector or inference path found. |
| Verify FPS/CPU/GPU | **Unverified and incomplete** | Playback FPS display exists; detector latency and CPU/GPU metrics do not. |
| Verify denial/failure/recovery | **Unverified** | Catch/retry/stop code exists; no prompt denial, unplug, track-ended, or recovery run occurred. |
| Verify visible status and consent | **Source evidence only** | Explicit buttons and status labels exist; no real prompt interaction occurred. |
| Verify no raw media upload/storage | **Source evidence only** | No camera media upload path found; derived activity events are persisted. No network trace or physical run was performed. |

## Physical test status

The following remain **UNVERIFIED** until explicit consent is provided and a controlled Windows run is completed: camera permission grant, live preview, real frame delivery, browser detector availability, present/absent transitions, denied permission, device failure, track ending, retry/recovery, and sustained performance.

## Required future protocol

With user consent, record only pass/fail observations for: grant permission, deny permission, retry after denial, disable/re-enable, disconnect/reconnect, face present, no face, two faces, and visible status. Do not save frames or recordings. A genuine CV implementation would also need controlled eye, pose, gaze, desk, and phone datasets or test scenes before those features can be marked physically tested.

