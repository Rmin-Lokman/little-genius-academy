# Little Genius Academy — versi 37

Versi ini mengekalkan semua perubahan [versi 36](audit36.md).

## Pembetulan pemasangan luar talian

Pemeriksaan langsung versi 36 dalam pelayar awam memaparkan `QuotaExceededError` ketika CacheStorage cuba menyimpan `deria30.webp`, walaupun anggaran kuota peranti ialah 10 GB. Sebelum pembetulan, kegagalan satu fail boleh menghentikan pemasangan service worker sepenuhnya.

- Fail yang disediakan bersama aplikasi boleh disimpan ke IndexedDB jika CacheStorage menolak operasi simpan. Data gambar, audio dan fail lain dipulangkan dengan jenis kandungan yang betul.
- Media sedia ada kekal serasi dengan pangkalan data media lama. Fail lain ditandai mengikut versi supaya fail JavaScript dan kandungan lama tidak disajikan secara sengaja sebagai versi semasa. Tiada penulisan ke pangkalan data profil anak.
- Jika kedua-dua storan gagal, aplikasi masih boleh dibuka dalam talian dan menunjukkan pemasangan tidak lengkap; status sedia offline hanya diberikan selepas fail dilaporkan tersedia.
- Semakan audio dan halaman diagnostik kini menerima fail daripada IndexedDB melalui service worker, selain CacheStorage.
- Ujian CI secara sengaja meniru CacheStorage penuh untuk `deria30.webp`, `sahabat36.webp` dan `daily.bin`. Ujian mesti membuktikan setiap fail boleh dibaca daripada laluan alternatif tanpa bergantung pada internet, kemudian memutuskan pelayan dan menguji permainan serta audio.

## Batas

Pemasangan terawal masih memerlukan internet serta ruang storan sebenar yang mencukupi untuk semua aset. Pelayar atau sistem operasi boleh menghapuskan data laman mengikut polisi storan masing-masing. Ujian dalam persekitaran Chromium dan WebKit bukan ujian fizikal pada hardware iPhone/iPad pengguna. Tiada penghapusan data anak secara sengaja semasa pemasangan. Lihat batas bank soalan, ilustrasi dan penjajaran kurikulum dalam audit36.
