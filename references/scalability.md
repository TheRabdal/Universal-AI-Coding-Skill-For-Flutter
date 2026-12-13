# Skalabilitas, UI, dan Cross-platform

- Untuk Flutter, layout harus scalable/responsif untuk web dan mobile serta memperhatikan constraints, safe area, keyboard, text scaling, touch/pointer, dan ukuran layar.
- Wajib accessibility: semantics yang tepat, ukuran tap minimum, dan kontras warna memadai.
- Siapkan internasionalisasi (`intl`) jika dibutuhkan project.
- Sediakan state loading, success, error, dan empty ketika kondisi tersebut mungkin terjadi.
- Pisahkan business logic dari UI dan ikuti alur arsitektur pada `architecture.md` bila project menerapkan arsitektur berlapis.
- Gunakan `context.select()`, `Selector`, `BlocSelector`, atau `ref.select()` bila hanya butuh sebagian state; letakkan `context.watch()`, `Consumer`, `BlocBuilder`, atau `Obx` sedekat mungkin dengan widget terkecil yang berubah; pecah UI menjadi class widget, gunakan `const`, `ListView.builder`/`itemExtent`, `cacheWidth`/`cacheHeight`, serta `compute()`/`Isolate.run()` (perhatikan bahwa di web `compute()` berjalan di main thread dan `Isolate.run()` tidak didukung).
- Ukur performa di profile mode pada perangkat fisik (target ~16 ms untuk 60 Hz atau ~8 ms untuk 120 Hz) oleh pemilik project, bukan AI.
- Untuk operasi jaringan: gunakan timeout, retry dengan backoff hanya untuk operasi aman diulang, caching jika relevan, dan offline mode/fallback UI.
- Hindari asumsi filesystem, path, permission, dan lifecycle yang hanya berlaku di satu platform. Gunakan platform abstraction hanya bila ada kebutuhan nyata.
- Hindari premature optimization serta arsitektur untuk kebutuhan hipotetis.
