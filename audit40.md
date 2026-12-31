# Release 40 — Weather and everyday safety
## Changes
- 50 newly authored bilingual question records for `weather10`, with 50 individually mapped visual scenes in two compressed original 3D-style atlases (context aids, not true 3D models). Content covers direct observation, age-appropriate weather decisions, safety, measuring instruments, water cycle and Malaysia-specific weather.
- New separate large audio-choice controls read each displayed option without scoring or selecting it. Correct option and fact key are independent of answer order and language.
- 193 local English short utterances; Malay uses the existing offline Yati model. Age gating is editorial, not an official current KPM certification.
- Specific generated art corrections: puddle evaporation image does not depict visible steam; land breeze image does not depict a misleading flag.
- Sources: MET Malaysia, [Fenomena Cuaca](https://www.met.gov.my/pendidikan/fenomena-cuaca/), [Iklim Malaysia](https://www.met.gov.my/pendidikan/iklim-malaysia/), [Weather Phenomena](https://www.met.gov.my/en/pendidikan/fenomena-cuaca/); Jabatan Penerangan Malaysia, [Panduan Keselamatan Banjir](https://dbook.penerangan.gov.my/dbook/dmdocuments/risalah_panduan_keselamatan_banjir.pdf); DSKP KSSR Sains Tahun 5 (Semakan 2017), changes of state as reference, not proof of official KPM alignment.
## Counts
Age 3: 24 basic (10 added); 4: 34 (20 added); 5: 40 (26 added); 6: 573 (31 added); 7: 850 (35 added); 8: 855 (40 added); 9: 862 (47 added); 10: 865 (50 added). Existing numeric reading comparisons remain exercises, not certified distinct topics.
## Tests
Node qa/weather40.cjs performed 518 age-language-card checks; stable identity, right choice, audio label, unique per-question art IDs and English pack byte offsets. CI is configured to render each of 50 new records at age 10 in both languages plus 10 age-3 records in each language with the server disconnected, test non-scoring audio controls, decode bundled recordings and run all legacy tests. CI results must be checked separately. Physical iPhone/iPad performance and listening quality not independently verified.
