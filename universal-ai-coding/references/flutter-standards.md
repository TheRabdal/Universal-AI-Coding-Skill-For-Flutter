# Standar Flutter dan Dart

Berlaku wajib untuk project Flutter/Dart. Baca aturan master `rules.mjs` sebelum perubahan; jika ada aturan project yang lebih ketat, ikuti aturan tersebut. Jangan melemahkan larangan di bawah berdasarkan preferensi pribadi.

## Konteks dan state

- Sebelum coding, tentukan apakah project termasuk kategori tugas (belajar/kuliah/latihan) atau enterprise (production/dipakai pengguna nyata/tim). Jika tidak jelas, tanyakan kepada pengguna.
- Gunakan `StatelessWidget` sebagai standar. `StatefulWidget` hanya boleh untuk state dan lifecycle yang murni milik UI (`AnimationController`, `TextEditingController`, `FocusNode`, `ScrollController`); `setState()` hanya untuk state visual lokal, bukan data aplikasi atau business logic.
- Project tugas menggunakan Provider sebagai default (atau Riverpod/GetX jika dipilih); project enterprise menggunakan BLoC atau Riverpod apabila dibutuhkan oleh skala dan kompleksitas project. GetX tidak disarankan sebagai pilihan awal enterprise baru, tetapi tetap didukung dengan aturan ketat jika project existing sudah memakainya. Jangan mencampur state management berbeda pada domain state yang sama.
- Satu domain state dikelola satu state management; jangan menambah state management lain ke domain yang sudah dikelola.
- Project yang sudah memakai state management tertentu wajib tetap mengikutinya.
- Widget hanya menampilkan state dan meneruskan aksi; jangan letakkan business logic atau lifecycle widget di dalam widget.
- State harus private dan diakses lewat getter. Perubahan state dilakukan lewat method yang jelas dan `notifyListeners()` atau `emit`.
- Provider/BLoC/Notifier/GetxController tidak boleh menyimpan `BuildContext` atau menjalankan navigasi, dialog, dan SnackBar (`Navigator`, `Get.to`, `Get.snackbar`, `Get.dialog`).
- State milik satu halaman dibersihkan bersama halamannya, dan semua state milik pengguna dikosongkan saat logout. Jangan mengubah state setelah dibersihkan.
- Jika permintaan data dikirim berulang, hanya hasil permintaan terakhir yang boleh mengubah state.
- Setelah `await`, periksa `mounted` atau `context.mounted` sebelum memakai `BuildContext`.
- Jangan panggil `notifyListeners()` saat state tidak berubah, di `build()`, atau di getter.

## Provider

- Satu class Provider mengelola satu domain state dan wajib `extends ChangeNotifier`. Ikuti struktur folder dan penamaan project; jika belum ada konvensi, gunakan file `snake_case` serta class `PascalCase`.
- Method perubahan state bersifat public dan bernama jelas; helper bersifat private. Satu method memiliki satu tanggung jawab.
- Method async wajib memakai `try/catch`, memetakan error, dan mengelola state loading/error/success dengan jelas.
- UI menggunakan `context.watch<T>()` untuk membaca state dan `context.read<T>()` untuk aksi. Gunakan `read` di callback; jangan gunakan `watch` di callback.
- Daftarkan Provider di atas widget yang memakainya, bukan di subtree yang terus di-rebuild. Jangan buat instance Provider baru di `build()`.
- Jangan menyimpan data sensitif tanpa pengamanan.
- Prioritaskan unit test untuk method utama Provider sesuai risiko dan cakupan perubahan.

## BLoC

- BLoC umumnya digunakan untuk project enterprise atau bahan belajar; ikuti state management yang sudah dipakai project dan jangan memaksakan BLoC pada project tugas.
- Gunakan `BlocBuilder` untuk UI state, `BlocListener` untuk aksi sekali jalan, dan `BlocConsumer` hanya jika keduanya diperlukan. Gunakan `buildWhen`/`listenWhen` bila tepat.
- Jangan letakkan `add()` atau business logic di builder/listener dan jangan simpan `BuildContext` di BLoC.
- UI harus menangani loading, success, error, dan empty state.
- Prioritaskan test BLoC dan perilaku builder/listener/consumer yang digunakan sesuai risiko perubahan.

## Riverpod

- Gunakan `ConsumerWidget` atau `Consumer` sebagai standar (`ConsumerStatefulWidget` hanya untuk state dan lifecycle murni UI).
- `ref.watch()` hanya di `build()` untuk membaca state; `ref.read()` hanya di callback aksi; `ref.listen()` di UI untuk efek sekali jalan (navigasi, SnackBar, dialog).
- Gunakan `Notifier` atau `AsyncNotifier` (atau `StateNotifier` jika kode existing memakainya) dan tangani `AsyncValue` (`loading`, `data`, `error`). Jangan memicu mutasi state langsung di `build()` atau menyimpan `BuildContext` di Provider/Notifier.

## GetX

- Gunakan `StatelessWidget` atau `GetView<T>` dengan `Obx` atau `GetBuilder` (hindari `StatefulWidget` untuk data aplikasi).
- Satu `GetxController` untuk satu domain state; bersihkan stream, timer, dan resource di `onClose()`.
- Dilarang memanggil `Get.to()`, `Get.snackbar()`, `Get.dialog()`, atau menyimpan `BuildContext` di dalam `GetxController`.
- Daftarkan dependency melalui `Bindings` (atau `get_it` jika sudah standar project—jangan dobel) dan hindari `Get.find()` liar di dalam `build()`.

## Arsitektur, DI, dan animasi

- Terapkan arsitektur pada `architecture.md` (presentation, domain, data; alur `UI -> State Management -> Repository -> Data Source`, dengan Use Case hanya bila logic kompleks/berulang atau diwajibkan project) bila project menerapkan arsitektur berlapis. Jangan membuat layer atau interface yang tidak memberikan manfaat nyata.
- Gunakan `get_it` sebagai service locator jika sudah menjadi pilihan project atau dibutuhkan skalanya (hindari double DI jika dependency sudah dikelola Riverpod Provider atau GetX `Bindings`).
- Prioritaskan animasi implisit (`AnimatedContainer`, `AnimatedOpacity`, `AnimatedSwitcher`, `AnimatedCrossFade`). Jika `AnimationController` dibutuhkan, kelola di `StatefulWidget` (bukan di Provider/BLoC) dan pastikan controller dibersihkan melalui `dispose()`.
- Package animasi pihak ketiga hanya boleh digunakan setelah evaluasi kebutuhan, pemeliharaan, dan keamanan.
- Animasi tidak boleh menyebabkan rebuild berlebihan.

## UI, kualitas, dan performance

- Pertahankan konsistensi desain dan pola layout project; gunakan `const` jika memungkinkan dan tepat.
- Layout harus responsif untuk mobile dan web apabila keduanya menjadi target project. Sediakan state loading, error, dan empty ketika kondisi tersebut mungkin terjadi.
- Penuhi aksesibilitas: semantics, ukuran tap minimum, dan kontras warna memadai. Siapkan internasionalisasi (`intl`) jika dibutuhkan project.
- Gunakan `context.select()`, `Selector`, `BlocSelector`, atau `ref.select()` jika widget hanya butuh sebagian state; letakkan `context.watch()`, `Consumer`, `BlocBuilder`, atau `Obx` sedekat mungkin dengan widget terkecil yang berubah; pecah UI menjadi class widget dan gunakan `ListView.builder`/`itemExtent` untuk list panjang.
- Warna, gaya teks, radius, jarak, dan breakpoint diambil dari theme atau konstanta desain project.
- Form divalidasi sebelum dikirim, tombol kirim dinonaktifkan selama proses, dan isian tidak hilang saat gagal. Aksi permanen wajib meminta konfirmasi.
- AI tidak boleh menjalankan `flutter analyze`; pemeriksaan tersebut dijalankan manual oleh pemilik project.
- Jangan menambahkan komentar di dalam kode, kecuali doc comment (`///`) pada API publik yang perlu dijelaskan.
- Setiap file source code maksimal 300 baris (kecuali file hasil generate) tanpa pemecahan berlebihan; pengecualian mengikuti bagian 2.1 aturan master.
- Tulis kode multi-line sesuai `coding-standards.md`: satu statement atau deklarasi per baris, blok memakai `{}`, object/list/parameter/argument multi-item satu per baris, tanpa ternary bersarang.
- Jangan menulis `if` bersarang (termasuk di dalam blok `else`); gunakan guard clause, gabungkan kondisi, `switch`, atau pisahkan ke method. Rantai `else if` tidak dianggap if bersarang.

## Testing dan ketahanan

- Sesuaikan pengujian dengan risiko, fungsi, dan cakupan perubahan (unit test untuk logic penting/Provider/BLoC/usecase/repository, widget test untuk komponen/layar kritis, integration test untuk alur utama).
- Target coverage project enterprise mengikuti bagian 24 aturan master; untuk project tugas, sesuaikan dengan kebutuhan. Test harus deterministik dan sebisa mungkin tidak bergantung pada waktu/jaringan nyata.
- Eksekusi Test Automation oleh AI wajib mendapatkan konfirmasi dan persetujuan eksplisit dari pengguna (setelah menjelaskan jenis, cakupan, dan perintah) sebelum dijalankan.
- Tangani error pada batas proses yang tepat dan jangan biarkan exception bocor ke UI; tampilkan pesan error yang aman dan mudah dipahami tanpa membocorkan detail internal; operasi jaringan wajib memiliki timeout, retry dengan backoff hanya untuk operasi aman diulang, serta caching/offline fallback bila dibutuhkan produk.

## Logger, observability, dan proses rilis

- Jika floating logger digunakan, aktif hanya di debug/staging, nonaktif di production, satu instance di cakupan aplikasi yang tepat. Pisahkan lewat build/environment, bukan role: jangan membukanya di production untuk role apa pun, termasuk superadmin. Log harus memiliki level dan konteks jelas tanpa data sensitif (token, password, data pribadi).
- Untuk project yang membutuhkan pemantauan production, gunakan crash reporting dan monitoring yang sesuai (Crashlytics untuk mobile berbasis Firebase; Sentry jika juga berjalan di web, satu Sentry untuk keduanya bila belum ada crash reporting); logging bukan pengganti crash reporting. Error tidak terduga yang ditangkap `try-catch` wajib dilaporkan manual beserta stack trace.
- Untuk aplikasi yang hanya berjalan di web, gunakan DevTools browser saat development; floating logger tidak wajib.
- Ikuti pipeline, versioning, changelog, dan rollback strategy project. AI tidak boleh menjalankan project, build, atau run lokal tanpa persetujuan eksplisit pengguna; `flutter analyze` selalu dijalankan manual oleh pemilik project. Lihat `strict-execution.md`.

## Keamanan dan perubahan visual

- Terapkan ketentuan keamanan serta privasi di `security-audit.md`.
- Saat diminta hanya merapikan kode, pertahankan render UI: jangan mengubah ukuran, warna, spacing, teks, ikon, urutan, maupun struktur yang memengaruhi tampilan.
- Jika refactor mungkin mengubah visual, berhenti dan minta konfirmasi. Jangan melakukan Extract Widget otomatis; lihat `refactoring.md`.
