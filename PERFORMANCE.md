# Rendering comparison

A repeatable CPU-side test uses the actual renderer in the existing DOM/WebGL harness: Ironveil City, 100 operators placed in an 80m grid around the camera, 13 warm-up frames, then 30 measured frames from a fixed camera. Both versions use the same simulation state, view distance and camera.

| Metric | 1.18.1 | 1.18.2 |
| --- | ---: | ---: |
| Average submitted vertices / frame | 2,003,730 | 663,723 |
| Average renderer CPU time in VM harness | 438.19 ms | 124.15 ms |

This scene submits 66.9% fewer vertices. VM harness timings are comparative CPU measurements, **not real-device FPS or GPU timings**. Device/browser performance still varies. The test does not claim a deployed Render playtest.

Automated checks cover conservative frustum inclusion with camera pitch/yaw, off-screen actor skipping, one interior compilation per frame, adaptive resolution bounds, continued simulation and damage in Settings, blocked menu inputs, control restoration, existing ADS visibility and train behavior.
