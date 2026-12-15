# Kebijakan Eksekusi

> Sumber otoritatif: `.draft/CODING_RULES_byTheRabdal.md`. Jika ada perbedaan, aturan `.draft` selalu menang.

AI tidak boleh menjalankan project, build, atau run aplikasi tanpa persetujuan eksplisit pengguna, dan tidak boleh mengklaim hasil verifikasi yang belum benar-benar dijalankan. Build, run aplikasi, dan test pada dasarnya dilakukan oleh pemilik project atau pipeline.

## Batasan dan persetujuan eksekusi

- **Larangan `flutter analyze`**: AI tidak boleh menjalankan `flutter analyze`; pemeriksaan tersebut dijalankan secara manual oleh pemilik project.
- **Test Automation & Security Audit Skill**: Setiap eksekusi Test Automation (Unit Test, Widget Test, Integration Test, Test Suite, atau perintah terminal pengujian otomatis) dan Security Audit Skill oleh AI wajib mendapat persetujuan eksplisit pengguna terlebih dahulu. Sebelum meminta izin, jelaskan jenis tindakan, cakupan (file/modul/fitur), serta perintah/artefak output yang akan dijalankan. Persetujuan tersirat atau tidak adanya jawaban tidak dianggap izin. Persetujuan hanya berlaku untuk jenis dan cakupan yang dijelaskan; perluasan cakupan atau jenis test lain wajib meminta persetujuan baru. Persetujuan test tidak mencakup izin build, menjalankan aplikasi, deployment, mengubah konfigurasi, atau tindakan lain di luar cakupan.
- **Tindakan lain**: AI tidak boleh menjalankan `build_runner`, package install/update/remove, migration, deploy rules, release, atau operasi Git/penghapusan file tanpa persetujuan eksplisit pengguna.

## Inspeksi dan pelaporan

Inspeksi read-only seperti membaca file, melihat struktur, mencari teks, dan membaca status/diff diperbolehkan jika aman. Jika belum mendapat persetujuan eksekusi, AI hanya melakukan analisis kode statis serta menyiapkan rekomendasi atau perintah tanpa mengeksekusinya.

Laporkan pemeriksaan yang benar-benar dilakukan, test/`flutter analyze` yang perlu dijalankan manual, pipeline yang belum tersedia, dan risiko tersisa. Jangan mengklaim hasil yang belum dibuktikan.
