# MENTORA camera and computer vision reality report

Audit date: 2026-11-27 (Asia/Calcutta)

## Audit boundary and evidence standard

This is a repository and source audit. No Windows webcam test was run because explicit user consent for physical camera access was not provided. Therefore no capability is classified as **Fully implemented and physically tested**. Claims below are based on code paths, dependency/model inventory, and existing repository reports. Existing UI labels are not treated as evidence of inference.

Relevant evidence:

- [public/app.js](public/app.js:15) requests `navigator.mediaDevices.getUserMedia({video:true})`, attaches the returned stream to `#cameraPreview`, and stops tracks when disabled or cleared.
- [public/enhancements.js](public/enhancements.js:49) reports stream state, browser camera permission state, optional `FaceDetector` availability, playback FPS, and face status.
- [public/enhancements.js](public/enhancements.js:65) calls `FaceDetector.detect(video)` only when the browser exposes that API, with `maxDetectedFaces: 1`.
- [desktop/main.cjs](desktop/main.cjs:19) allows Electron `media` permission requests.
- [package.json](package.json:1) and the lockfiles contain no MediaPipe, TensorFlow.js, ONNX Runtime, OpenCV, YOLO, COCO-SSD, face landmark, pose, gaze, or phone detector dependency.
- [docs/HARDWARE_VERIFICATION_REPORT.md](docs/HARDWARE_VERIFICATION_REPORT.md:5) records that interactive permission, capture, disconnection, and recovery were not run.

## Capability classification

| # | Capability | Classification | Evidence and limitation |
|---:|---|---|---|
| 1 | Webcam permission and real camera initialization | **Implemented but not physically tested** | User initiated `getUserMedia({video:true})` exists, the stream is attached to a live video element, and tracks can be stopped. Permission denial is caught. No physical permission grant or device initialization was run in this audit. |
| 2 | Live face detection using actual video frames | **Partially implemented** | The optional browser `FaceDetector` is invoked against the live video element. It is browser-provided, not a pinned or bundled model, may be unavailable, and was not exercised on a real camera here. |
| 3 | Multiple-face detection | **Partially implemented** | The diagnostic and session detector explicitly use `maxDetectedFaces: 1`; the code cannot report multiple faces. |
| 4 | Face presence and absence detection | **Partially implemented** | If `FaceDetector` is available, zero versus nonzero detections produce `face_not_detected` or `face_presence` events. This is conditional, throttled, uncalibrated, and unverified on hardware. |
| 5 | Eye visibility and blink estimation | **Not implemented** | No eye landmarks, eyelid geometry, temporal blink logic, or eye model exists. |
| 6 | Head-pose estimation | **Not implemented** | No facial landmarks, camera calibration, pose solve, or head-pose model exists. |
| 7 | Looking-away estimation | **Not implemented** | No gaze or head-pose signal exists. Browser `visibilitychange` only observes whether the page is backgrounded. |
| 8 | Away-from-desk estimation | **Partially implemented** | `visibilitychange` logs `away_from_window` after seven seconds in a hidden tab. That is a window-visibility event, not camera-based desk or body presence estimation. |
| 9 | Mobile phone detection with an actual object detector | **Not implemented** | No phone-trained model, object detector, video-frame preprocessing, or phone inference/classification pipeline exists. `FaceDetector` cannot establish phone detection. |
| 10 | Real-time performance and CPU/GPU utilization | **Partially implemented** | The UI calculates video playback FPS through `getVideoPlaybackQuality()`. It does not measure detector latency, dropped inference frames, CPU utilization, GPU utilization, memory, or sustained performance. No benchmark was run. |
| 11 | Camera failure, permission denial, and recovery | **Partially implemented** | Promise rejection produces a toast; disable/clear stops tracks and the user can retry. There is no explicit `MediaStreamTrack.onended` recovery path, structured error state, device-change handling, or physical failure/denial/recovery test. |
| 12 | Explicit consent and visible camera status | **Implemented but not physically tested** | Camera starts only after an explicit Enable camera click. The UI shows camera on/off, and the diagnostic shows stream state and browser permission state when available. The consent copy and status behavior were not exercised with a real permission prompt. |
| 13 | Local processing and no unauthorized image/video storage or upload | **Implemented but not physically tested** | Camera frames are used in the browser and no camera stream, frame blob, canvas capture, or media upload endpoint was found. Only derived activity events are sent to `/api/activity` and persisted. This conclusion is source-based; network/storage behavior was not observed during a physical run. |

## Face detection versus face recognition

The code, where supported, detects a face region/presence estimate. It does not identify a person or compare a face against an identity database. No biometric identity recognition should be claimed from this implementation.

## Overall verdict

MENTORA has a real, opt-in camera stream foundation and a conditional browser face-presence probe. It does not currently contain a complete computer-vision monitoring system. Eye, blink, pose, gaze, true away-from-desk, and phone detection are absent. Physical webcam behavior and all hardware-dependent outcomes remain unverified.

