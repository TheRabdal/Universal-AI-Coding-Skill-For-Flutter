# Arsitektur dan Modul

> Sumber otoritatif: `rules.mjs`. Jika ada perbedaan, aturan `rules.mjs` selalu menang.

## Flutter/Dart

Untuk project Flutter/Dart yang menerapkan arsitektur berlapis, gunakan layer:

- **Presentation:** screen/page, widget, dan penghubung state dengan UI (Provider/BLoC).
- **Domain:** entity/model, usecase, dan kontrak/interface repository.
- **Data:** implementasi repository, datasource remote/local, DTO, dan mapper.

Alur dependensi yang diutamakan adalah **UI -> State Management -> Repository -> Data Source**. Tambahkan **Use Case** di antara State Management dan Repository hanya jika logic kompleks atau dipakai berulang; jika project sudah mewajibkan Use Case, ikuti project. UI tidak boleh membuat atau memanggil service, repository, datasource, maupun client server; state management tidak boleh memanggil client server secara langsung. Domain harus bergantung pada abstraksi, bukan implementasi data. Jangan membuat layer atau interface yang tidak memberikan manfaat nyata.

- Gunakan `get_it` sebagai service locator jika sudah menjadi pilihan project atau dibutuhkan skalanya; daftarkan dependency pada satu tempat yang jelas. Untuk project Riverpod yang mengelola dependency via Provider atau GetX yang memakai `Bindings`, jangan menambah `get_it` secara ganda.
- Pisahkan fitur berdasarkan tanggung jawab dan batas modul yang masuk akal dengan kontrak komunikasi yang jelas; jangan membuat modul atau DI tambahan tanpa kebutuhan nyata.
- Interface repository berada di domain; implementasinya di data agar dapat diganti tanpa mengubah domain.
- Satu domain state dimiliki satu state management (Provider, BLoC, Riverpod, atau GetX), tidak boleh dicampur.
- Terapkan lifecycle sesuai aturan Flutter di `flutter-standards.md`.

### Struktur folder modular

Wajib untuk project Flutter baru dan project yang sudah memakai pola `core/`, `modules/`, dan `packages/` (detail di bagian 4.3 aturan master). Project dengan struktur lain tetap mengikuti strukturnya.

```
lib/
├── app/             # app_providers.dart, route.dart, theme.dart, app.dart
├── core/            # template umum: <infrastruktur>/, utils/, widgets/, core.dart
├── modules/
│   ├── <fitur>/     # <state_management>/, models/, screens/, services/, widgets/, <fitur>.dart
│   └── modules.dart
├── packages/
│   └── packages.dart  # pintu import tunggal: package pihak ketiga + app + core + modules
└── main.dart        # bootstrap saja
```

- Satu folder state management sesuai project (`provider/`, `bloc/`, `riverpod/`, atau `getx/`). Jangan membuat yang tidak dipakai.
- Setiap folder punya file barrel bernama sama dengan foldernya, berisi `export` saja.
- Di barrel, export ke isi folder sendiri memakai path relatif (`export 'login_page.dart';`, `export 'login/login.dart';`); export ke barrel folder lain memakai path package (`export 'package:<app>/modules/modules.dart';`). Jangan memakai `../`.
- `packages/packages.dart` me-re-export package pihak ketiga serta `app/app.dart`, `core/core.dart`, dan `modules/modules.dart`. File Dart cukup memakai `import 'package:<app>/packages/packages.dart';`.
- Barrel di `app/`, `core/`, dan `modules/` tidak boleh me-re-export `packages.dart`.
- `core/` tidak boleh memakai isi `modules/` maupun `app/`, dan tidak memiliki state management, `models/`, atau `services/`.
- Dari `app/`, modul hanya boleh memakai nama route, fungsi navigasi, dan konstanta desain.
- Modul boleh memakai state, service, model, dan widget modul lain yang diekspor lewat barrel, tetapi dua modul tidak boleh saling memakai. Halaman modul lain hanya dibuka lewat route.
- Nama route didefinisikan di satu tempat, argumennya bertipe dan divalidasi, dan route yang butuh login atau role melewati satu guard (bagian 4.4).
- Halaman memakai akhiran `_page.dart`. Jangan membuat folder kosong.

Sebelum perubahan, petakan arsitektur existing. Terapkan aturan wajib ini pada kode baru dan perubahan yang diminta. Jangan melakukan migrasi besar atau memindahkan kode yang tidak terkait secara diam-diam; jelaskan bukti/dampak dan minta persetujuan untuk perubahan luas.

## Project non-Flutter

Jangan memaksakan struktur Flutter, Provider/BLoC, `get_it`, atau Clean Architecture ke bahasa/framework lain. Ikuti arsitektur yang ada dan gunakan batas modul/interface jika memang menjadi kebutuhan project.

## Keputusan arsitektur

Catat keputusan arsitektur dalam ADR dan dokumentasikan API internal. Dokumentasikan modul yang membutuhkan panduan tujuan dan cara pakai sesuai standar project. Jangan membuat abstraksi atau modul tanpa batas/tanggung jawab yang jelas. Jangan menambah folder di luar struktur wajib tanpa persetujuan pengguna.

## Kolaborasi dan Definition of Done

- Ikuti proses code review dan branch strategy yang berlaku di project.
- Setiap modul memiliki owner yang bertanggung jawab.
- Definition of Done mencakup kode, test, dokumentasi, review, serta pipeline yang lulus.
