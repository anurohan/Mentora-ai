# MENTORA computer vision model inventory

Audit date: 2026-11-27

## Models and inference components found

| Component | Model name/version | Inference method | Input | Status | Evidence |
|---|---|---|---|---|---|
| Browser face detector | Browser-provided `FaceDetector`; browser/version unspecified | `new window.FaceDetector({ maxDetectedFaces: 1, fastMode: true }).detect(video)` | Live HTML video element | Conditional and unpinned | [public/enhancements.js](public/enhancements.js:49), [public/enhancements.js](public/enhancements.js:65) |

This is an API capability, not a repository-owned trained model. The implementation does not record the browser engine, detector model version, confidence thresholds, bounding boxes, latency, or accuracy.

## Missing model/inference pipelines

No model or pipeline was found for:

- eye landmarks, eyelid openness, or blink estimation;
- facial landmarks, head pose, or gaze/looking-away estimation;
- person/body presence or away-from-desk estimation;
- mobile phone/object detection;
- CPU/GPU inference profiling or model telemetry.

The dependency and source search found no MediaPipe, TensorFlow.js, ONNX Runtime, OpenCV, YOLO, COCO-SSD, BlazeFace, RetinaFace, pose, gaze, or phone detector package/model asset. The `FaceDetector` API is not a phone detector and must not be described as one.

## Inference behavior currently present

- The camera stream is created on demand with `getUserMedia` and assigned to `video.srcObject`.
- The diagnostic checks the stream every second and may call face detection on the current video element.
- The active-session face loop runs approximately every 2.5 seconds.
- Detection is capped at one face.
- Derived labels such as `face_presence` and `face_not_detected` can be posted to the local activity endpoint.
- Raw frames are not serialized or uploaded by the inspected camera path.

## Model inventory conclusion

There is no complete, versioned, reproducible MENTORA CV model inventory yet. Before claiming phone, eye, pose, gaze, or away-from-desk functionality, the project needs an explicitly selected model, version/hash, license, preprocessing, inference runtime, thresholds, confidence policy, performance budget, and tests using real camera frames.

