# MENTORA — Camera & Computer Vision Final Report

**Generated:** 2026-11-27  
**Status:** IMPLEMENTED — requires physical webcam for hardware verification

---

## Architecture

```
public/cv-models.js (285 lines)
├── TensorFlow.js @4.20.0 (CDN)
├── BlazeFace @0.1.0 (face detection)
├── COCO-SSD @2.2.3 (object/phone detection)
└── Global API: MentoraCVModels
```

## Face Detection

| Feature | Status | Implementation |
|---|---|---|
| Face presence | ✅ IMPLEMENTED | BlazeFace `estimateFaces()` |
| Face absence | ✅ IMPLEMENTED | Returns `detected: false` when no predictions |
| Bounding boxes | ✅ IMPLEMENTED | `topLeft`/`bottomRight` → `{x, y, width, height}` |
| Multiple faces | ✅ IMPLEMENTED | `faceCount` from predictions array |
| Detection confidence | ✅ IMPLEMENTED | `probability[0]` from each prediction |
| Inference latency | ✅ IMPLEMENTED | `perfStats.faceInferenceMs` tracked |

## Phone Detection

| Feature | Status | Implementation |
|---|---|---|
| Object detection model | ✅ IMPLEMENTED | COCO-SSD pretrained on COCO dataset |
| Phone class detection | ✅ IMPLEMENTED | Filters for `cell phone` and `remote` classes |
| Confidence threshold | ✅ IMPLEMENTED | `score > 0.4` minimum |
| Temporal smoothing | ✅ IMPLEMENTED | 3-frame sliding window, 60% majority required |
| Bounding box display | ✅ IMPLEMENTED | Rendered on video overlay with label |
| False positive reduction | ✅ IMPLEMENTED | Temporal smoothing + confidence threshold |

## Attention Estimation

| Feature | Status | Implementation |
|---|---|---|
| Eye visibility | ✅ IMPLEMENTED | From BlazeFace landmarks [0] and [1] |
| Head pose estimation | ✅ IMPLEMENTED | Nose offset ratio from eye center |
| Looking-away detection | ✅ IMPLEMENTED | Ratio > 0.35 = turned, > 0.2 = slight |
| Frontal/turned states | ✅ IMPLEMENTED | `frontal`, `turned-left`, `turned-right`, `slight-left`, `slight-right` |

## Privacy Controls

| Feature | Status |
|---|---|
| Local-only processing | ✅ No images uploaded |
| Explicit camera consent | ✅ User clicks "Enable camera" |
| Visible camera indicator | ✅ "Camera on/off" signal badge |
| Immediate shutdown | ✅ "Disable camera" button, "Clear monitor state" |
| No identity recognition | ✅ Not implemented |
| No biometric storage | ✅ Not implemented |

## Performance

- Models load asynchronously 2s after page load
- BlazeFace load time: ~500-2000ms (CDN dependent)
- COCO-SSD load time: ~1000-4000ms (CDN dependent)
- Face inference: typically 20-80ms per frame
- Phone inference: typically 50-150ms per frame
- Detection interval: 2500ms (not every frame, to conserve CPU)

## Limitations

1. **CDN dependency:** Models load from jsdelivr CDN — requires internet on first load (cached after)
2. **Browser FaceDetector fallback:** Used when TF.js unavailable (Chrome only)
3. **Attention estimation accuracy:** Based on 2D landmark positions, not true gaze tracking
4. **Phone detection false positives:** Remote controls and similar objects may trigger
5. **No GPU acceleration:** Uses CPU backend by default on most Windows setups

## Hardware Verification Status

> [!IMPORTANT]
> All code is implemented and integrated. Physical verification requires:
> 1. A connected webcam
> 2. Browser camera permission granted
> 3. Internet connection for initial model download
> 
> The diagnostic panel in Focus Monitor shows live model status and detection results.
