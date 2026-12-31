# Little Genius Academy — versi 36

## Kemajuan

- Semua 107 permainan berbank soalan kekal dalam aplikasi. Tiada pemadaman profil, bintang atau tanda fakta yang sudah dijawab. Akaun keluarga sedia ada tidak berubah.
- Sejarah tanpa ulang untuk 94 permainan bukan khusus bahasa kini mengambil kira fakta yang sudah dijawab dalam kedua-dua BM dan English pada profil/peranti yang sama. 13 latihan bahasa mengekalkan sejarah masing-masing kerana ejaan, bunyi dan perkataan boleh berbeza makna antara bahasa.
- Mod lima soalan dan sesi panjang kekal menggunakan sejarah tanpa ulang. Main bebas yang membenarkan ulang tidak lagi muncul pada menu lalai; ibu bapa boleh membenarkannya secara khusus. Mewarna dan cerita tidak dipadam.
- Penapis umur bukan matematik baharu: perkataan pendek, bentuk dan pola lebih mudah, burung biasa sebelum spesies jarang, planet Sistem Suria sebelum eksoplanet, situasi kerja dan pancaindera yang lebih mudah, perjalanan terus dan tugasan wang awal. Bank pengayaan penuh kekal tersedia melalui tetapan ibu bapa, secara berasingan daripada pengayaan matematik.
- 16 tugasan sedia ada dipadankan kepada ilustrasi 3D baharu dalam helaian `sahabat36.webp` (307 KiB). Polis di lintasan, doktor, bomba, guru, petani, pembuat roti, doktor gigi, jururawat, posmen, tukang masak dan pemandu bas; kebersihan, tali pinggang keledar, kemas mainan dan lain-lain. Sembilan sel tidak dipautkan apabila tindakan tidak cukup tepat atau tiada soalan sepadan. Semua sel yang dipautkan menggunakan frasa dan jawapan yang sudah tersedia dalam bank audio. Tiada fakta baharu dikira hanya kerana ilustrasi.
- Ujian skor menggabungkan kod klien sebenar dengan logik pelayan menggunakan bucket dalam memori: bermain tanpa internet, pemuatan semula peranti, sambung keluarga, sambung semula selepas kehilangan respons (selepas pelayan menyimpan), dua peranti menulis serentak, tiga profil dan pengasingan keluarga. Ini tidak menguji akses perkhidmatan produksi dari rangkaian iPhone pengguna. Tiada data keluarga sebenar digunakan.

## Semakan kod tempatan

| Ujian | Keputusan |
|---|---|
| Kombinasi permainan/umur/bahasa | 1,534 |
| Bank asas yang dihadkan untuk umur (termasuk matematik) | 742 |
| Rekod yang dibenarkan dalam bank asas, merentas semua kombinasi | 691,204 |
| Pertukaran tetapan asas/pengayaan | Lulus tanpa menanda semula fakta yang selesai |
| Sejarah BM/EN bersama | 47,000 fakta yang ditanda selesai merentas 94 permainan (500 setiap permainan), tiada fakta tersebut muncul semula dalam bank bahasa kedua |
| Pengasingan profil | Lulus |
| Gambar 3D baru | 16 padanan tugas; 870 kemunculan dalam kombinasi umur/bahasa |
| Pemeriksaan jawapan kod, label dan audio | 976,756 rekod, 1,534 bank, 0 ralat dikesan |
| Model matematik tepat | 164,414 kemunculan dalam 16 permainan |
| Simulasi skor client + worker | Lulus |

Ujian pelayar GitHub Actions versi 36 dikonfigurasi untuk memasang 585 aset, memutuskan pelayan, menguji permainan dan audio serta membuka laman semula daripada cache. [Ujian CI versi 36 lulus kedua-dua Chromium dan WebKit](https://github.com/Rmin-Lokman/little-genius-academy/actions/runs/52970752895). Laman turut [diterbitkan dengan jayanya](https://github.com/Rmin-Lokman/little-genius-academy/actions/runs/52970751578). Pemeriksaan pelayar awam kemudiannya mengesan had CacheStorage; lihat pembetulan [versi 37](audit37.md).

## Rujukan dan aras kurikulum

- [Pekeliling KPM pelaksanaan Kurikulum Prasekolah 2026](https://www.moe.gov.my/storage/files/shares/pekeliling_dan_garis_panduan/2026/SPI%20KPM%20Bilangan%201%20Tahun%202026%20Pelaksanaan%20Kurikulum%20Prasekolah%202026%20Dan%20Kurikulum%20Prasekolah%202026%20-%20Pendidikan%20Khas.pdf).
- [Dokumen Kurikulum Persekolahan 2027](https://www.moe.gov.my/dokumen-kurikulum-persekolahan-2027) dan [dokumen Tahun 1](https://bpk.moe.gov.my/kurikulum/kp2027/dokumen-kurikulum/sekolah-rendah/tahun-1).
- [Pekeliling Bilangan 7 Tahun 2026 berkenaan pelaksanaan KP2027 secara berperingkat](https://www.moe.gov.my/spi-kpm-bil7-2026-pelaksanaan-kurikulum-persekolahan-2027-peringkat-pendidikan-rendah).
- Lihat [pemetaan awal versi 34](audit34.md).

Aras umur 2–3 menggunakan pendekatan perkembangan awal bersama penjaga; umur 4–6 mengutamakan kemahiran prasekolah; umur 7–10 menggunakan aktiviti sekolah rendah dan pengalaman harian. Penapis aplikasi ini ialah keputusan reka bentuk pedagogi, bukan standard umur tepat yang ditetapkan KPM. Bank pengayaan bukan semestinya kandungan kurikulum rasmi (contohnya katalog spesies burung dan eksoplanet). Pemetaan standard pembelajaran item demi item belum lengkap.

## Baki dan batas

Keperluan 500 fakta yang benar-benar berlainan makna mengikut umur di setiap satu daripada 107 permainan belum tercapai. Khususnya bagi kanak-kanak kecil, pengenalan nombor, warna, bentuk atau anggota badan mempunyai bilangan konsep asas yang terhad. Sebahagian bank pengayaan masih merupakan variasi situasi atau perbandingan, bukannya 500 konsep bebas. Bank asas sengaja lebih kecil supaya anak tidak dipaksa mempelajari topik terlalu sukar. Tidak semua soalan memiliki ilustrasi 3D unik, dan sebahagian permainan menggunakan foto haiwan/kenderaan, objek 3D yang boleh diguna semula, serta grafik programatik. Sejarah tanpa ulang diasingkan mengikut permainan dan profil; pertindihan fakta di antara permainan berlainan atau peranti berlainan belum dihapuskan (hanya skor disegerakkan dalam talian). Audit automatik tidak menggantikan semakan manual 53,500+ maksud pembelajaran. Pengujian fizikal iPad/iPhone dan pengesahan kestabilan perkhidmatan skor pada rangkaian pengguna masih diperlukan.
