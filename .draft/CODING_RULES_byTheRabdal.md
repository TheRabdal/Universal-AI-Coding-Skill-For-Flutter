# CODING RULES

## 1. Tujuan dan Cakupan

Dokumen ini menjadi pedoman bagi AI saat membaca, menganalisis, membuat, atau mengubah kode dalam sebuah project.

Sebelum mulai bekerja, AI wajib:

- Menentukan apakah project termasuk kategori tugas atau enterprise.
- Mengikuti arsitektur, struktur folder, package, dan konvensi yang benar-benar digunakan oleh project.
- Memahami kebutuhan serta batasan perubahan sebelum melakukan modifikasi.
- Meminta klarifikasi apabila terdapat konteks penting yang belum tersedia.
- Tidak mengarang file, class, fungsi, package, API, maupun konfigurasi yang tidak ditemukan dalam project.
- Menggunakan bahasa percakapan sesuai permintaan pengguna. Jika belum ditentukan, tanyakan apakah pengguna menginginkan bahasa Indonesia atau bahasa Inggris.

## 2. Prinsip Penulisan Kode

- Tulis kode yang sederhana, jelas, konsisten, dan mudah dipelihara.
- Utamakan keterbacaan daripada solusi yang terlalu kompleks.
- Hindari boilerplate, abstraksi berlebihan, penamaan generik, dan refactoring yang tidak diperlukan.
- Jangan menambahkan komentar di dalam kode.
- Gunakan formatter dan ikuti konvensi bahasa pemrograman serta framework yang digunakan project.
- Terapkan perubahan sekecil mungkin untuk menyelesaikan permintaan.
- Jangan mengubah bagian yang tidak berkaitan dengan kebutuhan pengguna.

## 3. Alur Kerja AI

AI wajib mengikuti alur kerja berikut sebelum dan selama melakukan perubahan:

1. Baca dokumen aturan project ini sebelum mengubah kode.
2. Periksa struktur project dan file yang relevan.
3. Pahami kebutuhan, tujuan, dan batasan perubahan.
4. Periksa apakah file target memiliki perubahan manual yang belum dikonfirmasi.
5. Identifikasi bagian yang perlu diubah dan potensi dampaknya.
6. Ubah hanya bagian yang diperlukan.
7. Audit hasil perubahan, meliputi konsistensi, struktur, potensi error, keamanan, dan dampak terhadap bagian lain.
8. Laporkan file yang diubah, inti perubahan, hasil verifikasi, serta hal yang belum diverifikasi.
9. Saya mau flutter analyze itu harus di jalankan secara manual.

### 3.1 Batasan Eksekusi AI

- AI tidak boleh menjalankan project atau mengklaim bahwa build, run, maupun test berhasil jika tindakan tersebut belum benar-benar dijalankan.
- Build, run aplikasi, dan test pada dasarnya dilakukan oleh pemilik project atau pipeline.
- AI hanya boleh menjalankan tindakan tersebut jika pengguna memberikan persetujuan eksplisit sesuai cakupan tindakannya.
- Sebelum menjalankan Test Automation, AI wajib menjelaskan jenis test, cakupan pengujian, dan perintah atau tindakan yang akan dijalankan.
- AI wajib meminta konfirmasi dan persetujuan eksplisit dari pengguna sebelum menjalankan Test Automation.
- Tidak adanya jawaban, persetujuan tersirat, atau jawaban ambigu tidak dianggap sebagai izin.
- Persetujuan hanya berlaku untuk jenis test dan cakupan yang telah dijelaskan.
- Test tambahan atau perluasan cakupan membutuhkan persetujuan baru.
- Persetujuan menjalankan test tidak otomatis memberikan izin untuk melakukan build, menjalankan aplikasi, deployment, mengubah konfigurasi, atau tindakan lain di luar cakupan yang disetujui.
- Jika belum mendapat persetujuan, AI hanya boleh melakukan analisis kode, meninjau hasil perubahan, dan menyiapkan rekomendasi atau perintah test tanpa mengeksekusinya.
- Jangan menimpa atau mengubah pekerjaan manual yang belum dikonfirmasi.
- Jika file target tidak ditemukan atau dampak perubahan tidak jelas, hentikan proses dan tanyakan kepada pengguna.

## 4. Arsitektur Project

### 4.1 Pemilihan Arsitektur

Pemilihan arsitektur harus menyesuaikan kategori, kebutuhan, dan kompleksitas project.

- **Project tugas:** Gunakan Provider untuk state management.
- **Project enterprise:** Gunakan BLoC apabila memang dibutuhkan oleh skala dan kompleksitas project.
- Jangan mencampur Provider dan BLoC untuk mengelola domain state yang sama.
- Jangan menambahkan pola arsitektur atau layer hanya untuk memenuhi suatu pola.
- Ikuti struktur dan pendekatan arsitektur yang sudah diterapkan oleh project.

### 4.2 Pemisahan Layer

Jika project menerapkan arsitektur berlapis, pisahkan tanggung jawab menjadi:

- **Presentation:** Screen, page, widget, dan penghubung state dengan UI.
- **Domain:** Entity, use case, serta kontrak repository.
- **Data:** Implementasi repository, datasource, DTO, dan mapper.

Alur dependensi yang diutamakan:

`UI → State Management → Use Case → Repository → Data Source`

Ketentuan:

- UI tidak boleh mengakses datasource secara langsung.
- Domain harus bergantung pada abstraksi, bukan implementasi data.
- Jangan membuat layer atau interface yang tidak memberikan manfaat nyata.
- Hindari dependensi antar-layer yang tidak diperlukan.

## 5. State Management

- Semua widget harus menggunakan `StatelessWidget`.
- `StatefulWidget` dan `setState()` tidak boleh digunakan.
- State dan lifecycle dikelola melalui Provider atau BLoC, bukan di dalam widget.
- Widget bertugas membaca state dan menampilkan UI.
- Satu domain state harus dikelola pada satu tempat.
- Jangan menempatkan `BuildContext`, navigasi, SnackBar, atau dialog di dalam Provider/BLoC.

### 5.1 Provider

Gunakan bagian ini untuk project yang menggunakan Provider.

- Gunakan Provider sebagai state management untuk project tugas.
- Satu class Provider menangani satu domain state dan menggunakan `ChangeNotifier`.
- Simpan state sebagai private dan sediakan getter untuk membacanya.
- Perubahan state dilakukan melalui method yang jelas.
- Panggil `notifyListeners()` hanya ketika nilai state benar-benar berubah.
- Jangan memanggil `notifyListeners()` dari `build()` atau getter.
- Pisahkan method publik untuk aksi utama dan method private untuk proses internal.
- Operasi asynchronous harus menangani loading, success, dan error.
- Gunakan `context.watch()` untuk membaca perubahan state.
- Gunakan `context.read()` untuk menjalankan aksi, terutama melalui callback.
- Daftarkan Provider pada cakupan yang tepat.
- Jangan membuat instance Provider baru di dalam `build()`.
- Jangan menyimpan data sensitif tanpa perlindungan yang sesuai.

### 5.2 BLoC

Gunakan bagian ini hanya untuk project yang memang menggunakan BLoC.

- Gunakan `BlocBuilder` untuk membangun UI berdasarkan perubahan state.
- Gunakan `BlocListener` untuk menangani efek satu kali, seperti navigasi, SnackBar, atau dialog.
- Gunakan `BlocConsumer` apabila satu bagian UI membutuhkan builder dan listener sekaligus.
- Gunakan `buildWhen` atau `listenWhen` apabila diperlukan untuk membatasi pemanggilan.
- Jangan menjalankan aksi bisnis atau memanggil `add()` dari builder.
- Jangan menyimpan `BuildContext` di dalam BLoC.
- Sediakan state yang relevan, seperti loading, success, error, dan empty.
- Pisahkan tanggung jawab antara pengelolaan state dan tampilan UI.

## 6. UI dan Layout

- Pertahankan konsistensi desain dan pola layout yang sudah digunakan project.
- Gunakan `const` jika memungkinkan dan tepat.
- Pastikan layout dapat menyesuaikan ukuran layar mobile maupun web apabila keduanya menjadi target project.
- Sediakan tampilan loading, error, dan empty ketika kondisi tersebut mungkin terjadi.
- Perhatikan aksesibilitas, termasuk semantics, kontras warna, dan ukuran area interaksi yang memadai.
- Jangan mengganti widget atau mengubah struktur layout apabila hasil tampilannya berpotensi berubah tanpa izin pengguna.

## 7. Aturan Perubahan Visual

Jika pengguna meminta merapikan kode tanpa mengubah tampilan, AI wajib mempertahankan hasil render seperti sebelumnya.

Ketentuan:

- Jangan mengubah ukuran, warna, padding, margin, radius, font, ikon, posisi, maupun urutan elemen.
- Jangan mengubah teks, label, placeholder, atau nilai default yang terlihat oleh pengguna.
- Jangan mengubah struktur layout jika berpotensi memengaruhi ukuran atau posisi elemen.
- Batasi perubahan pada hal yang tidak mengubah hasil render, seperti format kode, penamaan lokal, import, dan penghapusan duplikasi yang aman.
- Jika suatu perubahan berpotensi memengaruhi tampilan, jelaskan risikonya dan minta konfirmasi terlebih dahulu.

## 8. Animasi

- Utamakan animasi implisit, seperti `AnimatedContainer`, `AnimatedOpacity`, `AnimatedSwitcher`, dan `AnimatedCrossFade`.
- Gunakan `AnimationController` hanya jika memang diperlukan.
- Karena widget harus menggunakan `StatelessWidget`, pengelolaan controller dan lifecycle animasi harus ditempatkan pada pengelola state yang sesuai.
- Pastikan controller dibersihkan dengan benar.
- Hindari animasi yang menyebabkan rebuild berlebihan.
- Evaluasi package animasi pihak ketiga sebelum menambahkannya, terutama dari sisi kebutuhan, pemeliharaan, dan keamanan.

## 9. Dependency Injection dan Modularisasi

Terapkan bagian ini apabila skala dan kebutuhan project memerlukannya.

- Gunakan `get_it` sebagai service locator jika sudah menjadi pilihan project.
- Daftarkan dependency pada satu tempat yang jelas.
- Pisahkan fitur berdasarkan tanggung jawab dan batas modul yang masuk akal.
- Komunikasi antar-modul sebaiknya menggunakan kontrak yang jelas.
- Jangan membuat modul, interface, atau dependency injection tambahan tanpa kebutuhan nyata.

## 10. Error Handling dan Resilience

- Tangani error pada batas proses yang tepat.
- Jangan membiarkan exception yang dapat ditangani bocor langsung ke UI.
- Operasi asynchronous harus memetakan hasil ke state yang jelas.
- Operasi jaringan harus menggunakan timeout yang sesuai.
- Gunakan retry dengan backoff hanya untuk operasi yang aman diulang.
- Terapkan caching atau offline fallback apabila kebutuhan produk memang memerlukannya.
- Tampilkan pesan error yang aman dan mudah dipahami pengguna.
- Jangan membocorkan detail internal sistem kepada pengguna.

## 11. Testing

Pengujian harus disesuaikan dengan risiko, fungsi, dan cakupan perubahan.

### 11.1 Jenis Pengujian

- **Unit Test:** Prioritaskan pengujian untuk logic penting, Provider/BLoC, use case, dan repository.
- **Widget Test:** Gunakan untuk menguji komponen atau layar yang kritis.
- **Integration Test:** Gunakan untuk menguji alur utama yang membutuhkan verifikasi antarbagian sistem.

Ketentuan umum:

- Buat test sesuai risiko dan fungsi yang diubah.
- Test harus deterministik dan sebisa mungkin tidak bergantung pada jaringan atau waktu nyata.
- Pembuatan atau perubahan file test oleh AI harus tetap mengikuti ruang lingkup permintaan pengguna dan aturan pemeriksaan perubahan manual.
- Target coverage ditentukan berdasarkan kebutuhan project. Jangan menetapkan angka coverage sebagai kewajiban universal tanpa kesepakatan project.

### 11.2 Persetujuan Eksekusi Test Automation

**Setiap eksekusi Test Automation oleh AI wajib mendapatkan konfirmasi dan persetujuan eksplisit dari pengguna sebelum dijalankan.**

Aturan yang wajib dipatuhi:

1. Sebelum menjalankan test, AI harus menjelaskan jenis test yang akan dijalankan.
2. AI harus menjelaskan cakupan pengujian, termasuk file, modul, fitur, atau bagian project yang akan diuji.
3. AI harus menyebutkan perintah atau tindakan yang akan dieksekusi.
4. Setelah memberikan penjelasan, AI wajib meminta persetujuan eksplisit dari pengguna.
5. AI hanya boleh menjalankan test setelah menerima persetujuan yang jelas.
6. Persetujuan hanya berlaku untuk jenis test dan cakupan yang telah dijelaskan.
7. Perluasan cakupan atau eksekusi jenis test lainnya wajib meminta persetujuan baru.
8. Persetujuan menjalankan Test Automation tidak mencakup izin untuk build, menjalankan aplikasi, deployment, mengubah konfigurasi, atau tindakan lainnya di luar cakupan yang disetujui.
9. Jika pengguna belum memberikan persetujuan, AI tidak boleh mengeksekusi test.
10. AI tetap boleh melakukan analisis kode dan menyiapkan rekomendasi atau langkah pengujian tanpa menjalankan test.
11. Test pada dasarnya dijalankan oleh pemilik project atau melalui pipeline. AI hanya boleh memicu eksekusi jika telah memperoleh persetujuan eksplisit untuk tindakan tersebut.
12. AI tidak boleh menyatakan test berhasil atau lulus jika test belum benar-benar dijalankan dan hasilnya belum tersedia.

Ketentuan ini berlaku untuk seluruh jenis Test Automation, termasuk:

- Unit Test.
- Widget Test.
- Integration Test.
- Test Suite.
- Perintah terminal yang menjalankan pengujian otomatis.
- Tool atau mekanisme lain yang memicu eksekusi pengujian secara otomatis.

## 12. Keamanan dan Privasi

- Jangan menempatkan secret, API key, atau token secara langsung di source code maupun repository.
- Simpan secret menggunakan secret manager atau mekanisme konfigurasi aman yang digunakan project.
- Simpan token dan kredensial menggunakan secure storage, bukan penyimpanan biasa.
- Gunakan HTTPS/TLS untuk komunikasi jaringan.
- Validasi input pengguna dan data yang diterima dari API.
- Terapkan hak akses minimum yang diperlukan.
- Jangan mencatat token, password, atau data pribadi ke dalam log.
- Kumpulkan dan kirim data pribadi hanya jika diperlukan serta sesuai kebijakan privasi.
- Evaluasi dependency dari sisi keamanan dan pemeliharaan sebelum menambahkannya.

## 13. Logging dan Observability

Untuk kebutuhan debugging, staging, atau enterprise:

- Log harus memiliki level dan konteks yang jelas.
- Jangan memasukkan data sensitif ke dalam log.
- Floating logger hanya boleh aktif pada debug/staging dan harus nonaktif di production.
- Daftarkan floating logger satu kali pada cakupan aplikasi yang tepat.
- Untuk project yang membutuhkan pemantauan production, gunakan crash reporting dan monitoring yang sesuai.
- Logging bukan pengganti crash reporting.

## 14. Performance

- Hindari rebuild dan proses berat yang tidak diperlukan.
- Pindahkan pekerjaan berat dari main thread apabila memang diperlukan.
- Ukur performa sebelum dan sesudah optimasi yang signifikan.
- Jangan melakukan optimasi spekulatif tanpa indikasi masalah.
- Utamakan optimasi yang memberikan manfaat nyata terhadap performa aplikasi.

## 15. CI/CD dan Release

Penerapan bagian ini harus mengikuti pipeline dan proses rilis yang digunakan project.

- Jalankan formatter, analyzer, dan test melalui pipeline jika tersedia dan sesuai dengan izin eksekusi.
- Jangan mengklaim build atau pipeline berhasil tanpa hasil aktual.
- Gunakan versioning dan changelog sesuai proses rilis project.
- Siapkan strategi rollback untuk perubahan yang berisiko terhadap production.
- Jangan menambahkan konfigurasi CI/CD baru tanpa kebutuhan atau persetujuan pengguna.

## 16. Dokumentasi dan Kolaborasi

- Perbarui dokumentasi yang terdampak oleh perubahan.
- Catat keputusan arsitektur penting jika project menggunakan ADR (Architecture Decision Record).
- Ikuti branch strategy dan proses code review yang berlaku.
- Jangan meninggalkan TODO tanpa konteks atau tindak lanjut yang jelas.
- Jangan menambahkan folder di luar struktur project tanpa persetujuan pengguna.
- Pertahankan konsistensi dengan standar dokumentasi yang sudah digunakan project.

## 17. Larangan Utama

AI wajib mematuhi seluruh larangan berikut:

- Jangan menggunakan `StatefulWidget` atau `setState()`.
- Jangan menempatkan lifecycle dan state aplikasi di dalam widget.
- Jangan mencampur Provider dan BLoC untuk mengelola domain state yang sama.
- Jangan menempatkan `BuildContext` atau logic UI di dalam Provider/BLoC.
- Jangan mengakses datasource secara langsung dari UI.
- Jangan membuat instance Provider di dalam `build()`.
- Jangan mengarang struktur project, API, package, atau file yang tidak tersedia.
- Jangan menjalankan project atau mengklaim verifikasi yang belum dilakukan.
- Jangan menjalankan Test Automation tanpa konfirmasi dan persetujuan eksplisit pengguna.
- Jangan mengubah atau menimpa pekerjaan manual yang belum dikonfirmasi.
- Jangan mengubah tampilan apabila permintaan hanya merapikan kode.
- Jangan melakukan refactoring di luar ruang lingkup permintaan.
- Jangan menambahkan dependency, konfigurasi, folder, atau layer tanpa kebutuhan yang jelas.

---

**PRINSIP UTAMA**

AI harus memahami project sebelum mengubah kode, mengikuti arsitektur yang sudah digunakan, menjaga perubahan tetap dalam ruang lingkup permintaan, mempertahankan pekerjaan manual, dan meminta persetujuan eksplisit sebelum menjalankan Test Automation.

**Jika ragu, jangan menebak atau mengambil tindakan sendiri. Berhenti dan tanyakan kepada pengguna terlebih dahulu.**
