# Wildlife 88: four Malaysian vocabulary corrections and full local binary validation

The flock bank contains 500 bird species with stable Wikidata identifiers and licensed original bird call recordings and photographs (credits in source22.html). This is not 500 age-appropriate species for ages 2–7: the existing young-child selection rule is retained. These photographs are realistic wildlife references, not new 3D art. A physical iOS device and an expert species-identification or Malaysian language review remain unverified.

Corrections to Malay display labels only, retaining the existing identifiers/audio/photo offsets and answer identity:

- Q26537 Common Iora: Kunyit Kacat — Malaysian Biodiversity Information System (MyBIS).
- Q795545 Indian White-eye: Mata Putih Timur — Malaysian Forestry species list.
- Q25402 Mute Swan: Angsa Putih — Zoo Taiping.
- Q27075597 Indian Pied Myna: Gracupica contra — MyBIS scientific name used rather than unverified Indonesian common name.

qa/wild88.cjs checks all 500 archived recordings and photographs: audio and photo headers, each archive extent, actual FFmpeg decode, minimum audible signal and duration, unique decoded PCM and image file bytes. The technical test does not establish the accuracy of the names of the other 496 species, the actual bird species audible in each source, or independent expert validation of the photos. BM and EN source labels remain individually unique after correction.
