# 21.0 static layout loading

The renderer now partitions static object descriptions into visibility chunks first, compiles and uploads each whole chunk during map loading, and discards its temporary CPU vertices. Furniture has no pending build queue in render(). Entering a room does not generate its mesh or replace its static GPU buffer. The same map/preset/season reuses those buffers; another preset loads at the start of a new match.

The cube primitive reuses fixed unit-cube topology and outward normals, avoiding per-wall temporary triangle arrays and normal calculations. Interior furniture uses an 84-vertex beveled outline instead of the full 372-vertex rounded prop. Finished edges remain, while hero props, weapons and actors retain their detailed models. Culling, adaptive resolution, terrain samples and GPU actor pose interpolation remain.

Layout descriptions use two idle cache entries plus weak references from live state objects. Spatial indices are weakly keyed to their layout. This avoids keeping every city variant's collision indices forever while preserving concurrent active matches. The server's two-match limit remains unchanged.

Tradeoff: all furniture is ready before play, so initial loading includes more work than the previous staggered path. The city remains a detailed, memory-heavy scene. Automated VM/WebGL stubs verify buffer reuse and finite geometry; they do not measure a real GPU, internet latency or Render hardware. No real-device FPS improvement is promised. The default test command runs files serially to avoid starving timed WebSocket tests while detailed WebGL fixtures compile.

---

# 1.20.0 actor rendering comparison

The actual renderer was run in the existing DOM/WebGL VM harness against the same dense Ironveil City scene: 100 operators on an 80m grid, identical Venn/Slate models and camera, 13 warm-up frames, then 30 measured frames.

| Metric | 1.19.1 baseline | 1.20.0 GPU actor path |
| --- | ---: | ---: |
| Submitted vertices/frame | 666,708 | 666,708 |
| Average renderer CPU time/frame | 125.20 ms | 26.57 ms |

This is approximately 79% less renderer CPU time at the same geometry. These are comparative VM timings, not real-device FPS, GPU timings, or a deployed Render playtest. Device, network and server performance still affect online play.

Character transforms and interpolated poses now use model matrices and paired persistent pose buffers in the vertex shader. Stationary actors reuse their uploaded poses; moving actors upload only when their cached pose interval changes. Mismatched mesh topology falls back to its current pose. Cached GPU buffers are released when actors or maps are discarded. The hidden damage overlay also avoids empty full-screen clears.

Earlier frustum culling, interior build budgeting, adaptive resolution, and terrain/train caches remain included. The new operator contacts use lightweight position records rather than sending distant character models.

---

# Rendering comparison

A repeatable CPU-side test uses the actual renderer in the existing DOM/WebGL harness: Ironveil City, 100 operators placed in an 80m grid around the camera, 13 warm-up frames, then 30 measured frames from a fixed camera. Both versions use the same simulation state, view distance and camera.

| Metric | 1.18.1 | 1.18.2 |
| --- | ---: | ---: |
| Average submitted vertices / frame | 2,003,730 | 663,723 |
| Average renderer CPU time in VM harness | 438.19 ms | 124.15 ms |

This scene submits 66.9% fewer vertices. VM harness timings are comparative CPU measurements, **not real-device FPS or GPU timings**. Device/browser performance still varies. The test does not claim a deployed Render playtest.

Automated checks cover conservative frustum inclusion with camera pitch/yaw, off-screen actor skipping, one interior compilation per frame, adaptive resolution bounds, continued simulation and damage in Settings, blocked menu inputs, control restoration, existing ADS visibility and train behavior.
