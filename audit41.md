# Release 41 — Real-life shapes
## Content
75 newly authored bilingual records across Kenal Bentuk (25), Cari Bentuk (25) and Kotak Bentuk (25). All 75 have separate, individually mapped original 3D-style contextual illustrations in three compressed 1240px sprite sheets; answer choices use mathematically defined 2D outlines or relevant solid-shape art, and recurring shape labels are intentional. This is not a new set of unique solid types or 75 unrelated geometric concepts: it is 75 distinct illustrated objects, observations, fitting tasks and geometric properties. Examples include a clock face, matching lids and openings, kite frames, Malaysian house roof, fitting packing materials, flat faces, vertices and cube nets. Each is age-gated.
- Topic reference: KSPK (Semakan 2017) MA 6.2 and KP2026 KF 1.1.5 (curriculum document copies, not independently authenticated as the definitive active KPM edition); KSSR Mathematics geometry (2D and 3D forms, properties and nets). Formal expert validation still pending.
- Separate speaker buttons read shuffled answer choices without selecting them. Large 2D choice glyphs have mathematically controlled outlines; 3D solid choices use the new illustration atlas. Existing tap/drag game engine and stable IDs retained.
## Confirmed local QA
qa/shape41.cjs passed 1,024 age/language/card checks including audio labels, fact identifiers, correct choices, independent age gates, unique art IDs and offsets for 123 bundled English utterances. BM uses the existing local Yati model. GitHub WebKit/Chromium tests are configured to render 190 new age-2 and age-10 questions in both languages while the server is disconnected, verify target size, visual choices and non-scoring audio controls. Await CI results separately.
## Basic bank counts (BM)
|Game|Age 2 before|Age 2 after|Age 5 after|Age 10 after|
|---|---:|---:|---:|---:|
|Kenal Bentuk|6|14|33|552|
|Cari Bentuk|5|14|34|552|
|Kotak Bentuk|5|8|35|551|
Older generated geometry exercises are distinct arrangements, not a manual certification of 500 unrelated meanings. Age 2–8 remain below target. Physical-device verification, all-game image uniqueness, and official curriculum verification remain pending.
## Previous release
Version 40: GitHub Pages deployed successfully; both offline WebKit and Chromium workflow jobs completed successfully.
