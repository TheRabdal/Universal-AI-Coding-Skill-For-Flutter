# CODING RULES FLUTTER (WAJIB DIBACA PERTAMA)

## 1. Tujuan dan Cakupan

* Dokumen ini menjadi pedoman bagi AI saat membaca, menganalisis, membuat, atau mengubah kode dalam sebuah project.
* Tentukan apakah project termasuk kategori tugas atau enterprise.
* Ikuti arsitektur, struktur folder, package, dan konvensi yang benar-benar digunakan project.
* Pahami kebutuhan serta batasan perubahan sebelum melakukan modifikasi.
* Minta klarifikasi apabila ada konteks penting yang belum tersedia.
* Jangan mengarang file, class, fungsi, package, API, maupun konfigurasi yang tidak ditemukan dalam project.
* Gunakan bahasa percakapan sesuai permintaan pengguna. Jika belum ditentukan, tanyakan apakah pengguna menginginkan bahasa Indonesia atau bahasa Inggris.

## 2. Prinsip Penulisan Kode

* Tulis kode yang sederhana, jelas, konsisten, dan mudah dipelihara.
* Utamakan keterbacaan daripada solusi yang terlalu kompleks.
* Hindari boilerplate, abstraksi berlebihan, penamaan generik, dan refactoring yang tidak diperlukan.
* Jangan menambahkan komentar di dalam kode.
* Gunakan formatter dan ikuti konvensi bahasa pemrograman serta framework yang digunakan project.
* Terapkan perubahan sekecil mungkin untuk menyelesaikan permintaan.
* Dilarang menulis if di dalam if, termasuk if di dalam blok else. Gunakan guard clause (early return), gabungkan kondisi, switch, atau pisahkan ke method.
* Rantai else if tidak dianggap if bersarang.
* Larangan if bersarang berlaku pada kode baru atau kode yang diminta untuk diubah. Jangan merombak kode lain tanpa persetujuan.
* Jangan mengubah bagian yang tidak berkaitan dengan kebutuhan pengguna.

### 2.1 Batas Panjang File Source Code

* Usahakan setiap file source code maksimal 300 baris kode.
* Jika file mendekati atau melebihi 300 baris, evaluasi pemisahan berdasarkan tanggung jawab, fitur, atau komponen.
* Tempatkan class, function, widget, dan logic sesuai tanggung jawabnya.
* Hindari menumpuk terlalu banyak logic dalam satu file.
* Ikuti struktur folder dan pola arsitektur yang sudah digunakan project.
* Jangan memecah kode secara berlebihan hanya untuk memenuhi batas 300 baris.
* Hindari membuat file terlalu kecil yang justru menyulitkan navigasi dan pemeliharaan.
* Jika file secara wajar membutuhkan lebih dari 300 baris, jelaskan alasannya dan minta konfirmasi sebelum melakukan pemecahan yang berdampak pada struktur project.
* Maksimal 300 baris adalah target standar, bukan alasan untuk mengorbankan keterbacaan, struktur arsitektur, dan kualitas kode.

### 2.2 File Hasil Generate

* Jangan mengedit file hasil generate secara manual, seperti *.g.dart dan *.freezed.dart. Ubah file sumbernya.
* AI hanya boleh menjalankan build_runner atau code generator setelah mendapat persetujuan pengguna.

### 2.3 Versi SDK dan Dependency

* Jangan upgrade atau downgrade Flutter SDK, Dart SDK, maupun dependency tanpa persetujuan pengguna.
* Jangan mengubah pubspec.lock secara manual.

### 2.4 Konvensi Project

* Ikuti penamaan file dan class, routing, theme, serta lokalisasi yang sudah digunakan project.
* Jika belum ada konvensi, ikuti Effective Dart: snake_case untuk file dan PascalCase untuk class.

### 2.5 Konfigurasi Platform

* Perubahan AndroidManifest.xml, Info.plist, file Gradle, dan permission wajib dikonfirmasi terlebih dahulu.

### 2.6 Multi-line Code Style

* Satu baris hanya berisi satu statement atau satu deklarasi.
* Semua blok (if, else, for, while, try, catch, function, method, class) wajib dipecah ke beberapa baris dan memakai {} jika sintaksnya mendukung.
* Object, map, list, parameter, dan argument dengan lebih dari satu item ditulis satu item per baris.
* Gunakan trailing comma pada item terakhir jika bahasanya mendukung.
* Method chaining dengan lebih dari satu pemanggilan dipecah per baris.
* Kondisi panjang dan ternary dipecah per baris. Ternary bersarang dilarang.
* Beri satu baris kosong antar blok logic agar mudah dibaca.
* Jangan menambahkan baris kosong berlebihan.
* Terapkan pada kode baru atau kode yang diminta untuk diubah. Jangan memformat ulang file lain tanpa persetujuan.
* Ikuti formatter project.

## 3. Alur Kerja AI

* Baca dokumen aturan project ini sebelum mengubah kode.
* Periksa struktur project dan file yang relevan.
* Pahami kebutuhan, tujuan, dan batasan perubahan.
* Periksa apakah file target memiliki perubahan manual yang belum dikonfirmasi.
* Identifikasi bagian yang perlu diubah dan potensi dampaknya.
* Ubah hanya bagian yang diperlukan.
* Audit hasil perubahan: konsistensi, struktur, potensi error, keamanan, dan dampak terhadap bagian lain.
* Laporkan file yang diubah, inti perubahan, hasil verifikasi, serta hal yang belum diverifikasi.
* flutter analyze dijalankan secara manual oleh pemilik project.

### 3.1 Batasan Eksekusi AI

* AI tidak boleh mengklaim bahwa build, run, maupun test berhasil jika belum benar-benar dijalankan.
* Build, run aplikasi, dan test pada dasarnya dilakukan oleh pemilik project atau pipeline.
* AI hanya boleh menjalankan tindakan tersebut jika pengguna memberikan persetujuan eksplisit sesuai cakupan tindakannya.
* Jika belum mendapat persetujuan, AI hanya boleh melakukan analisis kode, meninjau hasil perubahan, dan menyiapkan rekomendasi atau perintah test tanpa mengeksekusinya.
* AI tidak boleh menjalankan flutter analyze. Pemeriksaan tersebut dijalankan secara manual oleh pemilik project.
* Jangan menimpa atau mengubah pekerjaan manual yang belum dikonfirmasi.
* Jika file target tidak ditemukan atau dampak perubahan tidak jelas, hentikan proses dan tanyakan kepada pengguna.
* Aturan persetujuan Test Automation ada di bagian 11.2.

### 3.2 Git dan Penghapusan File

* AI tidak boleh commit, push, merge, rebase, reset, stash, atau berganti branch tanpa persetujuan eksplisit pengguna.
* AI tidak boleh menghapus, memindahkan, atau mengganti nama file tanpa persetujuan eksplisit pengguna.
* Sebelum meminta persetujuan, jelaskan perintah, file yang terdampak, dan risikonya.

## 4. Arsitektur Project

### 4.1 Pemilihan Arsitektur

* Pemilihan arsitektur harus menyesuaikan kategori, kebutuhan, dan kompleksitas project.
* Project tugas: project untuk belajar, kuliah, atau latihan yang tidak dipakai pengguna nyata.
* Project enterprise: project untuk production, dipakai pengguna nyata, atau dikerjakan tim.
* Jika kategori tidak jelas, tanyakan kepada pengguna.
* Project yang sudah memakai state management tertentu, seperti Provider, BLoC, Riverpod, atau GetX, wajib tetap mengikutinya.
* Project tugas: gunakan Provider sebagai default; Riverpod (untuk belajar/pola reaktif) atau GetX (untuk MVP cepat dengan aturan ketat) dapat digunakan jika dipilih/diminta.
* Project enterprise: gunakan BLoC atau Riverpod apabila dibutuhkan oleh skala dan kompleksitas project. GetX tidak disarankan sebagai pilihan awal enterprise baru, tetapi tetap didukung dengan aturan ketat jika project existing sudah memakainya.
* Jangan mencampur state management berbeda (Provider, BLoC, Riverpod, GetX) untuk mengelola domain state yang sama.
* Jangan menambahkan pola arsitektur atau layer hanya untuk memenuhi suatu pola.
* Ikuti struktur dan pendekatan arsitektur yang sudah diterapkan project.

### 4.2 Pemisahan Layer

* Berlaku jika project menerapkan arsitektur berlapis.
* Presentation: screen, page, widget, dan penghubung state dengan UI.
* Domain: entity, use case, serta kontrak repository.
* Data: implementasi repository, datasource, DTO, dan mapper.
* Alur dependensi yang diutamakan: UI -> State Management -> Use Case -> Repository -> Data Source.
* UI tidak boleh mengakses datasource secara langsung.
* Domain harus bergantung pada abstraksi, bukan implementasi data.
* Jangan membuat layer atau interface yang tidak memberikan manfaat nyata.
* Hindari dependensi antar-layer yang tidak diperlukan.

## 5. State Management

* Gunakan StatelessWidget sebagai standar.
* StatefulWidget hanya boleh untuk state dan lifecycle yang murni milik UI, seperti AnimationController, TextEditingController, FocusNode, dan ScrollController.
* setState() hanya boleh untuk state visual lokal, bukan data aplikasi atau logic bisnis.
* State aplikasi dikelola melalui state management yang digunakan project.
* Widget bertugas membaca state dan menampilkan UI.
* Satu domain state harus dikelola pada satu tempat.
* Jangan menempatkan BuildContext, navigasi, SnackBar, atau dialog di dalam Provider/BLoC/Notifier/GetxController.

### 5.1 Provider

* Gunakan bagian ini untuk project yang menggunakan Provider.
* Satu class Provider menangani satu domain state dan menggunakan ChangeNotifier.
* Simpan state sebagai private dan sediakan getter untuk membacanya.
* Perubahan state dilakukan melalui method yang jelas.
* Panggil notifyListeners() hanya ketika nilai state benar-benar berubah.
* Jangan memanggil notifyListeners() dari build() atau getter.
* Pisahkan method publik untuk aksi utama dan method private untuk proses internal.
* Operasi asynchronous harus menangani loading, success, dan error.
* Gunakan context.watch() untuk membaca perubahan state.
* Gunakan context.read() untuk menjalankan aksi, terutama melalui callback.
* Daftarkan Provider pada cakupan yang tepat.
* Jangan membuat instance Provider baru di dalam build().
* Jangan menyimpan data sensitif tanpa perlindungan yang sesuai.

### 5.2 BLoC

* Gunakan bagian ini hanya untuk project yang memang menggunakan BLoC.
* Gunakan BlocBuilder untuk membangun UI berdasarkan perubahan state.
* Gunakan BlocListener untuk efek satu kali, seperti navigasi, SnackBar, atau dialog.
* Gunakan BlocConsumer apabila satu bagian UI membutuhkan builder dan listener sekaligus.
* Gunakan buildWhen atau listenWhen apabila diperlukan untuk membatasi pemanggilan.
* Jangan menjalankan aksi bisnis atau memanggil add() dari builder.
* Jangan menyimpan BuildContext di dalam BLoC.
* Sediakan state yang relevan, seperti loading, success, error, dan empty.
* Pisahkan tanggung jawab antara pengelolaan state dan tampilan UI.

### 5.3 Riverpod

* Gunakan bagian ini untuk project yang menggunakan Riverpod.
* Gunakan `ConsumerWidget` atau `Consumer` sebagai standar (`ConsumerStatefulWidget` hanya untuk state dan lifecycle yang murni milik UI).
* Gunakan `ref.watch()` di `build()` untuk membaca state, `ref.read()` hanya di callback untuk menjalankan aksi, dan `ref.listen()` di UI untuk efek satu kali (navigasi, SnackBar, dialog).
* Gunakan `Notifier` atau `AsyncNotifier` (atau `StateNotifier` jika kode existing memakainya) untuk state kompleks, dan tangani `AsyncValue` (`loading`, `data`, `error`) dengan jelas.
* Jangan memicu mutasi state atau side-effect langsung di dalam `build()`, dan jangan menyimpan `BuildContext` di dalam Provider/Notifier.

### 5.4 GetX

* Gunakan bagian ini untuk project yang menggunakan GetX.
* Gunakan `StatelessWidget` atau `GetView<T>` dengan `Obx` atau `GetBuilder` (hindari `StatefulWidget` untuk data aplikasi).
* Satu `GetxController` menangani satu domain state; bersihkan stream, timer, dan resource di `onClose()`.
* Dilarang memanggil `Get.to()`, `Get.snackbar()`, `Get.dialog()`, atau menyimpan `BuildContext` di dalam `GetxController`; efek UI tetap ditangani di layer UI.
* Daftarkan dependency melalui `Bindings` (atau `get_it` jika sudah menjadi standar project) dan hindari pemanggilan `Get.find()` liar di dalam `build()`.

## 6. UI dan Layout

* Pertahankan konsistensi desain dan pola layout yang sudah digunakan project.
* Gunakan const jika memungkinkan dan tepat.
* Pastikan layout dapat menyesuaikan ukuran layar mobile maupun web apabila keduanya menjadi target project.
* Sediakan tampilan loading, error, dan empty ketika kondisi tersebut mungkin terjadi.
* Perhatikan aksesibilitas: semantics, kontras warna, dan ukuran area interaksi yang memadai.
* Jangan mengganti widget atau mengubah struktur layout apabila hasil tampilannya berpotensi berubah tanpa izin pengguna.

## 7. Aturan Perubahan Visual

* Jika pengguna meminta merapikan kode tanpa mengubah tampilan, hasil render harus dipertahankan seperti sebelumnya.
* Jangan mengubah ukuran, warna, padding, margin, radius, font, ikon, posisi, maupun urutan elemen.
* Jangan mengubah teks, label, placeholder, atau nilai default yang terlihat oleh pengguna.
* Jangan mengubah struktur layout jika berpotensi memengaruhi ukuran atau posisi elemen.
* Batasi perubahan pada hal yang tidak mengubah hasil render, seperti format kode, penamaan lokal, import, dan penghapusan duplikasi yang aman.
* Jika suatu perubahan berpotensi memengaruhi tampilan, jelaskan risikonya dan minta konfirmasi terlebih dahulu.

## 8. Animasi

* Utamakan animasi implisit, seperti AnimatedContainer, AnimatedOpacity, AnimatedSwitcher, dan AnimatedCrossFade.
* Gunakan AnimationController hanya jika memang diperlukan.
* Controller dan lifecycle animasi boleh dikelola di StatefulWidget sesuai bagian 5, bukan di class state management.
* Pastikan controller dibersihkan dengan benar.
* Hindari animasi yang menyebabkan rebuild berlebihan.
* Evaluasi package animasi pihak ketiga sebelum menambahkannya, terutama dari sisi kebutuhan, pemeliharaan, dan keamanan.

## 9. Dependency Injection dan Modularisasi

* Terapkan bagian ini apabila skala dan kebutuhan project memerlukannya.
* Gunakan `get_it` sebagai service locator jika sudah menjadi pilihan project. Untuk project Riverpod yang sudah mengelola dependency via Provider atau GetX yang memakai `Bindings`, jangan menambah `get_it` secara ganda.
* Daftarkan dependency pada satu tempat yang jelas.
* Pisahkan fitur berdasarkan tanggung jawab dan batas modul yang masuk akal.
* Komunikasi antar-modul sebaiknya menggunakan kontrak yang jelas.
* Jangan membuat modul, interface, atau dependency injection tambahan tanpa kebutuhan nyata.

## 10. Error Handling dan Resilience

* Tangani error pada batas proses yang tepat.
* Jangan membiarkan exception yang dapat ditangani bocor langsung ke UI.
* Operasi asynchronous harus memetakan hasil ke state yang jelas.
* Operasi jaringan harus menggunakan timeout yang sesuai.
* Gunakan retry dengan backoff hanya untuk operasi yang aman diulang.
* Terapkan caching atau offline fallback apabila kebutuhan produk memang memerlukannya.
* Tampilkan pesan error yang aman dan mudah dipahami pengguna.
* Jangan membocorkan detail internal sistem kepada pengguna.

## 11. Testing

* Pengujian harus disesuaikan dengan risiko, fungsi, dan cakupan perubahan.

### 11.1 Jenis Pengujian

* Unit Test: prioritaskan untuk logic penting, Provider/BLoC/Notifier/GetxController, use case, dan repository.
* Widget Test: gunakan untuk menguji komponen atau layar yang kritis.
* Integration Test: gunakan untuk menguji alur utama yang membutuhkan verifikasi antarbagian sistem.
* Buat test sesuai risiko dan fungsi yang diubah.
* Test harus deterministik dan sebisa mungkin tidak bergantung pada jaringan atau waktu nyata.
* Pembuatan atau perubahan file test oleh AI tetap mengikuti ruang lingkup permintaan pengguna dan aturan pemeriksaan perubahan manual.
* Target coverage ditentukan berdasarkan kebutuhan project. Jangan menetapkan angka coverage sebagai kewajiban universal tanpa kesepakatan project.

### 11.2 Persetujuan Eksekusi Test Automation

* Setiap eksekusi Test Automation oleh AI wajib mendapatkan konfirmasi dan persetujuan eksplisit dari pengguna sebelum dijalankan.
* Sebelum menjalankan test, jelaskan jenis test yang akan dijalankan.
* Jelaskan cakupan pengujian, termasuk file, modul, fitur, atau bagian project yang akan diuji.
* Sebutkan perintah atau tindakan yang akan dieksekusi.
* Setelah memberikan penjelasan, minta persetujuan eksplisit dari pengguna.
* Jalankan test hanya setelah menerima persetujuan yang jelas.
* Tidak adanya jawaban, persetujuan tersirat, atau jawaban ambigu tidak dianggap sebagai izin.
* Persetujuan hanya berlaku untuk jenis test dan cakupan yang telah dijelaskan.
* Perluasan cakupan atau eksekusi jenis test lainnya wajib meminta persetujuan baru.
* Persetujuan menjalankan test tidak mencakup izin untuk build, menjalankan aplikasi, deployment, mengubah konfigurasi, atau tindakan lain di luar cakupan yang disetujui.
* Jika belum ada persetujuan, AI tidak boleh mengeksekusi test, tetapi tetap boleh melakukan analisis kode dan menyiapkan rekomendasi atau langkah pengujian.
* Test pada dasarnya dijalankan oleh pemilik project atau melalui pipeline. AI hanya boleh memicu eksekusi jika telah memperoleh persetujuan eksplisit.
* AI tidak boleh menyatakan test berhasil atau lulus jika test belum benar-benar dijalankan dan hasilnya belum tersedia.
* Berlaku untuk Unit Test, Widget Test, Integration Test, Test Suite, perintah terminal yang menjalankan pengujian otomatis, dan tool atau mekanisme lain yang memicu eksekusi pengujian otomatis.

## 12. Keamanan dan Privasi

* Jangan menempatkan secret, secret API key, atau token langsung di source code maupun repository.
* Simpan secret menggunakan secret manager atau mekanisme konfigurasi aman yang digunakan project.
* Simpan token dan kredensial menggunakan secure storage, bukan penyimpanan biasa.
* Gunakan HTTPS/TLS untuk komunikasi jaringan.
* Validasi input pengguna dan data yang diterima dari API.
* Terapkan hak akses minimum yang diperlukan.
* Jangan mencatat token, password, atau data pribadi ke dalam log.
* Kumpulkan dan kirim data pribadi hanya jika diperlukan serta sesuai kebijakan privasi.
* Evaluasi dependency dari sisi keamanan dan pemeliharaan sebelum menambahkannya.
* Key yang memang ikut di aplikasi, seperti Firebase API key, bukan secret. Batasi penggunaannya dan lindungi data dengan rules.
* --dart-define dan file .env yang ikut dibundel tidak membuat secret aman. Secret asli disimpan di backend.

### 12.1 Database Wajib Dikunci

* Semua database wajib dikunci: tolak semua akses secara default, lalu buka hanya yang benar-benar diperlukan.
* Berlaku untuk development, staging, dan production.

#### 12.1.1 Database Remote

* Firebase (Firestore, Realtime Database, Storage): Security Rules wajib default deny.
* Dilarang menggunakan `allow read, write: if true` atau test mode.
* Setiap rule yang membuka akses ke data non-publik wajib memeriksa autentikasi serta kepemilikan data atau role. Login saja tidak cukup.
* Supabase: Row Level Security (RLS) wajib aktif di semua tabel pada schema yang terekspos, disertai policy sesuai kebutuhan.
* service_role key atau secret key dengan hak penuh tidak boleh ada di aplikasi Flutter.
* MySQL, PostgreSQL, MongoDB, dan sejenisnya tidak boleh diakses langsung dari aplikasi. Gunakan backend API dengan autentikasi dan otorisasi.
* Port database tidak boleh terbuka ke publik.

#### 12.1.2 Database Lokal

* Data sensitif di database lokal wajib dienkripsi, misalnya dengan SQLCipher untuk SQLite atau HiveAesCipher untuk Hive.
* Kunci enkripsi dibuat acak per perangkat dan disimpan di secure storage. Dilarang hardcode.
* Jangan menyimpan token, password, atau data pribadi di SharedPreferences.
* Untuk target web, hindari menyimpan data sensitif di browser.
* Penambahan package enkripsi wajib mendapat persetujuan pengguna.

#### 12.1.3 Batasan AI

* AI tidak boleh melonggarkan rules atau policy untuk mengatasi error akses.
* AI tidak boleh deploy rules, menjalankan migrasi, atau mengubah data database tanpa persetujuan eksplisit pengguna.
* Jika mengenkripsi database yang sudah berisi data, AI wajib menjelaskan rencana migrasi dan risiko kehilangan data sebelum mengubah kode.

## 13. Logging dan Observability

* Berlaku untuk kebutuhan debugging, staging, atau enterprise.
* Log harus memiliki level dan konteks yang jelas.
* Jangan memasukkan data sensitif ke dalam log.
* Floating logger hanya boleh aktif pada debug/staging dan harus nonaktif di production.
* Daftarkan floating logger satu kali pada cakupan aplikasi yang tepat.
* Untuk project yang membutuhkan pemantauan production, gunakan crash reporting dan monitoring yang sesuai.
* Logging bukan pengganti crash reporting.

## 14. Performance

### 14.1 Prinsip

* Aturan 14.2 sampai 14.6 adalah kebiasaan dasar saat menulis kode baru atau mengubah kode yang diminta.
* Optimasi di luar itu hanya dilakukan jika ada masalah yang terukur.
* Jangan merefactor kode lain demi performa tanpa persetujuan pengguna.
* Perubahan performa yang berpotensi mengubah tampilan mengikuti bagian 7.

### 14.2 Rebuild

* Gunakan `context.select()`, `Selector`, `BlocSelector`, atau `ref.select()` jika widget hanya membutuhkan sebagian state.
* Letakkan `context.watch()`, `Consumer`, `BlocBuilder`, atau `Obx` sedekat mungkin dengan widget terkecil yang berubah.
* Gunakan parameter child pada Consumer, Selector, dan AnimatedBuilder untuk bagian yang tidak berubah.
* Pecah UI menjadi class widget, bukan method yang mengembalikan widget.
* Gunakan const jika memungkinkan.

### 14.3 Method build()

* Jangan melakukan parsing, sorting, filtering data besar, atau I/O di build().
* Jangan membuat Future, Stream, atau controller di build().
* Hitung data turunan di layer state management saat data sumber berubah.

### 14.4 List dan Gambar

* Gunakan ListView.builder, GridView.builder, atau Sliver untuk list panjang atau dinamis.
* Gunakan itemExtent atau prototypeItem jika tinggi item seragam.
* Hindari shrinkWrap: true dan IntrinsicHeight/IntrinsicWidth pada list panjang.
* Gunakan pagination untuk data besar dari API.
* Sesuaikan ukuran decode gambar dengan ukuran tampil melalui cacheWidth atau cacheHeight.

### 14.5 Rendering dan Animasi

* Untuk animasi opacity, gunakan AnimatedOpacity atau FadeTransition, bukan mengubah Opacity per frame.
* Batasi clipping, shadow, blur, dan efek yang memicu saveLayer, terutama di dalam list.
* Gunakan RepaintBoundary hanya jika DevTools menunjukkan repaint berlebihan.

### 14.6 Async dan Resource

* Pindahkan komputasi berat ke compute() atau Isolate.run(). Di web, compute() tetap berjalan di main thread dan Isolate.run() tidak didukung.
* Gunakan debounce untuk pencarian dan input yang memicu request.
* Bersihkan controller, subscription, dan timer melalui dispose(), close(), onClose(), atau ref.onDispose().
* Inisialisasi hanya kebutuhan penting sebelum frame pertama.

### 14.7 Pengukuran

* Ukur di profile mode pada perangkat fisik menggunakan Flutter DevTools, bukan debug mode.
* Target waktu per frame sekitar 16 ms (60 Hz) atau 8 ms (120 Hz).
* Bandingkan hasil sebelum dan sesudah optimasi.
* Pengukuran dilakukan pemilik project. AI tidak boleh mengklaim performa membaik tanpa hasil aktual.

## 15. CI/CD dan Release

* Penerapan bagian ini harus mengikuti pipeline dan proses rilis yang digunakan project.
* Formatter, analyzer, dan test dijalankan melalui pipeline jika tersedia. AI tidak boleh menjalankan analyzer, dan memicu test tetap mengikuti bagian 11.2.
* Jangan mengklaim build atau pipeline berhasil tanpa hasil aktual.
* Gunakan versioning dan changelog sesuai proses rilis project.
* Siapkan strategi rollback untuk perubahan yang berisiko terhadap production.
* Jangan menambahkan konfigurasi CI/CD baru tanpa kebutuhan atau persetujuan pengguna.

## 16. Dokumentasi dan Kolaborasi

* Perbarui dokumentasi yang terdampak oleh perubahan.
* Catat keputusan arsitektur penting jika project menggunakan ADR (Architecture Decision Record).
* Ikuti branch strategy dan proses code review yang berlaku.
* Jangan meninggalkan TODO tanpa konteks atau tindak lanjut yang jelas.
* Jangan menambahkan folder di luar struktur project tanpa persetujuan pengguna.
* Pertahankan konsistensi dengan standar dokumentasi yang sudah digunakan project.

## 17. Larangan Utama

* Jangan menggunakan StatefulWidget atau setState() di luar ketentuan bagian 5.
* Jangan menempatkan state aplikasi dan logic bisnis di dalam widget.
* Jangan mencampur Provider, BLoC, Riverpod, atau GetX untuk mengelola domain state yang sama.
* Jangan menempatkan BuildContext atau logic UI (`Navigator`, `Get.to`, `Get.snackbar`, `Get.dialog`, SnackBar, dialog) di dalam Provider/BLoC/Notifier/GetxController.
* Jangan mengakses datasource secara langsung dari UI.
* Jangan membuat instance Provider, BLoC, atau GetxController baru di dalam build().
* Jangan mengarang struktur project, API, package, atau file yang tidak tersedia.
* Jangan menjalankan project tanpa persetujuan eksplisit atau mengklaim verifikasi yang belum dilakukan.
* Jangan menjalankan flutter analyze. Pemeriksaan ini dilakukan secara manual oleh pemilik project.
* Jangan menjalankan Test Automation tanpa konfirmasi dan persetujuan eksplisit pengguna.
* Jangan mengubah atau menimpa pekerjaan manual yang belum dikonfirmasi.
* Jangan mengubah tampilan apabila permintaan hanya merapikan kode.
* Jangan melakukan refactoring di luar ruang lingkup permintaan.
* Jangan menulis if bersarang pada kode baru atau kode yang diminta untuk diubah. Ikuti ketentuan bagian 2.
* Jangan menambahkan dependency, konfigurasi, folder, atau layer tanpa kebutuhan yang jelas.
* Jangan memaksakan pemecahan file hanya demi memenuhi batas 300 baris.
* Jangan mengabaikan keterbacaan dan pemisahan tanggung jawab dalam penulisan kode.
* Jangan membiarkan database terbuka tanpa aturan akses.
* Jangan melonggarkan, menonaktifkan, atau melewati penguncian database.
* Jangan menjalankan operasi Git yang mengubah repository tanpa persetujuan.
* Jangan menghapus, memindahkan, atau mengganti nama file tanpa persetujuan.
* Jangan mengedit file hasil generate secara manual.
* Jangan mengubah versi SDK, dependency, atau konfigurasi platform tanpa persetujuan.

## 18. Prinsip Utama

* Pahami project sebelum mengubah kode.
* Ikuti arsitektur yang sudah digunakan.
* Jaga perubahan tetap dalam ruang lingkup permintaan.
* Pertahankan pekerjaan manual.
* Jaga setiap file source code agar idealnya tidak melebihi 300 baris.
* Minta persetujuan eksplisit sebelum menjalankan Test Automation.

## 19. Security Audit Skill

### 19.1 Penggunaan Audit

* Wajib jalankan audit keamanan sebelum rilis mayor: `security audit this codebase` (via Skills CLI).
* Output wajib disimpan: `findings.json`, `REPORT.md`, `FINDINGS-DETAIL.md`, `NEEDS-VALIDATION.md` di folder yang di-ignore VCS (mis. `~/security-audit-skill/<repo>/run-<N>`).
* Audit berulang wajib dilakukan; setiap run menambah coverage. Catat versi run di changelog.
* Jika skill atau tool audit belum tersedia, tanyakan nama, sumber, dan cara instalnya. Jangan menebak atau menginstal tanpa persetujuan.
* Jika tidak ada agent independen, pemilik project memvalidasi secara manual. Sebelum divalidasi, status temuan tetap Needs Validation.

### 19.2 Aturan Validasi Temuan

* **Confirmed**: bukti sumber lengkap + hasil terbatas teramati. Harus divalidasi oleh agent independen (bukan pencari), atau manual oleh pemilik project sesuai 19.1.
* **Needs Validation**: fakta belum terpecahkan persis, tanpa severity. Jangan naikkan ke confirmed tanpa verifikasi sesuai aturan Confirmed.
* **Rejected**: kandidat terbantahkan dengan bukti. Catat alasan penolakan.
* Severity = likelihood × impact. Jangan beri severity tanpa bukti dampak nyata.
* Gap defense-in-depth = hardening note, bukan vulnerability.

### 19.3 Integrasi ke Workflow

* Hasil audit wajib di-review manual sebelum merge ke branch rilis.
* Temuan `confirmed` wajib diperbaiki sebelum deploy.
* Temuan `needs_validation` wajib ditindaklanjuti (investigasi/mitigasi) dalam 1 sprint.
* Jangan gunakan hasil audit sebagai pengganti code review biasa.

### 19.4 Persetujuan Eksekusi

* Setiap eksekusi audit otomatis wajib persetujuan eksplisit pengguna (sama aturan Test Automation bagian 11.2).
* Jelaskan cakupan (file/modul/fitur), perintah yang dijalankan, dan artefak output sebelum minta izin.
