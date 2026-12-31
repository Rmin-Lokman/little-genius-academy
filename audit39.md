# Release 39 — Space learning audit
## Content
120 manually authored bilingual question records (20 per game); each record has an explicit minimum age, stable semantic key, correct answer and two distractors. 25 original 3D-style art scenes in one compressed 1240px atlas. Scenes are contextual, not claimed to be 120 unique pictures, scale drawings or photographic observations. The six basic banks remain below 500 at every eligible age; enrichment keeps the existing exoplanet question catalogue. Three-dimensional appearance is illustration, not an interactive 3D engine.
Sources for astronomy: NASA Solar System overview and planet, Moon, Sun and spacesuit descriptions; NASA planetary fact sheet. Age gates are educational editorial recommendations, not formal KPM certification.
## Verification
Node check qa/space39.cjs: 932 age/language/card checks including correct spoken label, age cutoff, stable fact ID across languages, unique IDs and index bounds for 350 local English recordings. BM uses existing offline Yati speech model, not a new prerecorded native teacher for every question. WebKit/Chromium CI exercises the offline cache, 240 new question renderings and existing games/audio. Physical iPhone/iPad storage and acoustic quality still need device QA.
## Basic bank counts age 10
|Game|Before|After|
|---|---:|---:|
|Planet recognition|16|36|
|Planet sizes|36|56|
|Planet sequence|16|36|
|Space quiz|14|34|
|Orbit|16|36|
|Space landing|16|36|
