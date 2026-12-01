# MENTORA live camera verification

Verification date: 2026-11-27 (Asia/Calcutta)

## Test boundary

The user explicitly consented to webcam testing. The Windows physical `USB2.0 HD UVC WebCam (322e:202c)` was enumerated, but Windows repeatedly returned `NotReadableError: Device in use` when the test harness requested that exact device. The visible MENTORA Chrome window was closed and the project Electron processes were stopped, but the UVC lock remained. I did not force-close the user's normal Chrome process.

This report separates source inspection, runtime model testing on a live Windows Virtual Camera stream, physical UVC webcam testing, and physical phone testing. No camera footage, screenshots, or video files were saved or uploaded.

## 1. Actual pipeline inspection

| Pipeline part | Evidence |
|---|---|
| Webcam initialization | [public/app.js](public/app.js:191) calls `navigator.mediaDevices.getUserMedia({video:true})`, assigns the stream to `#cameraPreview`, and updates the visible camera indicator. |
| Camera frame source | The live HTML video element is passed to model methods; runtime video was 1280×720 at 30 FPS on the virtual device. |
| Face model | [public/cv-models.js](public/cv-models.js:49) loads TensorFlow.js 4.20.0 and `@tensorflow-models/blazeface@0.0.7` from pinned jsDelivr URLs, then calls `estimateFaces(videoElement, false)`. |
| Phone/object model | [public/cv-models.js](public/cv-models.js:153) loads `@tensorflow-models/coco-ssd@2.2.3` and calls `model.detect(videoElement)`. It filters `cell phone` and `remote` classes. |
| Thresholds | BlazeFace uses `scoreThreshold: 0.6`, `iouThreshold: 0.3`, and `maxFaces: 10`. Phone confidence must exceed 0.4; temporal smoothing requires at least 2 positive results in a 3-sample window. |
| Bounding boxes | [public/cv-models.js](public/cv-models.js:217) renders face and phone CSS boxes on `#cvOverlay`; runtime face output included a numeric bounding box. |
| Focus Monitor integration | [public/enhancements.js](public/enhancements.js:632) calls face detection and then phone detection every 2.5 seconds during an active, unpaused session, logs derived activity events, and triggers warnings. |
| Loader/configuration repair | BlazeFace 0.1.0 pointed to a nonexistent CDN path and returned 404. It was corrected to 0.0.7. Concurrent TensorFlow.js loading was replaced with a shared promise, BlazeFace accuracy settings were added, and COCO-SSD was changed to its accuracy-oriented `mobilenet_v2` base. |

This is ordinary face detection, not identity recognition. No identity database or face matching exists.

## 2. Runtime model test on live camera frames

The test used a visible Chrome process with camera permission granted by the user's consent. The application pipeline opened the enumerated `V2437 (Windows Virtual Camera)` because the physical UVC device was locked.

### Camera result

- Stream state: `live`
- Device label: `V2437 (Windows Virtual Camera)`
- Frame size: 1280×720
- Reported frame rate: 30 FPS
- Visible status: `Camera on`
- Shutdown result: `Camera off`; the track was stopped by the application

### Model loading and inference result

- TensorFlow.js: 4.20.0
- Face model: BlazeFace 0.0.7, loaded successfully after the URL/race fix
- Phone model: COCO-SSD 2.2.3, loaded successfully after the loader race fix
- Face model load time: approximately 11,468 ms
- Phone model load time: approximately 10,871 ms
- Face inference: 5,290 ms for the observed first measured inference
- Phone inference: 199 ms for the observed measured inference
- Face result: detected, confidence `0.992503`, one face
- Face bounding box: `x=452.8354, y=195.3963, width=299.9565, height=168.7270` in the 1280×720 frame
- Phone result: not detected, confidence `0`, bounding box `null`
- CPU/GPU utilization: not measured; the app exposes inference duration but no CPU/GPU utilization telemetry

These were actual model calls against a live video element. They are valid runtime evidence for the virtual-camera path, not physical UVC evidence.

## 3. Focus Monitor integration result

During an 18-second active-session run on the live virtual stream:

- Visible signal ended as `Face presence detected locally. No image is uploaded.`
- Persisted derived events included `camera_presence` with confidence `0.82`.
- Persisted derived events included `face_presence` with observed confidence `0.957497`.
- Earlier model-loading/fallback cycles produced `face_not_detected` events with confidence `0`; model startup errors are therefore recorded as absence-like events.
- No `phone_detected` event was produced.
- Camera stop changed the visible state to `Camera off`.

The source implements a face absence grace policy and warning cooldown. With the default 3-second grace and 2.5-second detection interval, warning stages are driven by consecutive no-face intervals; `warningCooldown` defaults to 15 seconds. These policies were inspected and the active-session event path was observed, but a controlled physical face-removal test was not completed.

## 4. Physical Windows webcam tests

| Test | Result |
|---|---|
| Enumerate physical webcam | **PASS** — `USB2.0 HD UVC WebCam (322e:202c)` was enumerated. |
| Open exact physical UVC device | **BLOCKED** — `NotReadableError: Device in use`. |
| Physical preview and active indicator | **NOT TESTED** — exact UVC stream could not be opened. |
| Physical frame inference | **NOT TESTED** — no physical UVC frames reached the model. |
| Physical shutdown/recovery | **NOT TESTED** — only the virtual-camera stream reached shutdown. |

## 5. Physical phone test matrix

All cases are **NOT TESTED**. A real phone was available, but the physical UVC camera could not be opened, so no claim about phone detection, confidence, coordinates, false positives, or misses is valid.

| Case | Detection | Confidence | Bounding box | Model/latency | Result |
|---|---|---:|---|---|---|
| A. No phone visible | — | — | — | COCO-SSD path exists; no physical frame | NOT TESTED |
| B. Phone clearly visible | — | — | — | COCO-SSD path exists; no physical frame | NOT TESTED |
| C. Phone partially visible | — | — | — | COCO-SSD path exists; no physical frame | NOT TESTED |
| D. Phone held in hand | — | — | — | COCO-SSD path exists; no physical frame | NOT TESTED |
| E. Different distances | — | — | — | COCO-SSD path exists; no physical frame | NOT TESTED |
| F. Different lighting | — | — | — | COCO-SSD path exists; no physical frame | NOT TESTED |

## 6. Face and attention test matrix

| Test | Result |
|---|---|
| One face | **RUNTIME VERIFIED on virtual camera** — one face, confidence 0.992503, bounding box returned. |
| No face | **NOT PHYSICALLY TESTED** — source and event path exist; no controlled physical removal. |
| Face moving out of frame | **NOT TESTED**. |
| Multiple faces | **NOT TESTED** — BlazeFace returns multiple predictions and the renderer supports multiple boxes, but no controlled multi-face scene was run. |
| Different lighting | **NOT TESTED**. |
| Eye landmarks/visibility | **Partially implemented in source** — BlazeFace returns six coarse landmarks and `estimateAttention` derives `eyesVisible`; no physical validation. |
| Blink estimation | **NOT IMPLEMENTED** — no temporal eyelid closure/blink logic. |
| Head pose | **Partially implemented in source** — a coarse nose-to-eye-center heuristic returns labels such as `frontal` or `turned-left/right`; no physical validation. |
| Looking away | **Partially implemented in source** — derived from the same coarse landmark ratio; no physical validation. |

## 7. Final verification verdict

The repaired MENTORA runtime performs real BlazeFace and COCO-SSD inference on live video frames from the available virtual camera, renders model bounding boxes, records face/camera activity, and shuts the stream down visibly. The project has an actual phone model pipeline, but **no physical phone detection result was obtained**. The requested physical UVC webcam and phone-case verification remains blocked by the OS-level device lock.

