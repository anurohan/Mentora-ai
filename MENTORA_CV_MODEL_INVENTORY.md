# MENTORA computer vision model inventory

Audit date: 2026-11-27

## Models and inference components found

| Component | Model name/version | Inference method | Input | Status | Evidence |
|---|---|---|---|---|---|
| Face detector | TensorFlow.js 4.20.0 + BlazeFace 0.0.7 | `blazeface.load({ maxFaces: 10, iouThreshold: 0.3, scoreThreshold: 0.6 })` then `model.estimateFaces(videoElement, false)` | Live HTML video element | Runtime loaded; current virtual-camera sample had no face; physical UVC unverified | [public/cv-models.js](public/cv-models.js:54) |
| Phone detector | TensorFlow.js 4.20.0 + COCO-SSD 2.2.3, `mobilenet_v2` base | `cocoSsd.load({ base: 'mobilenet_v2' })` then `model.detect(videoElement)` | Live HTML video element | Runtime loaded; current virtual-camera sample had no phone; physical phone cases not tested | [public/cv-models.js](public/cv-models.js:158) |
| Eye-closure landmarks | TensorFlow.js 4.20.0 + `@tensorflow-models/face-landmarks-detection` 1.0.6, MediaPipeFaceMesh model with `runtime: 'tfjs'` and `modelType: 'full'` | `createDetector(...)` then `estimateFaces(videoElement, { flipHorizontal: false })`; eye aspect ratio from landmark indices | Live HTML video element | Model loaded successfully; physical closed-eye test not completed | [public/cv-models.js](public/cv-models.js:180) |
| Browser fallback face detector | Browser-provided `FaceDetector`; browser/version unspecified | `new window.FaceDetector({ maxDetectedFaces: 1, fastMode: true }).detect(video)` | Live HTML video element | Fallback only | [public/enhancements.js](public/enhancements.js:654) |

The two TensorFlow.js models are fetched from pinned CDN package URLs at runtime, not bundled locally. The successful runtime test loaded both models. Model artifacts are not vendored or hash-pinned, so offline reproducibility remains open.

## Missing model/inference pipelines

No model or complete pipeline was found for:

- blink estimation or validated eyelid state;
- validated facial pose or gaze estimation;
- person/body presence or away-from-desk estimation;
- mobile phone/object detection;
- CPU/GPU inference profiling or model telemetry.

The dependency and source search found no MediaPipe, TensorFlow.js, ONNX Runtime, OpenCV, YOLO, COCO-SSD, BlazeFace, RetinaFace, pose, gaze, or phone detector package/model asset. The `FaceDetector` API is not a phone detector and must not be described as one.

## Inference behavior currently present

- The camera stream is created on demand with `getUserMedia` and assigned to `video.srcObject`.
- BlazeFace returned one face with confidence 0.992503 and a numeric bounding box on a live 1280×720 virtual-camera frame.
- COCO-SSD returned no phone on the observed live frame; measured phone inference was approximately 199 ms.
- COCO-SSD filters `cell phone` and `remote`, applies a 0.4 confidence threshold, and smooths over three samples.
- The active-session face loop runs approximately every 2.5 seconds and can post `face_presence`, `face_not_detected`, and `phone_detected` events.
- Raw frames are not serialized or uploaded by the inspected camera path.

## Model inventory conclusion

The model names and package versions now exist and were runtime-loaded, but the model files are remote CDN assets without local hashes. Phone detection is implemented as a model pipeline, while physical phone accuracy is still unverified. Blink estimation remains absent; pose/looking-away are coarse landmark heuristics rather than validated estimators.

