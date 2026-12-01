# MENTORA camera and computer vision reality report

Audit date: 2026-11-27 (Asia/Calcutta)

## Audit boundary and evidence standard

This is a repository and source audit. No Windows webcam test was run because explicit user consent for physical camera access was not provided. Therefore no capability is classified as **Fully implemented and physically tested**. Claims below are based on code paths, dependency/model inventory, and existing repository reports. Existing UI labels are not treated as evidence of inference.

Relevant evidence:

- [public/app.js](public/app.js:15) requests `navigator.mediaDevices.getUserMedia({video:true})`, attaches the returned stream to `#cameraPreview`, and stops tracks when disabled or cleared.
- [public/enhancements.js](public/enhancements.js:49) reports stream state, browser camera permission state, optional `FaceDetector` availability, playback FPS, and face status.
- [public/enhancements.js](public/enhancements.js:65) calls `FaceDetector.detect(video)` only when the browser exposes that API, with `maxDetectedFaces: 1`.
- [desktop/main.cjs](desktop/main.cjs:19) allows Electron `media` permission requests.
- [public/cv-models.js](public/cv-models.js:1) loads TensorFlow.js 4.20.0, BlazeFace 0.0.7, and COCO-SSD 2.2.3 from pinned CDN package URLs at runtime; these model files are not bundled in the repository.
- [docs/HARDWARE_VERIFICATION_REPORT.md](docs/HARDWARE_VERIFICATION_REPORT.md:5) records that interactive permission, capture, disconnection, and recovery were not run.

## Capability classification

| # | Capability | Classification | Evidence and limitation |
|---:|---|---|---|
| 1 | Webcam permission and real camera initialization | **Implemented but not physically tested** | User initiated `getUserMedia({video:true})` exists, the stream is attached to a live video element, and tracks can be stopped. Permission denial is caught. No physical permission grant or device initialization was run in this audit. |
| 2 | Live face detection using actual video frames | **Implemented but not physically tested** | BlazeFace 0.0.7 performed live inference on a 1280×720 virtual-camera stream and returned a face with confidence 0.992503 and a bounding box. The physical UVC stream was blocked. |
| 3 | Multiple-face detection | **Implemented but not physically tested** | BlazeFace returns all predictions and the overlay renders all returned face boxes. No controlled multi-face scene was run. |
| 4 | Face presence and absence detection | **Implemented but not physically tested** | Active-session code logs `face_presence`/`face_not_detected`; virtual-camera integration produced both event types during model startup and face inference. No physical absence transition was tested. |
| 5 | Eye visibility and blink estimation | **Partially implemented** | BlazeFace landmarks support a coarse `eyesVisible` result, but no temporal blink estimator exists. |
| 6 | Head-pose estimation | **Partially implemented** | A coarse landmark ratio returns frontal/turned labels; no physical validation or calibrated pose estimator exists. |
| 7 | Looking-away estimation | **Partially implemented** | A coarse landmark heuristic sets `lookingAway`; no physical validation and no gaze model exist. |
| 8 | Away-from-desk estimation | **Partially implemented** | `visibilitychange` logs `away_from_window` after seven seconds in a hidden tab. That is a window-visibility event, not camera-based desk or body presence estimation. |
| 9 | Mobile phone detection with an actual object detector | **Implemented but not physically tested** | COCO-SSD 2.2.3 performs live `detect(videoElement)` inference, filters phone classes, applies confidence/smoothing, and renders boxes. No physical phone case produced a result. |
| 10 | Real-time performance and CPU/GPU utilization | **Partially implemented** | Runtime records model load and inference duration; observed phone inference was ~199 ms and first face inference ~5,290 ms. It still does not measure CPU/GPU utilization or sustained physical-camera performance. |
| 11 | Camera failure, permission denial, and recovery | **Partially implemented** | Promise rejection produces a toast; disable/clear stops tracks and the user can retry. There is no explicit `MediaStreamTrack.onended` recovery path, structured error state, device-change handling, or physical failure/denial/recovery test. |
| 12 | Explicit consent and visible camera status | **Implemented but not physically tested** | Camera starts only after an explicit Enable camera click. The UI shows camera on/off, and the diagnostic shows stream state and browser permission state when available. The consent copy and status behavior were not exercised with a real permission prompt. |
| 13 | Local processing and no unauthorized image/video storage or upload | **Implemented but not physically tested** | Camera frames are used in the browser and no camera stream, frame blob, canvas capture, or media upload endpoint was found. Only derived activity events are sent to `/api/activity` and persisted. This conclusion is source-based; network/storage behavior was not observed during a physical run. |

## Face detection versus face recognition

The code, where supported, detects a face region/presence estimate. It does not identify a person or compare a face against an identity database. No biometric identity recognition should be claimed from this implementation.

## Overall verdict

MENTORA has a real, opt-in camera stream foundation and a conditional browser face-presence probe. It does not currently contain a complete computer-vision monitoring system. Eye, blink, pose, gaze, true away-from-desk, and phone detection are absent. Physical webcam behavior and all hardware-dependent outcomes remain unverified.

