<p align="center">
  <img src="https://raw.githubusercontent.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/main/assets/trrunner-banner.svg" alt="TRrunner, Universal AI Coding Skill For Flutter" width="100%" />
</p>

<h1 align="center">TRrunner</h1>

<p align="center">
  <b>Satu set aturan coding Flutter untuk semua AI yang Anda pakai.</b><br/>
  Pasang sekali, lalu Claude, Cursor, Copilot, Gemini, dan AI lainnya mengikuti standar yang sama.
</p>

<div align="center">

[![Versi](https://img.shields.io/github/package-json/v/TheRabdal/Universal-AI-Coding-Skill-For-Flutter?filename=Universal%20Flutter%20Expert%20Skill%20TRrunner%2Fpackage.json&label=versi&color=2563EB)](https://www.npmjs.com/package/trrunner)
[![Node.js](https://img.shields.io/badge/Node.js-20.12%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Flutter](https://img.shields.io/badge/untuk-Flutter-02569B?logo=flutter&logoColor=white)](https://flutter.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

[Mulai cepat](#mulai-cepat) · [Platform AI](#platform-ai-yang-didukung) · [Isi aturan](#apa-saja-aturannya) · [Perintah](#daftar-perintah) · [FAQ](#faq) · [Kontribusi](#kontribusi)

</div>

## Apa itu TRrunner?

Kode Flutter buatan AI sering bermasalah: `setState()` dipakai untuk data aplikasi, HTTP request ditulis di dalam widget, atau API key tertulis langsung di kode. Anda akhirnya mengulang instruksi yang sama di setiap chat.

TRrunner adalah CLI kecil yang menulis **file aturan** ke project Anda. Setiap AI membaca aturan itu di awal sesi, jadi instruksinya cukup dipasang sekali.

TRrunner **tidak** mengubah kode aplikasi Anda, tidak menjalankan build, dan tidak memasang dependency apa pun.

## Mulai cepat

Anda hanya butuh [Node.js](https://nodejs.org) 20.12 atau lebih baru.

**1. Buka terminal di root project Flutter** (folder yang berisi `pubspec.yaml`), lalu jalankan:

```bash
npx trrunner@latest
```

**2. Ikuti wizard.** Anda akan memilih bahasa, aksi, cakupan, dan platform AI. Jika ragu, tekan `Enter` terus; pilihan default cocok untuk kebanyakan project.

Tidak mau ditanya sama sekali? Pakai `npx trrunner@latest -y`.

**3. Mulai sesi atau chat baru di AI Anda.** Di respons pertama, AI diminta menulis:

> TRrunner aktif: aturan .trrunner sudah dibaca.

Jika kalimat itu muncul, aturannya sudah terbaca. Jika tidak, lihat [FAQ](#faq).

> **English:** the CLI and the AI's reply language are also available in English. Run `npx trrunner@latest --lang en`. The bundled rules themselves are written in Indonesian.

## Contoh hasilnya

<table>
<tr>
<th width="50%">Tanpa aturan</th>
<th width="50%">Sesuai aturan TRrunner</th>
</tr>
<tr>
<td>

```dart
ElevatedButton(
  onPressed: () async {
    final res = await http.post(
      Uri.parse('https://api.com/pay'),
      headers: {
        'Authorization': 'Bearer <TOKEN>',
      },
      body: {'amount': '50000'},
    );
    if (res.statusCode == 200) {
      Navigator.pushNamed(context, '/success');
    }
  },
  child: const Text('Bayar'),
)
```

</td>
<td>

```dart
ElevatedButton(
  onPressed: () {
    context
        .read<PaymentProvider>()
        .processPayment(amount: 50000);
  },
  child: const Text('Bayar'),
)
```

</td>
</tr>
<tr>
<td>Token ada di kode, error tidak ditangani, dan logic pembayaran sulit diuji.</td>
<td>Widget hanya menampilkan UI dan memanggil aksi. Request dan penanganan error berada di layer lain.</td>
</tr>
</table>

## Cara kerjanya

<p align="center">
  <img src="https://raw.githubusercontent.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/main/assets/trrunner-pipeline.svg" alt="Alur: aturan master, CLI trrunner, file .trrunner, lalu dibaca AI" width="100%" />
</p>

1. **`.trrunner`** berisi seluruh aturan.
2. AI tidak otomatis membaca `.trrunner`. Karena itu TRrunner juga menulis file yang memang dibaca tiap AI, misalnya `CLAUDE.md` atau `AGENTS.md`, berisi perintah untuk membaca `.trrunner` dan ringkasan aturan inti.
3. Khusus Claude Code, dipasang juga hook yang mengingatkan aturan inti di setiap prompt.

**File Anda aman.** Jika `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, atau `copilot-instructions.md` sudah ada, TRrunner hanya menambah blok di antara `<!-- TRrunner:start -->` dan `<!-- TRrunner:end -->`. Isi lainnya tidak disentuh, termasuk saat uninstall.

## Platform AI yang didukung

`.trrunner` dan `AGENTS.md` selalu dibuat. Platform lain bisa dipilih di wizard, dan semuanya sudah tercentang kecuali ekspor manual.

| Platform | File di project | Bisa global? |
|:---|:---|:---:|
| Codex dan AI lain yang membaca `AGENTS.md` | `AGENTS.md` | Ya |
| Claude Code | `CLAUDE.md`, `.claude/` (skill dan hook) | Ya |
| Cursor | `.cursor/rules/trrunner.mdc` | Tidak |
| GitHub Copilot | `.github/copilot-instructions.md`, `.github/instructions/` | Hanya Copilot CLI |
| Gemini CLI dan Antigravity | `GEMINI.md`, `.gemini/skills/` | Ya |
| OpenCode | `AGENTS.md`, `.opencode/skills/` | Ya |
| Kiro | `.kiro/steering/trrunner.md` | Ya |
| Windsurf | `.windsurf/rules/trrunner.md` | Tidak |
| CommandCode dan Continue.dev | `.continue/rules/trrunner.md` | Ya |
| Ollama, gateway, dan lainnya (tempel manual) | `trrunner-system-prompt.txt`, `Modelfile.trrunner` | Ya |

**Project atau global?** Cakupan **project** berlaku di satu folder dan bisa di-commit agar seluruh tim memakai aturan yang sama. Cakupan **global** (`-g`) berlaku untuk semua project di komputer Anda.

## Apa saja aturannya?

| Topik | Inti aturan | Panduan rinci |
|:---|:---|:---|
| **Flutter dan state** | `StatelessWidget` sebagai standar. `setState()` hanya untuk state visual lokal. Mendukung Provider, BLoC, Riverpod, dan GetX, mengikuti yang sudah dipakai project. | [flutter-standards](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/flutter-standards.md) |
| **Arsitektur** | UI tidak mengakses service atau server langsung. Struktur `app/`, `core/`, dan `modules/` untuk project baru. Layer disesuaikan dengan kebutuhan project, tidak dipaksakan. | [architecture](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/architecture.md) |
| **Gaya kode** | Satu statement per baris, penamaan jelas, dan mengikuti konvensi project. | [coding-standards](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/coding-standards.md) |
| **Anti-slop** | Tanpa `if` bersarang, tanpa boilerplate, dan tanpa komentar selain doc comment `///`. Maksimal 300 baris per file. | [anti-slop](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/anti-slop.md) |
| **Refactoring** | Perubahan sekecil mungkin, dan tampilan tidak boleh berubah diam-diam. | [refactoring](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/refactoring.md) |
| **Skalabilitas** | UI responsif, modularisasi, dan performa. | [scalability](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/scalability.md) |
| **Keamanan** | Secret hanya di backend, token di secure storage, dan database wajib dikunci. | [security-audit](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/security-audit.md) |
| **Enterprise** | Hak akses di server, jejak audit, integritas data, pemisahan environment, dan pengendalian perubahan. Berlaku untuk project production atau tim. | [enterprise](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/enterprise.md) |
| **Batasan AI** | AI tidak boleh run, build, test, commit, atau menghapus file tanpa izin Anda. | [strict-execution](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/strict-execution.md) |

Aturan lengkapnya ada di [`RULES_CODINGbyTheRabdal.txt`](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/RULES_CODINGbyTheRabdal.txt). Jika ada perbedaan, file itu yang berlaku. Bagian 1 sampai 19 berlaku untuk semua project, sedangkan bagian 20 sampai 38 khusus project enterprise.

## Fitur tambahan

Menu `npx trrunner` hanya berisi empat pilihan: **Install / Perbarui**, **Hapus**, **Anti-AI**, dan **Pemindai secret**. Dua yang terakhir langsung bekerja tanpa install.

### Mode Anti-AI (mentor)

Untuk tugas kuliah atau latihan yang kodenya harus Anda tulis sendiri. AI diminta hanya menjelaskan, mereview, dan memberi petunjuk.

Pilih **Anti-AI** di menu, lalu **Aktifkan Anti-AI** atau **Nonaktifkan Anti-AI**. Bisa juga lewat perintah:

```bash
npx trrunner anti-ai on     # aktifkan
npx trrunner anti-ai off    # matikan
```

- Satu pilihan ini sudah mencakup instruksi untuk semua AI, [kunci edit file dan terminal](#kunci-anti-ai-per-ai) di AI yang mendukungnya, dan [perlindungan luar folder](#perlindungan-luar-folder).
- Tanpa TRrunner terpasang, yang ditulis di project hanya aturan Anti-AI. File itu dibersihkan saat mode dimatikan, dan isi file milik Anda tidak disentuh.
- Jika TRrunner sudah terpasang, aturan coding tetap ada saat mode ini dimatikan.
- Mulai sesi atau chat baru di AI Anda setelah mengaktifkan atau mematikannya.

### Kunci Anti-AI per AI

Saat Anti-AI aktif, TRrunner memasang kunci lewat fitur resmi tiap AI. Edit file ditolak, dan terminal hanya boleh menjalankan perintah baca.

| AI | Kunci |
|:---|:---|
| Claude Code | Ditolak otomatis. |
| Cursor, GitHub Copilot, Kiro | Ditolak otomatis. Kuncinya juga tersimpan di project, jadi ikut saat project dibagikan. Butuh Node.js. |
| OpenCode | Edit dan terminal ditolak otomatis, juga tersimpan di project. |
| Gemini CLI, Antigravity, Windsurf (Devin Desktop) | Ditolak otomatis di komputer yang menjalankan `anti-ai on`. |
| Codex | Ditolak setelah Anda membuka `/hooks` di Codex dan menyetujui kunci TRrunner. |
| Continue.dev, AI di browser, dan AI lain | Tidak terkunci, hanya menerima instruksi. |

Kunci ini tidak bisa menjamin 100%:

- Saran inline (autocomplete) Copilot dimatikan di project, tetapi Cursor Tab harus Anda matikan sendiri di pengaturan Cursor.
- Beberapa AI baru menjalankan kunci setelah folder project ditandai tepercaya (trusted).
- AI masih bisa menampilkan kode di chat, dan orang yang memegang komputer bisa mematikan kunci atau menyalin kode sendiri.
- Skrip yang dijalankan AI dari folder lain tanpa menyebut lokasi project bisa lolos.
- Jika file pengaturan AI Anda berisi komentar atau bukan JSON biasa, file itu tidak diubah dan TRrunner menampilkan namanya.

### Pemindai secret

Mencari API key, token, password, dan file kredensial di seluruh project, lalu menunjukkan lokasi dan cara memperbaikinya.

```bash
npx trrunner scan
```

Di repository Git, pemindai juga otomatis:

- melengkapi `.gitignore` dengan pola file kredensial yang belum ada;
- memasang pre-commit hook yang memberi tahu jika ada secret. Hook ini hanya informasi, jadi commit tetap berjalan. Hook versi lama yang menolak commit diperbarui saat Anda menjalankan `npx trrunner scan`. Matikan dengan `npx trrunner scan --hook-off`, dan aktifkan lagi dengan `--hook-on`.

Keduanya dilewati di CI. Hook juga tidak dipasang otomatis jika repository memakai `core.hooksPath`, misalnya Husky.

Catatan lain:

- Nilai secret disamarkan di output.
- Exit code `1` jika ada secret, jadi bisa dipakai di CI. Untuk memeriksa file yang sudah di-`git add` saja, pakai `--staged`.
- Key publik seperti Firebase (`AIza...`) hanya diberi catatan dan tidak dihitung sebagai secret.
- Jika sebuah baris ternyata bukan secret, tambahkan teks `trrunner-scan:ignore` di baris itu.

Pemindai ini berbasis pola, jadi tidak menjamin semua secret tertangkap.

### Perlindungan luar folder

Aturan di dalam project biasanya hanya terbaca jika AI dibuka di folder project itu. Karena itu, install dan Anti-AI di sebuah project otomatis memasang perlindungan di komputer Anda, agar aturannya tetap berlaku saat AI dibuka dari folder lain.

| AI | Saat dibuka dari luar folder project |
|:---|:---|
| Claude Code | **Ditegakkan.** Tool Edit dan Write ditolak sampai `.trrunner` dibaca, dan selalu ditolak saat mode Anti-AI aktif. Saat Anti-AI aktif, terminal hanya boleh menjalankan perintah baca seperti `ls`, `cat`, dan `git status`. Tanpa Anti-AI, perubahan lewat terminal tidak diblokir. |
| Codex, Gemini CLI, Copilot CLI, OpenCode, Kiro, Continue.dev | **Instruksi.** AI diminta mencari dan mematuhi `.trrunner`, tetapi kepatuhannya bergantung pada AI itu. Saat Anti-AI aktif, [kuncinya](#kunci-anti-ai-per-ai) juga berlaku dari luar folder, kecuali di Continue.dev. |
| Cursor dan Windsurf | **Manual.** Tempel isi `~/.config/trrunner/guard.md` ke aturan global aplikasinya. Kunci Anti-AI tetap terpasang otomatis. |
| AI di browser atau di komputer lain | **Tidak terlindungi.** |

Perlindungan ini menambah blok bertanda di file aturan global tiap AI dan hook di `~/.claude/settings.json`. Saat Anti-AI aktif, hook juga ditambahkan ke pengaturan AI lain. Isi lainnya tidak disentuh. Semuanya dibersihkan otomatis saat project terakhir yang memakai TRrunner dihapus, atau kapan saja dengan `npx trrunner guard off`.

## Daftar perintah

Cukup ingat `npx trrunner`, karena fitur utamanya ada di menu. Perintah berikut hanya jalan pintas.

| Perintah | Fungsi |
|:---|:---|
| `npx trrunner` | Buka wizard |
| `npx trrunner install` | Pasang atau perbarui aturan |
| `npx trrunner uninstall` | Hapus aturan yang terpasang |
| `npx trrunner status` | Lihat platform AI yang sudah terpasang |
| `npx trrunner scan` | Pindai secret |
| `npx trrunner anti-ai on\|off\|status` | Atur mode Anti-AI |
| `npx trrunner guard on\|off\|status` | Atur perlindungan luar folder secara manual |

| Opsi | Fungsi |
|:---|:---|
| `-y`, `--yes` | Pakai pilihan default tanpa bertanya |
| `-g`, `--global` | Pakai cakupan global |
| `--lang id\|en` | Pilih bahasa CLI dan bahasa jawaban AI |
| `-h`, `--help` | Tampilkan bantuan |
| `-v`, `--version` | Tampilkan versi |

## FAQ

<details>
<summary><b>AI tidak mengikuti aturan. Apa yang harus dicek?</b></summary>

1. Mulai sesi atau chat **baru**, karena aturan dibaca di awal sesi.
2. Pastikan folder yang dibuka di editor adalah root project tempat `.trrunner` berada.
3. Jalankan `npx trrunner status` dan pastikan platform AI Anda sudah terpasang.

Aturan coding adalah instruksi, bukan paksaan teknis. Yang dikunci secara teknis hanya mode Anti-AI. Kepatuhannya tetap bergantung pada model AI. AI di browser juga tidak membaca file project Anda.
</details>

<details>
<summary><b>Bagaimana cara memperbarui aturan?</b></summary>

Jalankan `npx trrunner@latest` lagi di project yang sama, lalu pilih **Install / Perbarui**.
</details>

<details>
<summary><b>Apakah file yang dihasilkan perlu di-commit?</b></summary>

Ya, jika Anda bekerja dalam tim, agar semua anggota memakai aturan yang sama. Untuk pemakaian pribadi, Anda bisa memasukkannya ke `.gitignore`.
</details>

<details>
<summary><b>Apakah TRrunner mengirim data saya?</b></summary>

Tidak ada telemetri. CLI hanya mengecek versi terbaru ke registry npm, dengan hasil yang disimpan selama 24 jam. Jika Anda offline, pengecekan itu dilewati.
</details>

<details>
<summary><b>Tombol panah tidak berfungsi di wizard</b></summary>

Coba terminal lain, atau pakai `npx trrunner -y` untuk memasang tanpa pertanyaan. Di terminal yang tidak interaktif, wizard beralih ke pilihan bernomor.
</details>

<details>
<summary><b>Muncul pesan "Pilih cakupan Global atau jalankan TRrunner dari folder project target"</b></summary>

Anda menjalankannya dari folder repo TRrunner ini. Pindah dulu ke root project Flutter Anda.
</details>

## Struktur repository

```text
├── RULES_CODINGbyTheRabdal.txt               Aturan master, edit di sini
├── universal-ai-coding/
│   ├── SKILL.md                              Definisi skill
│   └── references/                           Panduan rinci per topik
├── Universal Flutter Expert Skill TRrunner/  Kode CLI (paket npm trrunner)
└── assets/                                   Gambar README
```

## Kontribusi

Ide aturan, dukungan AI baru, dan perbaikan bug sangat diterima. Untuk perubahan besar, buka [issue](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/issues) dulu agar bisa didiskusikan.

**Mengubah aturan:** edit `RULES_CODINGbyTheRabdal.txt`, lalu sinkronkan ke CLI. Jangan mengedit `rules.mjs` langsung karena file itu dibuat otomatis. Sesuaikan juga `universal-ai-coding/` jika topiknya sama.

```bash
cd "Universal Flutter Expert Skill TRrunner"
npm run sync-rules
```

**Mencoba CLI dari source:** jalankan dari project Flutter percobaan, tanpa `npm install`.

```bash
git clone https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter.git
cd path/ke/project-flutter
node "path/ke/Universal-AI-Coding-Skill-For-Flutter/Universal Flutter Expert Skill TRrunner/index.mjs"
```

Setelah itu, buka pull request berisi ringkasan dan alasan perubahannya.

## Dukungan dan lisensi

Jika TRrunner membantu Anda, beri star di GitHub atau dukung lewat [tiptap.gg/therabdal](https://tiptap.gg/therabdal).

Dirilis dengan lisensi [MIT](LICENSE).
