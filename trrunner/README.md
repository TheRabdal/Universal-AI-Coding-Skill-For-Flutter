<p align="center">
  <img src="https://raw.githubusercontent.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/main/assets/trrunner-banner.svg" alt="TRrunner — Universal AI Coding Skill For Flutter" width="100%" />
</p>

<div align="center">

# TRrunner

### Universal AI Coding Skill For Flutter

**Guardrails presisi untuk kode Flutter yang dihasilkan AI.**<br/>
Satu aturan master, satu bundel `.trrunner`, dan semua agen AI mengikuti standar yang sama: **Clean Architecture**, **Anti-Slop**, **Security Audit**, dan **Strict Execution**.

[![Flutter](https://img.shields.io/badge/Flutter-%2302569B.svg?style=for-the-badge&logo=Flutter&logoColor=white)](https://flutter.dev)
[![Dart](https://img.shields.io/badge/Dart-%230175C2.svg?style=for-the-badge&logo=dart&logoColor=white)](https://dart.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20.12%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](package.json)
[![Version](https://img.shields.io/badge/TRrunner-v1.0.0-2563EB?style=for-the-badge)](package.json)
[![Zero Dependency](https://img.shields.io/badge/Dependencies-0-brightgreen?style=for-the-badge)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![AI Ecosystem](https://img.shields.io/badge/Multi--Platform-Cursor%20%7C%20Claude%20%7C%20Copilot%20%7C%20Gemini%20%7C%20OpenCode%20%7C%20Ollama-blueviolet?style=for-the-badge)](#-dukungan-agen--ekosistem-ai)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/pulls)
[![Support Me](https://img.shields.io/badge/Support%20Me-Tiptap-FF5E5B?style=for-the-badge&logo=buymeacoffee&logoColor=white)](https://tiptap.gg/therabdal)

</div>

---

<div align="center">

[✨ Fitur](#-fitur-utama) · [⚡ Mulai Cepat](#-mulai-cepat) · [🧭 CLI](#-perintah-cli) · [📦 Output](#-file-yang-dihasilkan) · [🏛️ Aturan](#-pilar-standar-utama) · [❓ FAQ](#-faq--troubleshooting) · [☕ Dukung](#-dukung-saya)

</div>

---

## 📖 Daftar Isi

- [✨ Fitur Utama](#-fitur-utama)
- [💡 Kenapa Proyek Ini Dibuat?](#-kenapa-proyek-ini-dibuat)
- [⚡ Mulai Cepat](#-mulai-cepat)
  - [1. Prasyarat](#1-prasyarat)
  - [2. Masuk ke Root Project](#2-masuk-ke-root-project)
  - [3. Jalankan Wizard](#3-jalankan-wizard)
  - [4. Alur Wizard](#4-alur-wizard)
  - [5. Hasil Instalasi](#5-hasil-instalasi)
  - [6. Alternatif: Jalankan dari Source](#6-alternatif-jalankan-dari-source)
- [🧭 Perintah CLI](#-perintah-cli)
- [📦 Cakupan Instalasi](#-cakupan-instalasi)
- [📁 File yang Dihasilkan](#-file-yang-dihasilkan)
- [🔄 Bagaimana Cara Kerjanya?](#-bagaimana-cara-kerjanya)
- [🏛️ Pilar Standar Utama](#-pilar-standar-utama)
  - [1. Standar Wajib Flutter & Dart](#1-standar-wajib-flutter--dart)
  - [2. Alur Arsitektur Berlapis](#2-alur-arsitektur-berlapis)
  - [3. Anti-Slop Filter](#3-anti-slop-filter)
  - [4. Security Audit Engine](#4-security-audit-engine)
  - [5. Batasan Eksekusi & Persetujuan](#5-batasan-eksekusi--persetujuan)
- [⚖️ Perbandingan Sebelum & Sesudah](#-perbandingan-sebelum--sesudah)
- [📂 Struktur Proyek](#-struktur-proyek)
- [🤖 Dukungan Agen & Ekosistem AI](#-dukungan-agen--ekosistem-ai)
- [❓ FAQ & Troubleshooting](#-faq--troubleshooting)
- [🤝 Kontribusi](#-kontribusi)
- [☕ Dukung Saya](#-dukung-saya)
- [📄 Lisensi](#-lisensi)

---

## ✨ Fitur Utama

| | Fitur | Penjelasan |
|:---:|:---|:---|
| 🧩 | **Satu sumber, satu file** | Aturan master `.draft/CODING_RULES_byTheRabdal.md` dibangun menjadi `.trrunner` — *single source of truth* yang bisa dibaca AI mana pun. |
| 🤖 | **11 adapter + universal** | Cursor, Claude, Copilot/VS Code, Gemini, OpenCode, Kiro, Ollama, 9router, Nvidia NIM, Continue.dev, Windsurf, plus `.trrunner`. |
| 🏛️ | **Clean Architecture** | Alur `UI → State → UseCase → Repository → DataSource` dijaga ketat; UI dilarang menyentuh DataSource. |
| 🧹 | **Anti-Slop Filter** | Tanpa komentar di kode, tanpa boilerplate, tanpa penamaan generik, tanpa `if` bersarang, target maksimal 300 baris per file. |
| 🔐 | **Security Audit** | Zero hardcoded secrets, secure storage, HTTPS/TLS, dan panduan pengerasan rilis. |
| 🛑 | **Strict Execution** | AI tidak menjalankan project, build, atau operasi Git tanpa persetujuan eksplisit; `flutter analyze` selalu manual. |
| 🎯 | **Wizard interaktif** | Pilih aksi, bahasa, cakupan, dan platform AI lewat navigasi keyboard yang rapi — dengan fallback input bernomor. |
| 🪶 | **Zero dependency** | CLI berjalan murni dengan Node.js bawaan, tanpa paket tambahan dan tanpa telemetri. |

---

## 💡 Kenapa Proyek Ini Dibuat?

Seringkali AI menghasilkan kode Flutter yang:

- ❌ **Penuh boilerplate & slop** — memakai `StatefulWidget` dan `setState()` untuk data aplikasi.
- ❌ **Overengineered** — mencampur business logic, HTTP request, dan navigasi di dalam widget UI.
- ❌ **Mengabaikan keamanan** — hardcoded API key, token di `SharedPreferences`, dan tanpa audit.
- ❌ **Merusak visual** — refactor kode yang diam-diam mengubah padding, warna, atau layout.

**TRrunner** hadir sebagai pagar pembatas (*guardrails*) agar semua agen AI menghasilkan kode Flutter yang bersih, konsisten, terstruktur, dan aman — tanpa perlu mengulang instruksi yang sama di setiap chat.

> Hasil akhirnya bukan sekadar prompt, melainkan **file aturan yang dapat di-commit**, diaudit, dan dipakai ulang oleh seluruh tim.

---

## ⚡ Mulai Cepat

### 1. Prasyarat

| Kebutuhan | Versi / Catatan |
|:---|:---|
| **Node.js** | `>= 20.12.0` |
| **Project Flutter** | Direkomendasikan; aturan berfokus pada Flutter & Dart |
| **Terminal** | Mendukung tombol panah (`↑`/`↓`) dan raw mode |

> ℹ️ Flutter SDK **tidak diperlukan** untuk menjalankan CLI. Jika terminal tidak mendukung raw mode (mis. terminal IDE tertentu), wizard otomatis beralih ke input bernomor.

Cek versi Node:

```bash
node --version
```

### 2. Masuk ke Root Project

Buka terminal di **root project Flutter** Anda (folder yang berisi `pubspec.yaml`):

```bash
cd path/ke/project-anda
```

> 💡 Jangan jalankan dari folder repo skill ini. Wizard menolak cakupan *project* bila dijalankan di root repo TRrunner.

### 3. Jalankan Wizard

```bash
npx trrunner@latest
```

Jika diminta konfirmasi untuk mengunduh paket, ketik `y`.

> ℹ️ Jika paket belum tersedia di registry npm, gunakan [Alternatif: Jalankan dari Source](#6-alternatif-jalankan-dari-source).

### 4. Alur Wizard

```text
Install : Welcome → Aksi → Bahasa → Cakupan → Platform AI → Loading → Selesai
Remove  : Welcome → Aksi → Bahasa → Cakupan → Pilih file → Konfirmasi → Selesai
```

| Langkah | Yang Ditanyakan | Pilihan |
|:---:|:---|:---|
| **1. Aksi** | Install atau Remove | `Install` / `Remove` |
| **2. Bahasa** | Bahasa CLI & bahasa AI | Indonesia / English / Lainnya (bahasa kustom) |
| **3. Cakupan** | Lokasi pemasangan | Project lokal (folder saat ini) / Global (`~`) |
| **4. Platform AI** | Adapter yang dipasang | Multi-select checkbox (boleh lebih dari satu) |
| **5. Selesai** | Ringkasan | Daftar file yang dibuat |

> ℹ️ Langkah **Platform AI** hanya muncul pada alur **Install**. Pada alur **Remove**, wizard mendeteksi file yang terpasang, menampilkan checkbox, lalu meminta konfirmasi sebelum menghapus.

**Kontrol keyboard:**

| Tombol | Fungsi |
|:---:|:---|
| `↑` / `↓` | Pindah pilihan |
| `1`–`9` | Lompat cepat ke item (radio) |
| `Space` | Pilih / lepas item (checkbox) |
| `A` | Pilih semua / lepas semua (checkbox) |
| `Enter` | Konfirmasi |
| `Esc` / `Ctrl+C` | Batalkan |

> ℹ️ File `.trrunner` **selalu dibuat**. Adapter platform bersifat opsional dan hanya menambahkan file konfigurasi AI tambahan. Jika tidak ada adapter yang dicentang, wizard tetap memasang `.trrunner`.

### 5. Hasil Instalasi

Setelah selesai, wizard menampilkan daftar file yang dibuat, misalnya:

```text
✔ Selesai
  Cakupan   Project Lokal
  Folder    /path/ke/project-anda
  Bahasa    Bahasa Indonesia

File yang dibuat:
  → /path/ke/project-anda/.trrunner
  → /path/ke/project-anda/.cursorrules
```

Setelah `.trrunner` ada di project, **semua AI (Claude, Gemini, Cursor, Copilot, Codex, dll.) akan mendeteksi dan tunduk pada aturan tersebut.**

**Memperbarui aturan:** jalankan `npx trrunner` (atau `npx trrunner install`) lagi — file akan ditimpa dengan versi terbaru.

**Menghapus aturan:** jalankan `npx trrunner uninstall` (lihat [Perintah CLI](#-perintah-cli)).

### 6. Alternatif: Jalankan dari Source

Jika paket belum tersedia di registry atau Anda ingin memakai versi lokal:

```bash
git clone https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter.git
cd path/ke/project-flutter
node path/ke/Universal-AI-Coding-Skill-For-Flutter/trrunner/index.mjs
```

Wizard tetap berjalan sama. Tidak ada dependency yang perlu di-install.

---

## 🧭 Perintah CLI

| Perintah | Fungsi |
|:---|:---|
| `npx trrunner` | Wizard interaktif: Install / Remove. |
| `npx trrunner install` | Langsung masuk alur pemasangan / pembaruan. |
| `npx trrunner uninstall` | Langsung masuk alur penghapusan. |
| `npx trrunner --uninstall` / `-u` | Alias penghapusan. |
| `npx trrunner --help` / `-h` | Tampilkan bantuan. |
| `npx trrunner --version` / `-v` | Tampilkan versi CLI. |

**Alur Remove** mendeteksi file TRrunner yang sudah terpasang pada cakupan yang dipilih, lalu menampilkan checkbox untuk memilih file yang ingin dihapus. Folder kosong yang ditinggalkan akan dibersihkan otomatis.

> ⚠️ Perintah `Remove` menghapus file aturan yang terpasang (`.trrunner`, adapter, dan skill), bukan kode project Anda.

---

## 📦 Cakupan Instalasi

| Cakupan | Lokasi Tujuan | Cocok Untuk | Catatan |
|:---|:---|:---|:---|
| **Project Lokal** | Folder saat ini (`process.cwd()`) | Satu repository / tugas tertentu | Aturan hanya berlaku di project tersebut; aman untuk di-commit. |
| **Global** | Home directory (`~`) | Semua project di komputer ini | Berlaku lintas project; tidak ikut ter-commit ke repository mana pun. |

> 💡 Untuk kerja tim, gunakan **Project Lokal** lalu commit `.trrunner` (dan adapter pilihan) agar seluruh anggota tim memakai standar yang sama.

---

## 📁 File yang Dihasilkan

`.trrunner` adalah bundel lengkap yang dibangun dari `.draft`. Adapter lain berisi ringkasan aturan + rujukan ke `.trrunner`, atau salinan bundel penuh sesuai kebutuhan platform.

| Platform | File (relatif ke cakupan) | Isi |
|:---|:---|:---|
| **Universal** | `.trrunner` | Bundel penuh — selalu dibuat |
| **Cursor** | `.cursorrules` | Ringkasan + rujukan |
| **Claude** | `CLAUDE.md`<br/>`.claude/skills/universal-ai-coding/SKILL.md` | Ringkasan + bundel penuh |
| **GitHub Copilot / VS Code** | `.github/copilot-instructions.md` | Ringkasan + rujukan |
| **Gemini / Antigravity** | `.gemini/skills/universal-ai-coding/SKILL.md` | Bundel penuh |
| **OpenCode** | `.opencode/skills/universal-ai-coding/SKILL.md`<br/>`.opencode/instructions.md` | Bundel penuh |
| **Kiro AI** | `.kiro/rules.md` | Bundel penuh |
| **Ollama** | `Modelfile.trrunner` | Modelfile siap `ollama create` |
| **9router / OmniRoute** | `.omniroute/system-prompt.txt`<br/>`trrunner-system-prompt.txt` | Bundel penuh |
| **Nvidia NIM / AI Workbench** | `.nvidia/prompt.md` | Bundel penuh |
| **CommandCode / Continue.dev** | `.continue/rules/trrunner.md` | Bundel penuh |
| **Windsurf Cascade** | `.windsurfrules` | Ringkasan + rujukan |

> ℹ️ Pada cakupan **Global**, OpenCode juga menulis salinan skill ke `~/.config/opencode/skills/universal-ai-coding/SKILL.md` agar terbaca oleh konfigurasi OpenCode global.

---

## 🔄 Bagaimana Cara Kerjanya?

<p align="center">
  <img src="https://raw.githubusercontent.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/main/assets/trrunner-pipeline.svg" alt="Alur .draft → trrunner → .trrunner → AI Agents" width="100%" />
</p>

1. **Sumber** — `.draft/CODING_RULES_byTheRabdal.md` adalah aturan master dan satu-satunya sumber bundel.
2. **Build** — CLI `trrunner` membaca aturan master, menambahkan direktif bahasa & cakupan, lalu menyusun satu bundel deterministik.
3. **Output** — `.trrunner` ditulis ke root project (atau home directory untuk cakupan Global).
4. **Konsumsi** — Setiap agen AI membaca `.trrunner` langsung atau melalui adapter native yang dipilih.

**Yang dibundel dan yang tidak:**

| Bagian | Peran | Ikut dibundel ke `.trrunner`? |
|:---|:---|:---:|
| `.draft/CODING_RULES_byTheRabdal.md` | Aturan master | ✅ Ya |
| `SKILL.md` | Dokumentasi pendukung untuk repo | ❌ Tidak |
| `references/` | Dokumentasi teknis pendukung | ❌ Tidak |
| `trrunner/` | CLI pembangun bundel | — |

> `SKILL.md` dan `references/` tetap tersedia sebagai dokumentasi di repo, tetapi tidak ikut dibundel. Jika terjadi perbedaan, `.draft` selalu menang.

---

## 🏛️ Pilar Standar Utama

> **Sumber otoritatif:** seluruh pilar di bawah ini adalah ringkasan dari aturan master `.draft/CODING_RULES_byTheRabdal.md`. Jika ada perbedaan, `.draft` selalu menang.

### 1. Standar Wajib Flutter & Dart

- **Standar `StatelessWidget`** — `StatefulWidget` hanya untuk state dan lifecycle yang murni milik UI (`AnimationController`, `TextEditingController`, `FocusNode`, `ScrollController`); `setState()` hanya untuk state visual lokal.
- **Pemisahan state** — `Provider` (default tugas), `BLoC` / `Riverpod` (enterprise), atau ikuti state management yang sudah dipakai project (termasuk `GetX` dengan aturan ketat tanpa logic UI/navigasi di controller). Tidak boleh mencampur state management berbeda pada satu domain.
- **Animasi bersih** — prioritaskan animasi implisit (`AnimatedContainer`, `AnimatedOpacity`, `AnimatedSwitcher`, `AnimatedCrossFade`). Jika `AnimationController` dibutuhkan, kelola di `StatefulWidget` dan pastikan `dispose()`.
- **Performa** — hindari parsing/sorting/I/O di `build()`, gunakan `ListView.builder` untuk list panjang, dan ukur di profile mode sebelum mengklaim peningkatan performa.
- **Service locator** — gunakan `get_it` secara terpusat jika sudah menjadi pilihan atau dibutuhkan skala project.

### 2. Alur Arsitektur Berlapis

Setiap fitur mengikuti pola pemisahan tanggung jawab yang ketat:

```mermaid
sequenceDiagram
    autonumber
    actor User as Pengguna
    participant UI as Presentation (Widget)
    participant State as State (Provider / BLoC)
    participant UC as Domain (UseCase)
    participant Repo as Domain (Repository Interface)
    participant Data as Data (Repository Impl & DataSource)

    User->>UI: Interaksi (Tap Button)
    UI->>State: context.read<T>().action()
    State->>UC: execute(params)
    UC->>Repo: getData()
    Repo->>Data: fetchFromRemote / LocalCache
    Data-->>Repo: Return DTO / Model
    Repo-->>UC: Return Entity
    UC-->>State: Success / Failure
    State-->>UI: notifyListeners() / emit(State)
    UI-->>User: Tampilan Terupdate (Loading/Success/Error)
```

> **Larangan keras:** widget atau state dilarang mengakses DataSource secara langsung.

### 3. Anti-Slop Filter

AI dilarang menghasilkan kode yang "terlihat seperti buatan AI":

- Tidak ada komentar di dalam kode.
- Target maksimal 300 baris per file source code; pecah berdasarkan tanggung jawab bila perlu.
- Satu statement atau deklarasi per baris, blok multi-line dengan `{}`, object/list/parameter multi-item satu per baris, dan tanpa ternary bersarang.
- Dilarang `if` bersarang (termasuk di dalam blok `else`); gunakan guard clause, gabungkan kondisi, `switch`, atau pisahkan ke method. Rantai `else if` diperbolehkan.
- Tidak ada nama variabel generik seperti `data1`, `temp`, atau `myHandler`.
- Tidak ada fallback silent yang menyembunyikan error.
- Jangan mengarang file, API, atau konfigurasi; tanyakan jika target tidak ada atau konteks ambigu.
- Gunakan patch minimal dan jangan mengulang kode yang tidak berubah.
- UI tidak boleh generik dengan layout membosankan.

### 4. Security Audit Engine

- **Zero hardcoded secrets** — dilarang meletakkan token, API key, atau password di kode sumber.
- **Penyimpanan aman** — data rahasia wajib memakai secure storage, bukan `SharedPreferences` (contoh: `flutter_secure_storage`).
- **Network resilience** — wajib HTTPS/TLS, timeout request, retry dengan backoff hanya untuk operasi aman diulang, dan sanitasi input/respons. Detail pengerasan seperti certificate pinning ada di [`references/security-audit.md`](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/references/security-audit.md).
- **Obfuscation** — detail pengerasan rilis (`--obfuscate --split-debug-info`) ada di [`references/security-audit.md`](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/references/security-audit.md).

### 5. Batasan Eksekusi & Persetujuan

AI **tidak boleh menjalankan project, build, atau run aplikasi tanpa persetujuan eksplisit**, dan **tidak boleh menjalankan `flutter analyze`** karena pemeriksaan itu dilakukan manual oleh pemilik project.

- AI melakukan inspeksi dan review statis; `flutter analyze` dijalankan manual oleh pemilik project.
- Eksekusi **Test Automation** dan **Security Audit Skill** oleh AI wajib mendapatkan persetujuan eksplisit pengguna (setelah AI menjelaskan jenis, cakupan, dan perintahnya).
- Operasi Git yang mengubah repository (commit, push, merge, rebase, reset, stash, ganti branch) maupun hapus/pindah/rename file juga wajib persetujuan eksplisit pengguna.

---

## ⚖️ Perbandingan Sebelum & Sesudah

Berikut perbedaan nyata antara kode yang biasa dihasilkan AI default (*AI Slop*) dibandingkan kode setelah menerapkan standar **TRrunner**.

### 1. State Management & Widget Lifecycle

<table>
<tr>
<th width="50%">❌ Sebelum (AI Slop Default)</th>
<th width="50%">✅ Sesudah (Standar TRrunner)</th>
</tr>
<tr>
<td>

```dart
class ProductPage extends StatefulWidget {
  @override
  _ProductPageState createState() => _ProductPageState();
}

class _ProductPageState extends State<ProductPage> {
  List data = [];
  bool isLoading = false;

  @override
  void initState() {
    super.initState();
    fetchProducts();
  }

  Future<void> fetchProducts() async {
    setState(() => isLoading = true);
    final res = await http.get(Uri.parse('https://api.com/items'));
    setState(() {
      data = jsonDecode(res.body);
      isLoading = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    return isLoading
        ? CircularProgressIndicator()
        : ListView.builder(
            itemCount: data.length,
            itemBuilder: (context, index) => Text(data[index]['name']),
          );
  }
}
```

</td>
<td>

```dart
class ProductScreen extends StatelessWidget {
  const ProductScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = context.watch<ProductProvider>();

    return Scaffold(
      appBar: AppBar(title: const Text('Produk')),
      body: switch (state.status) {
        ProductStatus.loading => const Center(
            child: CircularProgressIndicator(),
          ),
        ProductStatus.empty => const Center(
            child: Text('Belum ada produk tersedia.'),
          ),
        ProductStatus.error => Center(
            child: Text('Error: ${state.errorMessage}'),
          ),
        ProductStatus.success => ListView.builder(
            itemCount: state.products.length,
            itemBuilder: (context, index) => ProductCard(
              product: state.products[index],
            ),
          ),
      },
    );
  }
}
```

</td>
</tr>
<tr>
<td>
🔴 <b>Kelemahan:</b> HTTP call di <code>initState</code>, data aplikasi disimpan di <code>setState</code>, status empty/error tidak ditangani, dan satu perubahan memicu rebuild seluruh halaman.
</td>
<td>
🟢 <b>Keunggulan:</b> UI tetap stateless, state dikelola Provider, dan setiap status (loading, empty, error, success) punya tampilan yang jelas serta mudah diuji.
</td>
</tr>
</table>

---

### 2. Arsitektur Data Flow (Clean Architecture)

<table>
<tr>
<th width="50%">❌ Sebelum: Spaghetti Code</th>
<th width="50%">✅ Sesudah: Clean Architecture Berlapis</th>
</tr>
<tr>
<td>

```dart
ElevatedButton(
  onPressed: () async {
    final res = await http.post(
      Uri.parse('https://api.com/pay'),
      headers: {'Authorization': 'Bearer hardcoded_secret_token_123'},
      body: {'amount': 50000},
    );
    if (res.statusCode == 200) {
      Navigator.pushNamed(context, '/success');
    }
  },
  child: const Text('Bayar Sekarang'),
)
```

</td>
<td>

```dart
ElevatedButton(
  onPressed: () {
    context.read<PaymentProvider>().processPayment(
      amount: 50000,
    );
  },
  child: const Text('Bayar Sekarang'),
)
```

</td>
</tr>
<tr>
<td>
🔴 <b>Kelemahan:</b> token hardcoded rawan bocor, logic pembayaran tidak bisa diuji terpisah, dan widget melanggar Single Responsibility.
</td>
<td>
🟢 <b>Keunggulan:</b> alur <code>UI → PaymentProvider → ProcessPaymentUseCase → PaymentRepository → RemotePaymentDataSource</code> terjaga; dependensi dikelola rapi.
</td>
</tr>
</table>

---

### 3. Keamanan & Manajemen Kredensial

| Area Keamanan | ❌ Sebelum (AI Slop Default) | ✅ Sesudah (Standar TRrunner) |
| :--- | :--- | :--- |
| **Penyimpanan Token** | Disimpan di `SharedPreferences` biasa (file XML/Plist mentah tanpa enkripsi). | Menggunakan secure storage (mis. `FlutterSecureStorage`) yang terintegrasi dengan **Android Keystore** & **iOS Keychain**. |
| **Secret / API Keys** | Hardcoded langsung di source code (`const apiKey = "sk_live_123"`). | Disimpan di backend / secret manager (`--dart-define` dan `.env` yang ikut dibundel tetap tidak aman untuk secret). |
| **Network Security** | HTTP polos tanpa TLS, timeout tidak ditentukan, tanpa retry backoff. | Wajib HTTPS/TLS, timeout eksplisit, retry terbatas untuk operasi idempoten, dan sanitasi respons. |
| **Release Build** | Build binary polos tanpa obfuscation (mudah di-reverse engineer via jadx / hopper). | Obfuscation + split debug info (`--obfuscate --split-debug-info=symbols/`). |

---

### 4. Layout, Responsivitas & Animasi

<table>
<tr>
<th width="50%">❌ Sebelum (Rawan Bug & Boros Rebuild)</th>
<th width="50%">✅ Sesudah (Stabil & Performa Tinggi)</th>
</tr>
<tr>
<td>

```dart
SingleChildScrollView(
  child: Column(
    children: [
      const Text('Daftar Item'),
      Expanded(
        child: ListView(
          children: const [
            ProductCard(),
          ],
        ),
      ),
    ],
  ),
)
```

</td>
<td>

```dart
Column(
  children: [
    const Text('Daftar Item'),
    Expanded(
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: const [
          ProductCard(),
        ],
      ),
    ),
  ],
)
```

</td>
</tr>
<tr>
<td>
🔴 <b>Kelemahan:</b> <code>Expanded</code> di dalam scroll view memicu error <i>unbounded height</i>; <code>AnimationController</code> manual tanpa <code>dispose()</code> berpotensi memory leak.
</td>
<td>
🟢 <b>Keunggulan:</b> constraint jelas dan bebas overflow; animasi memakai widget implisit seperti <code>AnimatedContainer</code> sehingga lifecycle controller tidak perlu dikelola manual.
</td>
</tr>
</table>

---

## 📂 Struktur Proyek

```text
Universal-AI-Coding-Skill-For-Flutter/
├── .draft/
│   └── CODING_RULES_byTheRabdal.md  # Aturan master; satu-satunya sumber bundel .trrunner
├── SKILL.md                         # Dokumentasi pendukung (tidak dibundel)
├── references/                      # Dokumentasi teknis pendukung (tidak dibundel)
│   ├── flutter-standards.md         # Aturan wajib Flutter & Dart
│   ├── architecture.md              # Clean Architecture (Presentation, Domain, Data)
│   ├── coding-standards.md          # Standar penulisan & clean code
│   ├── refactoring.md               # Pedoman refactoring & larangan perubahan visual
│   ├── scalability.md               # Skalabilitas, performa & modularisasi
│   ├── security-audit.md            # Standar audit keamanan kode
│   ├── strict-execution.md          # Ketentuan Strict Execution Mode
│   └── anti-slop.md                 # Ringkasan filter anti-slop
├── trrunner/                        # Zero-dependency CLI generator (.trrunner)
│   ├── index.mjs                    # Entry point & wizard CLI
│   ├── builder.mjs                  # Pembuat bundel .trrunner
│   ├── adapters.mjs                 # Definisi adapter platform AI
│   ├── installer.mjs                # Proses install & uninstall
│   ├── ui.mjs                       # Komponen tampilan terminal
│   ├── i18n.mjs                     # Teks antarmuka (ID/EN)
│   ├── package.json                 # Metadata paket & sumber versi
│   ├── prepare-package.mjs          # Menyiapkan sumber aturan saat pengemasan
│   ├── README.md                    # Dokumentasi paket CLI
│   └── LICENSE                      # Lisensi paket
└── assets/                          # Banner & diagram alur (SVG)
    ├── trrunner-banner.svg          # Banner utama README
    └── trrunner-pipeline.svg        # Diagram alur .draft → .trrunner → AI
```

> `.draft/CODING_RULES_byTheRabdal.md` adalah satu-satunya sumber bundel `.trrunner`. `SKILL.md` dan `references/` hanya dokumentasi pendukung dan tidak ikut dibundel.

---

## 🤖 Dukungan Agen & Ekosistem AI

Dengan menjalankan `npx trrunner` dan memilih platform yang diinginkan, **TRrunner** otomatis men-generate file konfigurasi dan adapter native untuk ekosistem AI berikut:

| Platform AI | File / Adapter Otomatis | Status Dukungan |
|:---|:---|:---:|
| **Cursor** | `.cursorrules` | ✅ Penuh (Native) |
| **Claude (Code & Desktop)** | `CLAUDE.md` & `.claude/skills/` | ✅ Penuh (Native) |
| **GitHub Copilot & VS Code** | `.github/copilot-instructions.md` | ✅ Penuh (Native) |
| **Google Antigravity & Gemini CLI** | `.gemini/skills/universal-ai-coding/` | ✅ Penuh (Native) |
| **OpenCode** | `.opencode/skills/` & `instructions.md` | ✅ Penuh (Native) |
| **Kiro AI** | `.kiro/rules.md` | ✅ Penuh (Native) |
| **Ollama (Local LLM)** | `Modelfile.trrunner` (Ollama Model Builder) | ✅ Penuh (Native) |
| **9router & OmniRoute** | `.omniroute/` & `trrunner-system-prompt.txt` | ✅ Penuh (Native) |
| **Nvidia NIM & AI Workbench** | `.nvidia/prompt.md` | ✅ Penuh (Native) |
| **CommandCode & Continue.dev** | `.continue/rules/trrunner.md` | ✅ Penuh (Native) |
| **Windsurf Cascade** | `.windsurfrules` | ✅ Penuh (Native) |
| **Universal Master** | `.trrunner` (Single Source of Truth) | ✅ Penuh (Semua AI) |

> ℹ️ Agen lain yang tidak memiliki adapter khusus (mis. Codex) tetap dapat membaca `.trrunner` langsung sebagai sumber aturan.

---

## ❓ FAQ & Troubleshooting

<details>
<summary><b>Apakah TRrunner mengubah kode project saya?</b></summary>

Tidak. CLI hanya **menulis file aturan** (`.trrunner` dan adapter yang dipilih). CLI tidak memodifikasi source code, tidak menjalankan project, dan tidak menjalankan build.
</details>

<details>
<summary><b>Apa bedanya <code>.trrunner</code> dengan adapter lain?</b></summary>

`.trrunner` adalah **bundel lengkap** berisi seluruh aturan dari `.draft`. Adapter seperti `.cursorrules` atau `CLAUDE.md` berisi **ringkasan + rujukan** ke `.trrunner` (beberapa adapter menyalin bundel penuh). Keduanya dibuat otomatis oleh wizard.
</details>

<details>
<summary><b>Apakah CLI mengirim data atau memakai telemetri?</b></summary>

Tidak. CLI hanya menulis file secara lokal: tanpa dependency, tanpa request jaringan saat dijalankan, dan tanpa telemetri. CLI membaca `.draft` lalu menulis file aturan ke disk.
</details>

<details>
<summary><b>Haruskah file hasil generate di-commit?</b></summary>

Untuk kerja tim, ya — commit `.trrunner` dan adapter yang dipakai agar seluruh anggota tim dan CI memakai standar yang sama. Untuk eksperimen pribadi, Anda bisa memasukkannya ke `.gitignore`.
</details>

<details>
<summary><b>Pilih cakupan Project atau Global?</b></summary>

Pilih **Project** untuk aturan spesifik satu repository. Pilih **Global** jika ingin aturan yang sama berlaku di semua project pada komputer Anda. Lihat [Cakupan Instalasi](#-cakupan-instalasi).
</details>

<details>
<summary><b>Muncul error saat memilih cakupan Project</b></summary>

Wizard menolak cakupan Project jika dijalankan di root repo TRrunner ini. Jalankan dari root project Flutter target (folder yang berisi `pubspec.yaml`), atau pilih cakupan Global.
</details>

<details>
<summary><b>Wizard tidak merespons tombol panah</b></summary>

Pastikan terminal mendukung raw mode. Jika tidak (mis. terminal IDE atau CI), wizard otomatis memakai input bernomor: ketik angka item, pisahkan dengan koma, atau ketik `all` / `none`.
</details>

<details>
<summary><b>AI tetap tidak mengikuti aturan. Apa yang salah?</b></summary>

Pastikan `.trrunner` berada di **root project**. Beberapa agen hanya membaca file adapter spesifik (mis. `.cursorrules` atau `.github/copilot-instructions.md`), jadi pasang adapter yang sesuai. Setelah itu, mulai sesi/chat baru agar agen membaca ulang konteks.
</details>

<details>
<summary><b>Bagaimana memperbarui aturan ke versi terbaru?</b></summary>

Jalankan `npx trrunner` atau `npx trrunner install` lagi di project yang sama. File aturan akan ditimpa dengan bundel terbaru.
</details>

<details>
<summary><b>Bagaimana menghapus aturan yang sudah terpasang?</b></summary>

Jalankan `npx trrunner uninstall`, pilih cakupan, lalu centang file yang ingin dihapus. Folder kosong yang ditinggalkan akan dibersihkan otomatis.
</details>

<details>
<summary><b>Kenapa butuh Node.js 20.12+?</b></summary>

CLI memakai fitur Node.js modern (ESM, `fs.cp`, dan API terminal) yang stabil pada versi tersebut. Tidak ada dependency tambahan.
</details>

<details>
<summary><b>Apakah saya perlu Flutter SDK untuk menjalankan CLI?</b></summary>

Tidak. CLI hanya menulis file aturan. Flutter SDK dibutuhkan untuk mengembangkan project Flutter yang akan memakai aturan tersebut.
</details>

---

## 🤝 Kontribusi

Kontribusi sangat terbuka — baik untuk aturan, adapter baru, maupun perbaikan CLI.

1. Fork repository dan buat branch terpisah.
2. Ubah aturan di `.draft/CODING_RULES_byTheRabdal.md` (sumber otoritatif) atau kode CLI di `trrunner/`.
3. Jaga `SKILL.md` dan `references/` tetap selaras sebagai dokumentasi pendukung.
4. Uji CLI secara manual pada project Flutter percobaan — jangan mengandalkan file generated.
5. Buka pull request dengan ringkasan perubahan, alasan, dan dampaknya.

> Jangan mengubah isi `trrunner/resources/` secara manual; folder itu dibuat ulang oleh `prepare-package.mjs` saat `npm pack`.

Jika menemukan bug atau ingin mengusulkan aturan baru, buka [issue](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/issues) terlebih dahulu agar solusinya bisa didiskusikan.

---

## ☕ Dukung Saya

Jika **TRrunner** membantu pekerjaan Anda, dukung pengembangannya melalui Tiptap. Setiap dukungan sangat berarti untuk menjaga proyek ini terus diperbarui. 🙏

<p align="center">
  <a href="https://tiptap.gg/therabdal">
    <img src="https://img.shields.io/badge/☕%20Dukung%20TheRabdal-tiptap.gg%2Ftherabdal-FF5E5B?style=for-the-badge" alt="Dukung TheRabdal di Tiptap" />
  </a>
</p>

---

## 📄 Lisensi

Didistribusikan di bawah lisensi **MIT License**. Lihat file [LICENSE](LICENSE) untuk informasi lebih lanjut.

---

<p align="center">
  Dibuat dengan ❤️ untuk ekosistem developer Flutter yang mendambakan kode berkualitas tinggi dari AI.
</p>

<p align="center">
  <a href="#trrunner">⬆️ Kembali ke atas</a> · <a href="https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter">GitHub</a> · <a href="https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/issues">Issues</a>
</p>
