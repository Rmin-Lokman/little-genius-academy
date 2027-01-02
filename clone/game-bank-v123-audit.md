# Current public v123 question-bank screening

Runtime: lga-v11-play123. Source tree tested: 31e0f726a5fb123327c3a265dc2edfd2b86d071d.

**These are automated lower-level measurements, not semantic or KPM certification.** A record identity, exact prompt, spoken phrase or cue markup can still represent a reskinned question. A high count must not be advertised as unique meanings. This audit does not demonstrate that every question is correct, every actual image distinct, or every audio phrase correctly pronounced.

| Age | Eligible BM/EN banks | Under 500 records | Under 500 exact prompts | Under 500 spoken prompt variants | History test failures | Banks with answer label issues |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 42 | 42 | 42 | 42 | 0 | 0 |
| 3 | 106 | 100 | 100 | 100 | 0 | 0 |
| 4 | 152 | 120 | 122 | 122 | 0 | 0 |
| 5 | 184 | 144 | 148 | 146 | 0 | 0 |
| 6 | 202 | 138 | 152 | 144 | 0 | 0 |
| 7 | 208 | 120 | 144 | 126 | 0 | 0 |
| 8 | 212 | 88 | 124 | 98 | 0 | 0 |
| 9 | 214 | 78 | 120 | 88 | 0 | 0 |
| 10 | 214 | 78 | 120 | 88 | 0 | 0 |

## Per-game lower bounds

| Game | Min age | Lowest record count in eligible ages/languages | Lowest exact text count | Lowest spoken question count | Semantic status |
|---|---:|---:|---:|---:|---|
| Kemas beg (pack10) | 2 | 36 | 23 | 36 | Not certified |
| Hujan atau panas? (weather10) | 3 | 11 | 11 | 11 | Not certified |
| Bakul pasar (shop10) | 3 | 567 | 529 | 567 | Not certified |
| Kongsi sama rata (share10) | 4 | 20 | 20 | 20 | Not certified |
| Kebun saya (plant14) | 4 | 34 | 19 | 34 | Not certified |
| Dengar dan cari (listen15) | 2 | 84 | 10 | 84 | Not certified |
| Kenal huruf (abcKenal) | 2 | 26 | 1 | 26 | Not certified |
| Cari huruf (abcCari) | 3 | 231 | 206 | 231 | Not certified |
| Kebun durian (abcKebun) | 3 | 231 | 206 | 231 | Not certified |
| Huruf besar dan kecil (abcPadan) | 4 | 628 | 603 | 628 | Not certified |
| LRT huruf (abcTren) | 4 | 627 | 1 | 627 | Not certified |
| Titi ke kampung (abcJambatan) | 5 | 627 | 603 | 627 | Not certified |
| Surih huruf (abcTulis) | 3 | 231 | 206 | 231 | Not certified |
| Eja perkataan (eja) | 5 | 602 | 101 | 602 | Not certified |
| Pos huruf (post14) | 4 | 602 | 1 | 602 | Not certified |
| Bunyi suku kata (sukuKenal) | 4 | 503 | 503 | 503 | Not certified |
| Sambung suku kata (sukuSambung) | 4 | 503 | 503 | 503 | Not certified |
| Padan perkataan (sukuPadan) | 5 | 503 | 503 | 503 | Not certified |
| Kenal nombor (numKenal) | 2 | 3 | 3 | 3 | Not certified |
| Cari nombor (numCari) | 3 | 3 | 1 | 3 | Not certified |
| Kira dan padan (numKira) | 3 | 6 | 6 | 6 | Not certified |
| LRT nombor (numTren) | 4 | 10 | 10 | 10 | Not certified |
| Surih nombor (numTulis) | 3 | 3 | 3 | 3 | Not certified |
| Tambah buah (tambah) | 4 | 6 | 6 | 6 | Not certified |
| Ambil buah (tolak) | 5 | 55 | 55 | 55 | Not certified |
| Papan tambah (tambahBaris) | 5 | 25 | 25 | 25 | Not certified |
| Tambah bentuk lazim (lazim+) | 6 | 100 | 100 | 100 | Not certified |
| Tolak bentuk lazim (lazim-) | 7 | 1830 | 1830 | 1830 | Not certified |
| Pukul berapa? (jam) | 6 | 16 | 16 | 16 | Not certified |
| Padan bilangan (numPair12) | 3 | 5 | 5 | 5 | Not certified |
| Bekal sekolah (box14) | 3 | 5 | 5 | 5 | Not certified |
| Bas sekolah (bus14) | 5 | 330 | 330 | 330 | Not certified |
| Nombor hilang (number15) | 5 | 8 | 8 | 8 | Not certified |
| Kenal haiwan (faunaKenal) | 2 | 64 | 1 | 64 | Not certified |
| Cari haiwan (faunaCari) | 2 | 75 | 1 | 61 | Not certified |
| Teka bunyi haiwan (faunaBunyi) | 2 | 24 | 1 | 1 | Not certified |
| Padan haiwan (faunaPadan) | 4 | 81 | 1 | 60 | Not certified |
| Cantum haiwan (faunaCantum) | 3 | 9 | 9 | 9 | Not certified |
| Penjaga haiwan (animal14) | 3 | 75 | 9 | 68 | Not certified |
| Kenal warna (warnaKenal) | 2 | 38 | 28 | 38 | Not certified |
| Cari warna (warnaCari) | 2 | 54 | 44 | 54 | Not certified |
| Petik tanglung (tanglung) | 2 | 14 | 4 | 14 | Not certified |
| Pasangan selipar (selipar) | 3 | 25 | 15 | 25 | Not certified |
| Air balang (balang) | 3 | 20 | 10 | 20 | Not certified |
| Susun wau (wau) | 4 | 23 | 13 | 23 | Not certified |
| Padan warna (warnaPadan) | 4 | 18 | 8 | 18 | Not certified |
| Kotak krayon (crayon12) | 3 | 15 | 5 | 15 | Not certified |
| Stoking di ampaian (sock14) | 2 | 17 | 7 | 17 | Not certified |
| Parti belon (pop14) | 2 | 13 | 7 | 13 | Not certified |
| Bengkel cat (swap14) | 3 | 13 | 3 | 13 | Not certified |
| Kenal bentuk (bentukKenal) | 2 | 8 | 8 | 8 | Not certified |
| Cari bentuk (bentukCari) | 2 | 7 | 7 | 7 | Not certified |
| Padan nama bentuk (bentukPadan) | 5 | 17 | 6 | 17 | Not certified |
| Padan bayang (bayang) | 3 | 55 | 55 | 55 | Not certified |
| Lukis bentuk (bentukLukis) | 3 | 6 | 6 | 6 | Not certified |
| Kotak bentuk (blocks14) | 2 | 12 | 12 | 12 | Not certified |
| Kenal anggota badan (badanKenal) | 2 | 22 | 9 | 22 | Not certified |
| Sentuh anggota badan (badanSentuh) | 3 | 85 | 35 | 85 | Not certified |
| Namakan anggota badan (badanLabel) | 5 | 6 | 6 | 6 | Not certified |
| Padan anggota badan (bodyPair12) | 4 | 9 | 9 | 9 | Not certified |
| Lima deria (sense14) | 3 | 9 | 9 | 9 | Not certified |
| Kenal kenderaan (rideKenal) | 2 | 35 | 14 | 35 | Not certified |
| Cari kenderaan (rideCari) | 3 | 22 | 1 | 22 | Not certified |
| Darat, udara, air (rideAsing) | 3 | 9 | 9 | 9 | Not certified |
| Baca dan pilih (rideTeka) | 5 | 10 | 10 | 10 | Not certified |
| Padan kenderaan (ridePadan) | 4 | 108 | 87 | 108 | Not certified |
| Tiket perjalanan (trip14) | 3 | 83 | 83 | 83 | Not certified |
| Buah-buahan (buahKenal) | 2 | 22 | 9 | 22 | Not certified |
| Sayur-sayuran (sayurKenal) | 2 | 23 | 9 | 23 | Not certified |
| Cari di pasar (makanCari) | 3 | 44 | 16 | 44 | Not certified |
| Buah atau sayur? (makanAsing) | 3 | 528 | 528 | 528 | Not certified |
| Pesanan dapur (recipe14) | 3 | 8 | 8 | 8 | Not certified |
| Kenal pekerjaan (kerjaKenal) | 3 | 73 | 37 | 73 | Not certified |
| Cari orangnya (kerjaCari) | 3 | 73 | 37 | 73 | Not certified |
| Siapa saya? (kerjaSiapa) | 4 | 8 | 8 | 8 | Not certified |
| Baca dan pilih (kerjaTeka) | 6 | 232 | 37 | 232 | Not certified |
| Tempat kerja (shift14) | 3 | 8 | 8 | 8 | Not certified |
| Kenal planet (planetKenal) | 3 | 10 | 3 | 10 | Not certified |
| Berapa besar? (planetSaiz) | 5 | 40 | 5 | 40 | Not certified |
| Susun planet (planetSusun) | 6 | 21 | 6 | 13 | Not certified |
| Kuiz angkasa (planetKuiz) | 5 | 18 | 5 | 18 | Not certified |
| Planet berputar (old:orbit) | 6 | 22 | 7 | 14 | Not certified |
| Misi mendarat (land14) | 5 | 33 | 18 | 25 | Not certified |
| Siapa boleh bantu? (sos) | 4 | 286 | 35 | 286 | Not certified |
| Kenal duit (duitKenal) | 4 | 7 | 1 | 7 | Not certified |
| Bayar di kaunter (duitBayar) | 6 | 222 | 222 | 222 | Not certified |
| Gerai buah (cashier12) | 6 | 661 | 1 | 661 | Not certified |
| Pulangkan baki (change12) | 7 | 746 | 715 | 746 | Not certified |
| Tabung saya (save14) | 6 | 23 | 23 | 23 | Not certified |
| Kenal huruf Jawi (old:jawi) | 5 | 437 | 422 | 437 | Not certified |
| Doa dan adab (world:doa) | 3 | 403 | 53 | 403 | Not certified |
| Beri makan (feed) | 3 | 560 | 529 | 560 | Not certified |
| Mana berbeza? (odd) | 4 | 26 | 26 | 26 | Not certified |
| Deria saya (sense) | 4 | 6 | 6 | 6 | Not certified |
| Bentuk sepadan (solid) | 4 | 21 | 21 | 21 | Not certified |
| Rentak rimba (pattern) | 4 | 5 | 5 | 5 | Not certified |
| Fikir sains (science) | 5 | 9 | 9 | 9 | Not certified |
| Terapung atau tenggelam? (float) | 5 | 10 | 10 | 10 | Not certified |
| Menara 3D (blocks) | 6 | 789 | 781 | 781 | Not certified |
| Kumpulan sama (times) | 8 | 774 | 774 | 774 | Not certified |
| Kongsi sama rata (division) | 9 | 828 | 828 | 828 | Not certified |
| Cabaran kira (calc) | 7 | 950 | 950 | 950 | Not certified |
| Kira baki (balance) | 8 | 661 | 596 | 661 | Not certified |
| Ingat kad (memory) | 4 | 10 | 1 | 1 | Not certified |
| Jejak si Belang (maze) | 4 | 500 | 1 | 1 | Not certified |
| Kawan kembar (same) | 2 | 50 | 50 | 50 | Not certified |
| Cantum gambar (jig) | 2 | 25 | 25 | 25 | Not certified |

All raw and exact-prompt shortfalls require further work; even banks above 500 require manual conceptual review. Distinct cue markup is not an image hash or image-content uniqueness test. The emptySpeech field measures only raw prompt override and per-card speech data. Independent v121 browser QA traced all 7,052 previously flagged appearances to an actual runtime instruction or valid recording token in both WebKit and Chromium. This is not a claim of audible playback for each record; the v125 integrated suite separately reruns this diagnostic. Nonrepeating sessions count ID removal in simulated five-question sessions, not the novelty of educational concepts. Physical iPhone/iPad and teacher review are still pending.
