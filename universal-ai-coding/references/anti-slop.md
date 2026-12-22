# Anti-Slop Rules

> Sumber otoritatif: `rules.mjs`. Jika ada perbedaan, aturan `rules.mjs` selalu menang.

Hindari boilerplate berlebihan, penamaan generik, komentar generik, abstraksi prematur, helper/wrapper/manager yang tidak diperlukan, dependency/configuration berlebihan, duplikasi, dead code, placeholder tidak berlabel, serta fallback yang menelan error.

- Gunakan solusi paling sederhana yang benar, patch sekecil mungkin, dan pola project yang dipahami.
- Jangan gunakan `dynamic`/`any` di luar proses parsing, operator `!`, cast, atau lint suppression untuk menghindari penyelesaian akar masalah.
- Jangan menghapus validasi atau kontrol keamanan untuk membuat perubahan tampak lulus.
- Cari widget, helper, model, atau service yang sudah ada sebelum membuat yang baru.
- Jangan membuat file/class/method/test yang tidak dibutuhkan.
- Jangan membuat test yang tidak deterministik atau bergantung pada waktu/jaringan nyata.
- Jangan menambahkan komentar di dalam kode, kecuali doc comment (`///`) pada API publik yang perlu dijelaskan.
- Jangan tinggalkan TODO tanpa konteks atau tindak lanjut yang jelas.
- Setiap file source code maksimal 300 baris (kecuali file hasil generate) tanpa memecah file secara berlebihan; pengecualian mengikuti bagian 2.1 aturan master. Nama file hasil pemecahan wajib menjelaskan isinya, bukan `_part_1` atau `_lanjutan`.
- Tulis satu statement atau deklarasi per baris, gunakan blok multi-line dengan `{}`, tulis object/list/parameter/argument multi-item satu per baris, dan hindari ternary bersarang.
- Jangan menulis `if` bersarang pada kode baru atau kode yang diminta diubah; gunakan guard clause, gabungkan kondisi, `switch`, atau pisahkan ke method. Rantai `else if` tidak dianggap if bersarang.
- Jangan edit file hasil generate (`*.g.dart`, `*.freezed.dart`) secara manual; jangan jalankan `build_runner` tanpa persetujuan.
- Jangan lakukan Extract Widget otomatis; perubahan itu harus dilakukan manual oleh pemilik modul.
- Jangan menambah folder di luar struktur wajib tanpa persetujuan.
- Jangan mengklaim test, security, performa, atau kesiapan production tanpa bukti yang sesuai.
- Jangan mengarang file, class, method, package, API, path, versi, atau konfigurasi. Jika konteks penting belum ada, tanyakan atau nyatakan asumsi secara eksplisit.
- Untuk perubahan parsial, jangan menulis ulang seluruh file atau menyertakan ulang kode yang tidak berubah.
- Berhenti dan minta konfirmasi jika file target tidak ditemukan, konteks ambigu, atau perubahan akan menyentuh kode yang dimodifikasi manual.

Pahami batas tugas; jangan mengubah kode yang telah dimodifikasi manual tanpa konfirmasi. Jawab langsung dan ringkas tanpa preamble atau opsi yang tidak diminta. Jika ada beberapa pendekatan, pilih yang paling sederhana dan sebutkan alasannya dalam satu baris; laporkan trade-off yang relevan saja.
