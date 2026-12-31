# Release 43 — Kebun Saya: botanical observation and practical gardening

## Content
50 individually authored, age-gated bilingual questions (age 4–10) that teach different observations, functions or practical decisions. Includes identifying root and stem functions, flower-to-fruit development, root emergence, watering the root zone, drainage, plant spacing, growth sequence, compost, covered rainwater storage, dry soil, removal of dead leaves, hand protection, plant labels, identifying ripe red tomatoes, climbing plants, breathing roots of mangroves, two root types, two leaf-vein types, two stem types, bougainvillea bracts, aloe water storage, photosynthesis, chlorophyll, stomata, water uptake and stem transport, cactus spines, fern and moss spores, ginger rhizome, potato stem tuber, sweet potato storage root, onion bulb, banana sucker, sugarcane cuttings, orchid epiphyte, wind/water/attachment/explosive/animal ingestion seed dispersal, butterfly pollination, erosion prevention, mistletoe and two different experimental observations. These are not 50 different numeric combinations of the same task. Each has an individually mapped, visually reviewed original 3D-style illustration in two 1230px compressed atlases. Illustrations are educational depictions and not scientific photographs or an official KPM edition.
- Existing plant measurement practice and all historical fact keys retained. New authored botanical questions appear first. Five sky/weather words (cloud, Moon, stars, rainbow, waves) were moved out of the basic Kebun Saya bank because they are not plant learning; remain available via enrichment.
- Large touch/drag answer targets, separate listening buttons for all shuffled choices; relevant image choices where the image accurately represents each answer. Correct responses retain existing spoken praise and add a small plant-art celebration animation, with reduced-motion support.
- 183 offline English utterances; BM uses existing local Yati. No new network dependency.
- Fixed an incorrect TEST state: the previous run had left enrichment switched on, so its browser assertion expected 42 age-limited bird-card layouts but actually found 64. All 64 had valid layouts; explicitly reset enrichment and solved history before testing eligible birds. Real application age-gating was independently verified with 3,546 age-language sound-card checks.
- v42b removed a CI-only quota simulation mistakenly present in production. Both v42b browsers successfully installed 632 assets, recovered all 3 forced-cache-quota files, disconnected the server, completed the 411-activity test (0 errors, no horizontal or vertical overflow flagged); further layout checks passed through 66 animal-care and 64 bird layouts, then the incorrect test count terminated the suite before full audio/launch test. Never report full v42b QA as passed. v43 reruns the complete suite. Manifest generation now refuses a worker containing the CI hook.

## Curriculum/topic references
- DSKP KSSR Sains Tahun 1, 6.1 (plant parts/functions, root, vein and stem distinctions) https://asiemodel.net/wp-content/uploads/2022/08/08-DSKP-KSSR-Tahun-1-Sains-06122016.pdf .
- Dokumen Penjajaran KSSR Sains Tahap 1 Edisi 3, Tahun 2 (germination observation and stages) https://asiemodel.net/wp-content/uploads/2025/02/DOKUMEN-PENJAJARAN_KSSR-SAINS-TAHAP-1_EDISI-3.pdf .
- DSKP KSSR Sains Tahun 3, 5.1 (plant propagation) https://asiemodel.net/wp-content/uploads/2022/08/DSKP-KSSR-SEMAKAN-2017-SAINS-TAHUN-3.pdf .
- KSSR Sains Tahun 3 textbook excerpt, underground stems and plant reproduction https://anyflip.com/uicv/lalg/basic (tuber, rhizome, bulb, sucker).
- KKM public dengue prevention guidance (cover water containers) https://infosihat.moh.gov.my/images/media_sihat/risalah/pdf/Risalah%20Denggi%20BM.pdf .
- Curriculum references are document copies, not independently authenticated against every currently active KPM edition. Topics and local vocabulary were reviewed, but formal teacher/curriculum validation remains pending. Some enrichment topics extend beyond the earliest KSSR outcomes, so age gates are deliberate.

## Basic bank counts
|Age|Prior basic|New basic|New authored plant questions|
|---:|---:|---:|---:|
|4|21|26|10|
|5|21|34|18|
|6|549|572|28|
|7|801|837|41|
|8|801|844|48|
|9|801|846|50|
|10|801|846|50|
The five off-topic entries were removed from basic age bands; stored IDs remain. Total fact records are not a guarantee that all older measurement variants are semantically unique. The new 50 are individually authored and have distinct scenes. 500 meaningful questions per age and unique art for the full bank are still not achieved.

## QA
Local qa/plant43.cjs: 490 age-language-card checks across ages 4–10, exact answer/voice/scene identifiers, no-repeat after simulated answer, old enrichment retention, English clip offset checks. Browser CI adds 120 new plant layouts after server disconnection, checks speaker actions never score, targets at least 44px, no bottom/horizontal overflow and decodes both image sheets. Physical iPhone/iPad validation still pending.

Full local automatic answers audit: 992,536 age-language-card instances across 1,534 banks; zero errors under the implemented assertions. Inventory: 707,322 age-language instances, 622 age-language banks below 500. All 11 added cached assets verified for size and SHA-256; production worker checked free of CI quota injection.
