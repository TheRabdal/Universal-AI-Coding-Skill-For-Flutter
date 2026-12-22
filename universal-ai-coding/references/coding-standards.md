# Standar Coding Universal

> Sumber otoritatif: `rules.mjs`. Jika ada perbedaan, aturan `rules.mjs` selalu menang.

- Sebelum menulis kode, baca aturan project, tentukan konteks tugas/enterprise, pahami stack, struktur, dependency, data flow, dan konvensi yang benar-benar digunakan.
- Jika file target tidak ditemukan atau konteks penting ambigu, minta klarifikasi sebelum mengubah kode.
- Gunakan Bahasa Indonesia dalam percakapan dan laporan; pertahankan identifier serta istilah teknis sesuai konvensi ekosistem.
- Ikuti penamaan file/class, routing, theme, dan lokalisasi yang sudah digunakan project; jika belum ada konvensi, gunakan Effective Dart (`snake_case` untuk file, `PascalCase` untuk class).
- Kode harus sederhana, jelas, mudah dirawat, dan mengikuti formatter, linter, naming convention, error handling, serta type system project.
- Validasi input di boundary sistem. Jangan mengubah kontrak, perilaku publik, skema data, atau kompatibilitas tanpa permintaan dan penjelasan dampak.
- Hindari dependency baru, abstraksi prematur, boilerplate, penamaan generik, duplikasi, dead code, fallback yang menutupi error, serta komentar generik.
- Jangan upgrade/downgrade SDK atau dependency, mengubah `pubspec.lock`, maupun konfigurasi platform (`AndroidManifest.xml`, `Info.plist`, Gradle, permission) tanpa persetujuan pengguna.
- Dilarang menulis `if` di dalam `if`, termasuk `if` di dalam blok `else`; gunakan guard clause (early return), gabungkan kondisi, `switch`, atau pisahkan ke method. Rantai `else if` tidak dianggap if bersarang. Larangan ini berlaku pada kode baru atau kode yang diminta untuk diubah; jangan merombak kode lain tanpa persetujuan.
- Jangan menulis komentar di dalam kode, kecuali doc comment (`///`) pada API publik yang perlu dijelaskan.
- Setiap file source code maksimal 300 baris, kecuali file hasil generate. Jika mendekati/melampaui batas, evaluasi pemisahan berdasarkan tanggung jawab, fitur, atau komponen tanpa memecah berlebihan atau membuat file terlalu kecil; file yang melebihi 300 baris wajib punya pengecualian tertulis pada project enterprise, atau alasan yang dijelaskan kepada pengguna pada project tugas. Pemecahan yang mengubah struktur project wajib disetujui pengguna. Jangan edit file hasil generate secara manual (`*.g.dart`, `*.freezed.dart`).
- Dilarang memakai operator `!` dan `dynamic` di luar proses parsing. Pilihan terbatas memakai enum atau sealed class; angka dan string yang berulang menjadi konstanta bernama.
- Dilarang menulis `catch` kosong. Tangkap exception yang spesifik dan tandai future yang tidak ditunggu dengan `unawaited()`.
- Simpan waktu dalam UTC, dan jangan menyimpan nilai uang sebagai `double`.
- Jangan menambahkan TODO tanpa konteks atau tindak lanjut yang jelas.
- Untuk Flutter/Dart, `const` digunakan jika memungkinkan dan tepat; ikuti aturan di `flutter-standards.md`.
- Perbarui dokumentasi yang terkait langsung bersamaan dengan perubahan kode.
- AI tidak boleh menjalankan project, build, atau run lokal tanpa persetujuan eksplisit pengguna; `flutter analyze` selalu dijalankan manual oleh pemilik project. Eksekusi Test Automation maupun operasi Git/penghapusan file wajib persetujuan eksplisit pengguna. Lihat `strict-execution.md`.
- Laporkan perubahan, pemeriksaan yang benar-benar dilakukan, test yang belum dijalankan, pipeline yang belum berjalan, dan risiko tersisa. Jangan mengklaim hasil yang belum dibuktikan.

## Gaya Kode Multi-line

- Satu baris hanya berisi satu statement atau satu deklarasi.
- Semua blok (`if`, `else`, `for`, `while`, `try`, `catch`, function, method, class) ditulis multi-line dan memakai `{}` jika sintaksnya mendukung.
- Object, map, list, parameter, dan argument dengan lebih dari satu item ditulis satu item per baris, memakai trailing comma pada item terakhir jika didukung.
- Method chaining dengan lebih dari satu pemanggilan dipecah per baris.
- Kondisi panjang dan ternary dipecah per baris; ternary bersarang dilarang.
- Beri satu baris kosong antar blok logic tanpa baris kosong berlebihan.
- Terapkan pada kode baru atau kode yang diminta untuk diubah; jangan memformat ulang file lain tanpa persetujuan. Ikuti formatter project.
