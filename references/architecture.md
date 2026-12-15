# Arsitektur dan Modul

> Sumber otoritatif: `.draft/CODING_RULES_byTheRabdal.md`. Jika ada perbedaan, aturan `.draft` selalu menang.

## Flutter/Dart

Untuk project Flutter/Dart yang menerapkan arsitektur berlapis, gunakan layer:

- **Presentation:** screen/page, widget, dan penghubung state dengan UI (Provider/BLoC).
- **Domain:** entity/model, usecase, dan kontrak/interface repository.
- **Data:** implementasi repository, datasource remote/local, DTO, dan mapper.

Alur dependensi yang diutamakan adalah **UI -> State Management -> Use Case -> Repository -> Data Source**. UI tidak boleh mengakses datasource secara langsung, dan domain harus bergantung pada abstraksi, bukan implementasi data. Jangan membuat layer atau interface yang tidak memberikan manfaat nyata.

- Gunakan `get_it` sebagai service locator jika sudah menjadi pilihan project atau dibutuhkan skalanya; daftarkan dependency pada satu tempat yang jelas. Untuk project Riverpod yang mengelola dependency via Provider atau GetX yang memakai `Bindings`, jangan menambah `get_it` secara ganda.
- Pisahkan fitur berdasarkan tanggung jawab dan batas modul yang masuk akal dengan kontrak komunikasi yang jelas; jangan membuat modul atau DI tambahan tanpa kebutuhan nyata.
- Interface repository berada di domain; implementasinya di data agar dapat diganti tanpa mengubah domain.
- Satu domain state dimiliki satu state management (Provider, BLoC, Riverpod, atau GetX), tidak boleh dicampur.
- Terapkan lifecycle sesuai aturan Flutter di `flutter-standards.md`.

Sebelum perubahan, petakan arsitektur existing. Terapkan aturan wajib ini pada kode baru dan perubahan yang diminta. Jangan melakukan migrasi besar atau memindahkan kode yang tidak terkait secara diam-diam; jelaskan bukti/dampak dan minta persetujuan untuk perubahan luas.

## Project non-Flutter

Jangan memaksakan struktur Flutter, Provider/BLoC, `get_it`, atau Clean Architecture ke bahasa/framework lain. Ikuti arsitektur yang ada dan gunakan batas modul/interface jika memang menjadi kebutuhan project.

## Keputusan arsitektur

Catat keputusan arsitektur dalam ADR dan dokumentasikan API internal. Dokumentasikan modul yang membutuhkan panduan tujuan dan cara pakai sesuai standar project. Jangan membuat abstraksi atau modul tanpa batas/tanggung jawab yang jelas. Jangan menambah folder di luar struktur wajib tanpa persetujuan pengguna.

## Kolaborasi dan Definition of Done

- Ikuti proses code review dan branch strategy yang berlaku di project.
- Setiap modul memiliki owner yang bertanggung jawab.
- Definition of Done mencakup kode, test, dokumentasi, review, serta pipeline yang lulus.
