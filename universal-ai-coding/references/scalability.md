# Skalabilitas, UI, dan Cross-platform

> Sumber otoritatif: `rules.mjs`. Jika ada perbedaan, aturan `rules.mjs` selalu menang.

- Untuk Flutter, layout harus scalable/responsif untuk web dan mobile serta memperhatikan constraints, safe area, keyboard, text scaling, touch/pointer, dan ukuran layar.
- Wajib accessibility: semantics yang tepat, ukuran tap minimum, dan kontras warna memadai.
- Siapkan internasionalisasi (`intl`) jika dibutuhkan project.
- Sediakan state loading, success, error, dan empty ketika kondisi tersebut mungkin terjadi.
- Pisahkan business logic dari UI dan ikuti alur arsitektur pada `architecture.md` bila project menerapkan arsitektur berlapis.
- Untuk operasi jaringan: gunakan timeout, retry dengan backoff hanya untuk operasi aman diulang, caching jika relevan, dan offline mode/fallback UI.
- Hindari asumsi filesystem, path, permission, dan lifecycle yang hanya berlaku di satu platform. Gunakan platform abstraction hanya bila ada kebutuhan nyata.
- Hindari premature optimization serta arsitektur untuk kebutuhan hipotetis.

## Performance

- Aturan di bagian ini adalah kebiasaan dasar saat menulis kode baru atau mengubah kode yang diminta; optimasi di luar itu hanya dilakukan jika ada masalah terukur. Jangan merefactor kode lain demi performa tanpa persetujuan pengguna.
- Gunakan `context.select()`, `Selector`, `BlocSelector`, atau `ref.select()` bila widget hanya butuh sebagian state; letakkan `context.watch()`, `Consumer`, `BlocBuilder`, atau `Obx` sedekat mungkin dengan widget terkecil yang berubah; manfaatkan parameter `child` pada `Consumer`/`Selector`/`AnimatedBuilder` untuk bagian yang tidak berubah; pecah UI menjadi class widget, bukan method yang mengembalikan `Widget` atau `List<Widget>` (method bawaan framework dikecualikan); gunakan `const` jika memungkinkan.
- Jangan melakukan parsing, sorting, filtering, atau I/O atas data dari server di `build()` (daftar pendek yang tetap boleh diolah); jangan membuat `Future`, `Stream`, atau controller di `build()`. Hitung data turunan di layer state management saat data sumber berubah.
- Gunakan `ListView.builder`, `GridView.builder`, atau `Sliver` untuk list panjang/dinamis; gunakan `itemExtent`/`prototypeItem` bila tinggi item seragam; hindari `shrinkWrap: true` dan `IntrinsicHeight`/`IntrinsicWidth` pada list panjang; gunakan pagination untuk data besar dari API.
- Sesuaikan ukuran decode gambar dengan ukuran tampil melalui `cacheWidth`/`cacheHeight`.
- Untuk animasi opacity, gunakan `AnimatedOpacity` atau `FadeTransition`, bukan mengubah `Opacity` per frame; batasi clipping, shadow, blur, dan efek `saveLayer`, terutama di dalam list; gunakan `RepaintBoundary` hanya jika DevTools menunjukkan repaint berlebihan.
- Pindahkan komputasi berat ke `compute()` atau `Isolate.run()` (di web `compute()` tetap di main thread dan `Isolate.run()` tidak didukung); gunakan debounce untuk pencarian/input yang memicu request; bersihkan controller, subscription, dan timer melalui `dispose()`, `close()`, `onClose()`, atau `ref.onDispose()`; inisialisasi hanya kebutuhan penting sebelum frame pertama.
- Ukur di profile mode pada perangkat fisik dengan Flutter DevTools, target ~16 ms (60 Hz) atau ~8 ms (120 Hz), dan bandingkan sebelum-sesudah. Pengukuran dilakukan pemilik project; AI tidak boleh mengklaim performa membaik tanpa hasil aktual.
