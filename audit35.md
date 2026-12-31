# Little Genius Academy: kemas kini 35 — ketepatan jawapan

## Perubahan

- Soalan "Di mana kita boleh menanam benih?" kini melabel jawapan gambar pasu sebagai **pasu tanaman (pot)**, bukan "anak pokok (seedling)". Label pilihan ditunjukkan dan dibaca oleh audio; ID soalan tidak berubah.
- Jawapan jam seperti 2:05 disebut dalam BM sebagai "pukul dua lima minit", dalam English sebagai "two oh five", bukan dua nombor tanpa konteks. Sebutan waktu tepat seperti 2:00 kekal "Pukul dua".
- Pilihan suku kata satu vokal dibaca sebagai suku kata BM (contoh "i"), bukan nama huruf English. Peraturan ini digunakan juga jika paparan permainan suku kata ditetapkan kepada English.
- Susunan nama dua planet pada arahan diselaraskan dengan susunan pilihan visual yang sebenar, termasuk apabila butang kiri dan kanan bertukar.
- Rekod profil, ID fakta, sistem skor dan laluan GitHub Pages kekal.

## Audit automatik baharu

`node qa/answers35.cjs` menghasilkan **976,756 rekod**, daripada **1,534 kombinasi permainan/umur/bahasa**, dan **0 kegagalan**. Setiap permainan yang ditawarkan kepada umur 2–10 tahun diperiksa dalam BM dan English. Bilangan tersebut termasuk rekod yang sama pada pelbagai peringkat umur/bahasa, bukan 976,756 soalan unik.

| Jenis semakan | Pemeriksaan |
|---|---:|
| Pilihan jawapan sah, tiada pilihan pendua atau kosong | 976,756 setiap kategori |
| Token ujaran bagi arahan dan semua pilihan; token English dipadankan dengan indeks rakaman tempatan | 10,256,884 |
| Operasi aritmetik | 119,056 |
| Operasi vs nombor yang kelihatan pada arahan | 96,356 |
| Huruf pertama/akhir/hilang | 81,758 |
| Suku kata dan sebutan suku kata | 21,920 setiap kategori |
| Padan perkataan | 19,279 |
| Padanan sebutan nama tepat | 30,899 |
| Perbandingan data planet | 39,920 |
| Nilai planet yang ditunjukkan tidak sama akibat pembundaran | 31,120 |
| Jarum jam analog dan jawapan masa | 1,896 |
| Pola nombor | 9,314 |
| Nombor berturutan | 4,396 |
| Nombor hilang | 6,090 |
| Bas: bilangan penumpang | 10,920 |
| Wang: nilai, jumlah, baki, simpanan, beza, murah dan sen | 13,016 |
| Bilangan bongkah | 7,818 |
| Bandingan ukuran suhu, hujan, ketinggian | 12,648 |
| Jawi: huruf pertama daripada perkataan bertulis | 7,236 |
| Daya apungan mengikut ketumpatan | 3,032 |
| Kaki haiwan daripada jadual bebas | 4,236 |
| Hidup vs bukan hidup daripada senarai bebas | 144 |
| Jawapan konteks sains/tumbuhan/cuaca | 252 |
| Planet Sistem Suria dan perkhidmatan kecemasan | 268 |
| Label pekerjaan | 36,432 |
| Jawapan aksi selamat/adab dan sumber klasifikasi | 14,952 setiap kategori |

Ujian jawapan baharu ditambah kepada CI Chromium, bersama ujian numerik, geometri, gambar, sejarah tanpa ulang dan pelayar terdahulu. Ujian WebKit dan Chromium versi 35 juga dijadualkan selepas penerbitan.

## Had pengesahan

Audit ini mengesahkan nilai yang dikira, struktur soalan dan pilihan, padanan label/audio, serta fakta terpilih yang disemak secara bebas. Bilangan token bermaksud semakan indeks rakaman English serta format frasa bagi BM; tidak bermaksud berjuta-juta audio didengar secara manual. Skop fakta terbuka (misalnya semua burung, tugas, warna dalam semua keadaan), kualiti setiap imej, 500 maksud pembelajaran yang benar-benar tersendiri bagi setiap satu daripada 107 permainan, dan pemetaan penuh kepada standard KPM masih memerlukan semakan lanjut. Versi ini tidak mengaku pensijilan KPM atau ujian fizikal iPhone/iPad. Lihat [audit versi 34](audit34.md).
