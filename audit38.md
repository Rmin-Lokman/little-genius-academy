# Little Genius Academy — versi 38 (31 Disember 2026)

## Kemajuan dan perkara belum selesai

- 107 permainan, umur 2–10 tahun, 3 profil dan pilihan BM/English kekal. Tiada profil, nama, skor atau sejarah soalan dipadam.
- Rekod fakta yang diselesaikan kini boleh disegerakkan secara pilihan dengan kod keluarga yang sama di setiap peranti. Opt-in melalui tetapan ibu bapa. Pelayan menyimpan kod fakta dan nombor profil, bukan nama, umur atau teks jawapan. Menutup pilihan menghentikan penyegerakan pada peranti itu, tidak memadam rekod yang sudah dikongsi. Jika dua peranti digunakan ketika offline, pertindihan sementara masih mungkin. Rekod awan digabungkan dengan rekod tempatan; tiada set lama ditindih. Ujian integrasi in-memory menggunakan klien dan Worker sebenar lulus: opt-in, tiga profil, kedua-dua bahasa, offline, penyambungan semula, respons terputus, penulisan serentak dan pengasingan keluarga. Pelayan sudah diterbitkan versi 2. Semakan rangkaian pengguna masih diperlukan.
- 23 tugasan adab asal dipadankan dengan gambar 3D baharu dengan aksi tersendiri: membantu keluarga, mengurus bilik, mengitar semula, menjaga kelas, perpustakaan, persahabatan dan jiran. Dua sel tidak dipautkan kerana tidak terdapat dalam bank asas yang disemak. Aset atlas WebP sekitar 304 KiB. Ilustrasi ini tidak dikira sebagai fakta baharu. Pujian suara dan audio BM/English sedia ada digunakan.
- 11 permainan warna mengekalkan subjek peringkat awal apabila umur anak meningkat kepada 7–10 tahun. Sebelum pembetulan, 666 kombinasi asas kurang daripada 500 rekod; selepas pembetulan 622. Bank asas umur 7–8 dapat mengekalkan subjek berilustrasi yang sesuai.
- Ujian inventori: 1,534 kombinasi permainan, umur dan bahasa, 703,662 rekod bank asas merentas kombinasi; tiada pendua ID dalam bank yang diperiksa. 23 tugasan bergambar, 368 kemunculan dalam bank umur/bahasa, padanan sumber adab dan jawapan betul disemak secara kod. Ini bukan 703,662 soalan semantik bebas, dan bukan semakan manual semua soalan.
- Ujian kod jawapan tambahan lulus untuk 989,252 rekod merentas 1,534 kombinasi dan lebih 10.3 juta rujukan frasa suara, tanpa ralat yang dikesan oleh semakan automatik. Sejarah merentas bahasa pada 94 permainan diuji dengan 47,000 fakta; 13 permainan khusus bahasa kekal berasingan.
- **Belum lengkap:** minimum 500 maksud pembelajaran yang benar-benar berbeza bagi semua 107 permainan pada setiap umur yang layak, ilustrasi 3D unik untuk semua soalan, simulasi kehidupan sebenar untuk setiap konsep, pengesahan item demi item oleh pendidik, pemetaan standard pembelajaran KPM per item, dan ujian fizikal iPhone/iPad. Sesetengah konsep asas untuk usia rendah memang terhad (nombor hingga 3, bentuk asas, bunyi haiwan lazim). Tidak wajar menggantikan konsep ini dengan soalan terlalu sukar atau menyamakan perubahan gambar dengan konsep baharu.
- Gambar haiwan dan bunyi sebenar masih mempunyai nilai pendidikan. Tidak semua ilustrasi ialah 3D. Versi 38 lulus [CI Chromium dan WebKit](https://github.com/Rmin-Lokman/little-genius-academy/actions/runs/52982400507) dengan pelayan diputuskan, termasuk simulasi kegagalan CacheStorage untuk tiga aset, 0 aset hilang, 4,782 pemeriksaan setiap enjin, 0 ralat, tiada limpahan paparan dikesan pada saiz viewport ujian, 8,084 segmen audio dinyahkod dan BM 775/775. Waktu p95 papan ialah 19.5 ms Chromium dan 31.0 ms WebKit dalam CI; tidak menjamin prestasi fizikal. Penerbitan [GitHub Pages berjaya](https://github.com/Rmin-Lokman/little-genius-academy/actions/runs/52982398926). Laman langsung memaparkan versi 38 dan pilihan rekod soalan keluarga; pelayar awan sebenar masih melaporkan storan penuh semasa muat turun keseluruhan, jadi ujian fizikal pada iPhone/iPad belum selesai. Lihat [audit 37](audit37.md).

## Kurikulum

KPM mengesahkan pelaksanaan [Kurikulum Prasekolah 2026](https://www.moe.gov.my/storage/files/shares/pekeliling_dan_garis_panduan/surat_siaran/bahagian-pengurusan-sekolah-harian/Surat%20Siaran%20KPM%20Bil.%204%20Tahun%202025%20-%20GP%20Pengurusan%20Prasekolah.pdf) dan menyediakan [Dokumen Kurikulum Persekolahan 2027](https://www.moe.gov.my/dokumen-kurikulum-persekolahan-2027), dengan [pelaksanaan secara berperingkat](https://www.moe.gov.my/spi-kpm-bil7-2026-pelaksanaan-kurikulum-persekolahan-2027-peringkat-pendidikan-rendah). Enam bidang prasekolah termasuk sosioemosi, fizik/kesejahteraan, kerohanian/nilai/kewarganegaraan, bahasa/literasi, kognitif dan kreativiti; lihat [Penyata Rasmi Dewan Rakyat 19 Ogos 2025](https://www.parlimen.gov.my/ipms/eps/2025-08-19/DR.17.2025%20-%20DR17.2025.pdf).

Ilustrasi baharu mempunyai fokus awal: tugas mengemas dan mengurus barang sendiri (kesejahteraan diri serta tanggungjawab); membantu keluarga dan jiran (sosioemosi dan nilai); berkongsi alat tulis, mengurus bahan bacaan dan adab kelas (nilai, hubungan sosial dan literasi); kitar semula dan menjaga ruang bersama (nilai dan kewarganegaraan). Ini pemetaan bidang, bukan perakuan KPM bagi setiap soalan. Umur 2–3 ialah pembelajaran awal bersama penjaga.

## Inventori bank asas untuk SEMUA 107 permainan

Nombor ialah rekod yang dibenarkan oleh penapis umur, bukan fakta semantik unik yang disahkan. Jika berbeza antara bahasa, BM / English. — bermaksud belum layak berdasarkan umur. Lajur akhir mengira kombinasi teks arahan yang dinormalisasi dan frasa suara untuk umur 10 BM; arahan yang sama boleh mempunyai rangsangan berlainan (papan bentuk/gambar/nombor/bunyi). Ini petunjuk untuk audit pengulangan, bukan jumlah maksud unik. 622 kombinasi bank asas mempunyai kurang 500 rekod, maka keperluan 500 tidak boleh ditandai siap.

| Permainan | Kod | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Teks + suara (10 BM) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Kemas beg | pack10 | 14 | 14 | 542 | 542 | 542 | 542 | 542 | 542 | 542 | 542 |
| Hujan atau panas? | weather10 | — | 14 | 14 | 14 | 542 | 815 | 815 | 815 | 815 | 662 |
| Bakul pasar | shop10 | — | 567 | 567 | 567 | 567 | 567 | 567 | 567 | 567 | 567 |
| Kongsi sama rata | share10 | — | — | 5 | 17 | 38 | 660 | 660 | 660 | 660 | 660 |
| Kebun saya | plant14 | — | — | 21 | 21 | 549 | 801 | 801 | 801 | 801 | 801 |
| Dengar dan cari | listen15 | 365 / 412 | 365 / 412 | 683 / 671 | 683 / 671 | 721 / 746 | 721 / 746 | 721 / 746 | 721 / 746 | 721 / 746 | 721 |
| Kenal huruf | abcKenal | 231 / 305 | 231 / 305 | 628 / 631 | 628 / 631 | 702 / 740 | 702 / 740 | 702 / 740 | 702 / 740 | 702 / 740 | 702 |
| Cari huruf | abcCari | — | 231 / 305 | 628 / 631 | 628 / 631 | 702 / 740 | 702 / 740 | 702 / 740 | 702 / 740 | 702 / 740 | 702 |
| Kebun durian | abcKebun | — | 231 / 305 | 628 / 631 | 611 / 618 | 681 / 721 | 681 / 721 | 681 / 721 | 681 / 721 | 681 / 721 | 681 |
| Huruf besar dan kecil | abcPadan | — | — | 628 / 631 | 628 / 631 | 702 / 740 | 702 / 740 | 702 / 740 | 702 / 740 | 702 / 740 | 702 |
| LRT huruf | abcTren | — | — | 627 / 630 | 627 / 630 | 701 / 739 | 701 / 739 | 701 / 739 | 701 / 739 | 701 / 739 | 701 |
| Titi ke kampung | abcJambatan | — | — | — | 627 / 630 | 701 / 739 | 701 / 739 | 701 / 739 | 701 / 739 | 701 / 739 | 701 |
| Surih huruf | abcTulis | — | 231 / 305 | 628 / 631 | 628 / 631 | 702 / 740 | 702 / 740 | 702 / 740 | 702 / 740 | 702 / 740 | 702 |
| Eja perkataan | eja | — | — | — | 602 / 605 | 676 / 714 | 676 / 714 | 676 / 714 | 676 / 714 | 676 / 714 | 676 |
| Pos huruf | post14 | — | — | 602 / 605 | 602 / 605 | 676 / 714 | 676 / 714 | 676 / 714 | 676 / 714 | 676 / 714 | 676 |
| Bunyi suku kata | sukuKenal | — | — | 503 | 503 | 548 | 548 | 548 | 548 | 548 | 548 |
| Sambung suku kata | sukuSambung | — | — | 503 | 503 | 548 | 548 | 548 | 548 | 548 | 548 |
| Padan perkataan | sukuPadan | — | — | — | 503 | 548 | 548 | 548 | 548 | 548 | 548 |
| Kenal nombor | numKenal | 3 | 3 | 5 | 10 | 20 | 100 | 700 | 700 | 700 | 700 |
| Cari nombor | numCari | — | 3 | 5 | 10 | 20 | 100 | 700 | 700 | 700 | 700 |
| Kira dan padan | numKira | — | 3 | 5 | 10 | 20 | 100 | 700 | 700 | 700 | 1 |
| LRT nombor | numTren | — | — | 61 | 609 | 646 | 730 | 1043 | 1043 | 1043 | 945 |
| Surih nombor | numTulis | — | 3 | 5 | 10 | 20 | 100 | 700 | 700 | 700 | 700 |
| Tambah buah | tambah | — | — | 6 | 25 | 100 | 900 | 900 | 900 | 900 | 900 |
| Ambil buah | tolak | — | — | — | 55 | 210 | 1830 | 1830 | 1830 | 1830 | 1830 |
| Papan tambah | tambahBaris | — | — | — | 25 | 100 | 900 | 900 | 900 | 900 | 900 |
| Tambah bentuk lazim | lazim+ | — | — | — | — | 100 | 900 | 900 | 900 | 900 | 900 |
| Tolak bentuk lazim | lazim- | — | — | — | — | — | 1830 | 1830 | 1830 | 1830 | 1830 |
| Pukul berapa? | jam | — | — | — | — | 540 | 552 | 576 | 672 | 720 | 1 |
| Padan bilangan | numPair12 | — | 3 | 5 | 10 | 20 | 100 | 700 | 700 | 700 | 1 |
| Bekal sekolah | box14 | — | 3 | 5 | 10 | 20 | 100 | 700 | 700 | 700 | 1 |
| Bas sekolah | bus14 | — | — | — | 330 | 910 | 910 | 910 | 910 | 910 | 910 |
| Nombor hilang | number15 | — | — | — | 611 | 657 | 798 | 1043 | 1043 | 1043 | 945 |
| Kenal haiwan | faunaKenal | 64 | 64 | 64 | 64 | 64 | 64 | 563 / 564 | 563 / 564 | 563 / 564 | 563 |
| Cari haiwan | faunaCari | 75 | 75 | 75 | 75 | 75 | 75 | 575 | 575 | 575 | 561 |
| Teka bunyi haiwan | faunaBunyi | 24 | 24 | 24 | 24 | 24 | 24 | 524 | 524 | 524 | 524 |
| Padan haiwan | faunaPadan | — | — | 72 | 72 | 72 | 72 | 572 | 572 | 572 | 560 |
| Cantum haiwan | faunaCantum | — | 61 | 62 | 62 | 82 | 82 | 126 | 574 | 574 | 61 |
| Penjaga haiwan | animal14 | — | 67 | 67 | 67 | 67 | 67 | 567 | 567 | 567 | 560 |
| Kenal warna | warnaKenal | 341 | 341 | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Cari warna | warnaCari | 341 | 341 | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Petik tanglung | tanglung | 341 | 341 | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Pasangan selipar | selipar | — | 341 | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Air balang | balang | — | 341 | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Susun wau | wau | — | — | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Padan warna | warnaPadan | — | — | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Kotak krayon | crayon12 | — | 341 | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Stoking di ampaian | sock14 | 341 | 341 | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Parti belon | pop14 | 341 | 341 | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Bengkel cat | swap14 | — | 341 | 344 / 348 | 344 / 348 | 511 | 513 | 513 | 654 | 654 | 654 |
| Kenal bentuk | bentukKenal | 6 | 6 | 10 | 15 | 35 | 35 | 79 | 527 | 527 | 13 |
| Cari bentuk | bentukCari | 5 | 5 | 10 | 15 | 35 | 35 | 78 | 527 | 527 | 13 |
| Padan nama bentuk | bentukPadan | — | — | — | 15 | 34 | 34 | 78 | 526 | 526 | 13 |
| Padan bayang | bayang | — | 5 | 10 | 15 | 34 | 34 | 78 | 526 | 526 | 13 |
| Lukis bentuk | bentukLukis | — | 554 | 557 | 562 | 562 | 562 | 562 | 562 | 562 | 13 |
| Kotak bentuk | blocks14 | 5 | 5 | 10 | 15 | 34 | 34 | 78 | 526 | 526 | 13 |
| Kenal anggota badan | badanKenal | 241 | 241 | 289 | 289 | 421 | 421 | 612 | 612 | 612 | 612 |
| Sentuh anggota badan | badanSentuh | — | 241 | 289 | 289 | 421 | 421 | 612 | 612 | 612 | 612 |
| Namakan anggota badan | badanLabel | — | — | — | 289 | 421 | 421 | 612 | 612 | 612 | 612 |
| Padan anggota badan | bodyPair12 | — | — | 289 | 289 | 421 | 421 | 612 | 612 | 612 | 612 |
| Lima deria | sense14 | — | 142 | 190 | 190 | 322 | 322 | 513 | 513 | 513 | 513 |
| Kenal kenderaan | rideKenal | 22 | 22 | 149 | 149 | 316 | 316 | 552 | 552 | 552 | 552 |
| Cari kenderaan | rideCari | — | 22 | 104 | 104 | 323 | 323 | 552 | 552 | 552 | 552 |
| Darat, udara, air | rideAsing | — | 136 | 136 | 136 | 305 | 305 | 530 | 530 | 530 | 530 |
| Baca dan pilih | rideTeka | — | — | — | 128 | 291 | 291 | 530 | 530 | 530 | 530 |
| Padan kenderaan | ridePadan | — | — | 108 | 108 | 317 | 317 | 552 | 552 | 552 | 552 |
| Tiket perjalanan | trip14 | — | 83 | 83 | 83 | 295 | 295 | 530 | 530 | 530 | 530 |
| Buah-buahan | buahKenal | 14 | 14 | 542 | 542 | 542 | 542 | 542 | 542 | 542 | 542 |
| Sayur-sayuran | sayurKenal | 15 | 15 | 543 | 543 | 543 | 543 | 543 | 543 | 543 | 543 |
| Cari di pasar | makanCari | — | 29 | 557 | 557 | 557 | 557 | 557 | 557 | 557 | 557 |
| Buah atau sayur? | makanAsing | — | 528 | 528 | 528 | 528 | 528 | 528 | 528 | 528 | 528 |
| Pesanan dapur | recipe14 | — | 571 | 571 | 571 | 571 | 571 | 571 | 571 | 571 | 571 |
| Kenal pekerjaan | kerjaKenal | — | 96 | 73 | 209 | 209 | 391 | 391 | 506 | 506 | 506 |
| Cari orangnya | kerjaCari | — | 96 | 73 | 209 | 209 | 391 | 391 | 506 | 506 | 506 |
| Siapa saya? | kerjaSiapa | — | — | 96 | 232 | 232 | 414 | 414 | 529 | 529 | 529 |
| Baca dan pilih | kerjaTeka | — | — | — | — | 232 | 414 | 414 | 529 | 529 | 529 |
| Tempat kerja | shift14 | — | 73 | 73 | 209 | 209 | 391 | 391 | 506 | 506 | 506 |
| Kenal planet | planetKenal | — | 8 | 8 | 16 | 16 | 16 | 16 | 16 | 16 | 8 |
| Berapa besar? | planetSaiz | — | — | — | 36 | 36 | 36 | 36 | 36 | 36 | 36 |
| Susun planet | planetSusun | — | — | — | — | 16 | 16 | 16 | 16 | 16 | 8 |
| Kuiz angkasa | planetKuiz | — | — | — | 14 | 14 | 14 | 14 | 14 | 14 | 14 |
| Planet berputar | old:orbit | — | — | — | — | 16 | 16 | 16 | 16 | 16 | 8 |
| Misi mendarat | land14 | — | — | — | 16 | 16 | 16 | 16 | 16 | 16 | 8 |
| Siapa boleh bantu? | sos | — | — | 276 | 276 | 514 | 514 | 514 | 514 | 514 | 514 |
| Kenal duit | duitKenal | — | — | 7 | 7 | 997 | 629 | 629 | 629 | 629 | 629 |
| Bayar di kaunter | duitBayar | — | — | — | — | 1100 | 625 | 950 | 967 | 967 | 967 |
| Gerai buah | cashier12 | — | — | — | — | 1110 | 661 | 1016 | 1033 | 1033 | 1033 |
| Pulangkan baki | change12 | — | — | — | — | — | 746 | 882 | 1030 | 1030 | 1030 |
| Tabung saya | save14 | — | — | — | — | 1220 | 980 | 1025 | 1343 | 1343 | 1343 |
| Kenal huruf Jawi | old:jawi | — | — | — | 437 | 437 | 619 | 619 | 619 | 619 | 619 |
| Doa dan adab | world:doa | — | 403 | 403 | 403 | 508 | 508 | 510 | 510 | 510 | 510 |
| Beri makan | feed | — | 560 | 560 | 560 | 560 | 560 | 560 | 560 | 560 | 560 |
| Mana berbeza? | odd | — | — | 16 | 16 | 200 | 200 | 520 | 520 | 520 | 1 |
| Deria saya | sense | — | — | 190 | 190 | 322 | 322 | 513 | 513 | 513 | 513 |
| Bentuk sepadan | solid | — | — | 554 | 554 | 554 | 554 | 554 | 554 | 554 | 554 |
| Rentak rimba | pattern | — | — | 42 | 42 | 520 | 520 | 520 | 520 | 520 | 1 |
| Fikir sains | science | — | — | — | 464 | 596 | 764 | 955 | 955 | 955 | 955 |
| Terapung atau tenggelam? | float | — | — | — | 1070 | 1070 | 1070 | 1070 | 772 | 772 | 772 |
| Menara 3D | blocks | — | — | — | — | 792 | 789 | 791 | 791 | 791 | 783 |
| Kumpulan sama | times | — | — | — | — | — | — | 774 | 774 | 774 | 774 |
| Kongsi sama rata | division | — | — | — | — | — | — | — | 828 | 828 | 828 |
| Cabaran kira | calc | — | — | — | — | — | 950 | 950 | 1121 | 1121 | 1121 |
| Kira baki | balance | — | — | — | — | — | — | 661 | 1291 | 1291 | 1291 |
| Ingat kad | memory | — | — | 43 | 43 | 763 | 763 | 763 | 763 | 763 | 44 |
| Jejak si Belang | maze | — | — | 552 | 552 | 552 | 552 | 552 | 552 | 552 | 552 |
| Kawan kembar | same | 43 | 43 | 43 | 43 | 43 | 43 | 543 | 543 | 543 | 543 |
| Cantum gambar | jig | 60 | 60 | 62 | 62 | 81 | 81 | 125 | 573 | 573 | 60 |
