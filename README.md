<p align="center">
  <img src="assets/trrunner-banner.svg" alt="TRrunner — Universal AI Coding Skill For Flutter" width="100%" />
</p>

<div align="center">

# 🚀 TRrunner

### Universal AI Coding Skill For Flutter

**Standar AI coding presisi tinggi untuk ekosistem Flutter & Dart.**  
Menggabungkan **Clean Architecture**, **Anti-Slop**, **Security Audit**, dan **Strict Execution Mode** ke dalam satu file standar `.trrunner` yang dapat dipahami oleh AI mana pun.

[![Flutter](https://img.shields.io/badge/Flutter-%2302569B.svg?style=for-the-badge&logo=Flutter&logoColor=white)](https://flutter.dev)
[![Dart](https://img.shields.io/badge/Dart-%230175C2.svg?style=for-the-badge&logo=dart&logoColor=white)](https://dart.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20.12%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](package.json)
[![TRrunner](https://img.shields.io/badge/TRrunner-v1.5.3-blue.svg?style=for-the-badge)](package.json)
[![Zero Dependency](https://img.shields.io/badge/Dependencies-0-brightgreen?style=for-the-badge)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![AI Ecosystem](https://img.shields.io/badge/Multi--Platform-Cursor%20%7C%20Claude%20%7C%20Copilot%20%7C%20Gemini%20%7C%20OpenCode%20%7C%20Ollama-blueviolet?style=for-the-badge)](#-dukungan-agen--ekosistem-ai)

</div>

---

<div align="center">

[✨ Fitur](#-fitur-utama) · [🎯 Dua Cara](#-dua-cara-menghubungkan) · [🔌 MCP](#-integrasi-mcp) · [🧭 CLI](#-mulai-cepat) · [📦 Output](#-file-yang-dihasilkan) · [🏛️ Aturan](#-pilar-standar-utama) · [❓ FAQ](#-faq--troubleshooting)

</div>

---

## 🎯 Dua Cara Menghubungkan

TRrunner bisa dipakai lewat **MCP** (agent membaca aturan secara langsung) atau **CLI** (aturan ditulis ke project). Keduanya memakai sumber aturan yang sama, jadi pilih yang paling cocok.

| | 🔌 MCP | 🧭 CLI |
|:---:|:---|:---|
| **Dijalankan oleh** | Agent AI | Anda di terminal |
| **Satu baris** | `npx -y trrunner mcp` | `npx trrunner` |
| **Hasil** | Aturan dibaca lewat tool, tanpa menulis file | `.trrunner` + adapter ditulis ke project |
| **Cocok untuk** | Cursor, Claude, OpenCode, agent MCP lainnya | Setup sekali, kerja tim, atau mesin tanpa MCP |
| **Panduan** | [Integrasi MCP](#-integrasi-mcp) | [Mulai Cepat](#-mulai-cepat) |

```mermaid
flowchart LR
    A[TRrunner] --> B{Mode}
    B -->|MCP| C[Agent memanggil tool]
    B -->|CLI| D[.trrunner di project]
    C --> E[Aturan selalu terbaru]
    D --> F[Dibaca otomatis oleh agent]
```

> 💡 **MCP** untuk aturan yang selalu segar tanpa generate file. **CLI** untuk aturan yang ikut ter-commit dan tetap bekerja tanpa konfigurasi MCP.

---

## 📖 Daftar Isi

- [🎯 Dua Cara Menghubungkan](#-dua-cara-menghubungkan)
- [✨ Fitur Utama](#-fitur-utama)
- [💡 Kenapa Proyek Ini Dibuat?](#-kenapa-proyek-ini-dibuat)
- [⚡ Mulai Cepat](#-mulai-cepat)
  - [0. Prasyarat](#0-prasyarat)
  - [1. Tanpa Instalasi](#1-tanpa-instalasi)
  - [2. Masuk ke Project Flutter](#2-masuk-ke-project-flutter)
  - [3. Jalankan Wizard](#3-jalankan-wizard)
  - [4. Pilih Aksi](#4-pilih-aksi)
  - [5. Pilih Bahasa](#5-pilih-bahasa)
  - [6. Pilih Cakupan](#6-pilih-cakupan)
  - [7. Pilih Platform AI](#7-pilih-platform-ai)
  - [8. Tunggu & Verifikasi](#8-tunggu--verifikasi)
  - [9. Setelah Instalasi](#9-setelah-instalasi)
  - [10. Update atau Hapus](#10-update-atau-hapus)
- [🧭 Perintah CLI](#-perintah-cli)
- [📦 Cakupan Instalasi](#-cakupan-instalasi)
- [📁 File yang Dihasilkan](#-file-yang-dihasilkan)
- [🔄 Bagaimana Cara Kerjanya?](#-bagaimana-cara-kerjanya)
- [🔌 Integrasi MCP](#-integrasi-mcp)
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
- [📄 Lisensi](#-lisensi)

---

## ✨ Fitur Utama

| | Fitur | Penjelasan |
|:---:|:---|:---|
| 🧩 | **Satu file, semua aturan** | Semua standar dibundel menjadi `.trrunner` — *single source of truth* yang bisa dibaca AI mana pun. |
| 🤖 | **11 platform + universal** | Cursor, Claude, Copilot/VS Code, Gemini, OpenCode, Kiro, Ollama, 9router, Nvidia NIM, Continue.dev, Windsurf, plus `.trrunner`. |
| 🏛️ | **Clean Architecture** | Alur `UI → State → UseCase → Repository → DataSource` dijaga ketat; UI dilarang menyentuh DataSource. |
| 🧹 | **Anti-Slop Filter** | Tanpa komentar di kode, tanpa boilerplate, tanpa penamaan generik, maksimal 300 baris per file. |
| 🔐 | **Security Audit** | Zero hardcoded secrets, secure storage, HTTPS, dan panduan pengerasan rilis. |
| 🛑 | **Strict Execution** | AI tidak menjalankan project, `flutter analyze`, build, atau operasi Git tanpa persetujuan eksplisit. |
| 🎯 | **Wizard interaktif** | Pilih aksi, bahasa, cakupan, dan platform AI lewat navigasi keyboard yang rapi. |
| 🔌 | **MCP server** | Agent dapat membaca aturan dan membangun bundel `.trrunner` lewat protokol MCP (read-only). |
| 🪶 | **Zero dependency** | CLI berjalan murni dengan Node.js bawaan — tanpa paket tambahan. |

---

## 💡 Kenapa Proyek Ini Dibuat?

Seringkali AI menghasilkan kode Flutter yang:

- ❌ **Penuh Boilerplate & Slop**: Menggunakan `StatefulWidget` dan `setState()` sembarangan.
- ❌ **Overengineered**: Mencampur logika bisnis, HTTP request, dan navigasi langsung di dalam Widget UI.
- ❌ **Mengabaikan Keamanan**: Hardcoded API keys, data sensitif disimpan di storage biasa, dan tanpa audit SAST.
- ❌ **Perubahan Visual Merusak**: Melakukan refactor kode yang mengubah padding, warna, atau layout tanpa disadari.

**Universal AI Coding Skill For Flutter** hadir sebagai pagar pembatas (*guardrails*) ketat agar semua agen AI menghasilkan kode Flutter kelas enterprise yang bersih, konsisten, terstruktur, dan aman.

---

## ⚡ Mulai Cepat

Jalur ini memakai **CLI**: aturan ditulis ke project Anda sebagai `.trrunner` dan adapter. Ingin agent membaca aturan lewat MCP? Lompat ke [Integrasi MCP](#-integrasi-mcp).

> **TL;DR — 30 detik**
>
> ```bash
> cd /path/ke/project-flutter
> npx trrunner
> ```
>
> Pilih `Install → Bahasa → Cakupan → Platform AI`, lalu tekan `Enter`.

```mermaid
flowchart LR
    A[npx trrunner] --> B[Masuk root project]
    B --> C[Jalankan trrunner]
    C --> D[Aksi]
    D --> E[Bahasa]
    E --> F[Cakupan]
    F --> G[Platform AI]
    G --> H[Verifikasi file]
```

### 0. Prasyarat

| Kebutuhan | Versi / Catatan |
|:---|:---|
| **Node.js** | `>= 20.12.0` |
| **Project Flutter** | Direkomendasikan; aturan berfokus pada Flutter & Dart |
| **Terminal** | Mendukung tombol panah (`↑`/`↓`) dan raw mode |

```bash
node --version
```

Pastikan hasilnya `v20.12.0` atau lebih baru.

### 1. Tanpa Instalasi

Tidak perlu `npm install`. Cukup jalankan:

```bash
npx trrunner
```

Pertama kali, `npx` menanyakan konfirmasi unduh. Tambahkan `-y` untuk melewatinya:

```bash
npx -y trrunner
```

> 💡 `npx` mengunduh versi terbaru dari npm lalu menjalankannya langsung. Tidak ada paket yang tertinggal di komputer Anda.

### 2. Masuk ke Project Flutter

Wizard harus dijalankan dari **root project** (folder yang berisi `pubspec.yaml`), bukan dari folder `lib/`.

```bash
cd /path/ke/project-flutter-anda
ls pubspec.yaml
```

Di Windows PowerShell:

```powershell
cd C:\Projects\my_app
Test-Path pubspec.yaml
```

> ⚠️ Jangan jalankan dari root repo TRrunner. Wizard menolak cakupan **Project** di lokasi itu.

### 3. Jalankan Wizard

```bash
npx trrunner
```

Tampilan awal yang muncul (kurang lebih):

```text
  ╭──────────────────────────────────────────────────────────╮
  │  TRrunner v1.5.3                                         │
  │  Universal AI Coding Skill for Flutter                   │
  │  Clean code • Anti-slop • Security • Strict execution    │
  ╰──────────────────────────────────────────────────────────╯
```

### 4. Pilih Aksi

| Pilihan | Fungsi |
|:---|:---|
| **Install** | Memasang aturan baru atau memperbarui yang sudah ada. |
| **Remove** | Menghapus aturan/adapter yang sudah terpasang. |

Gunakan `↑`/`↓` lalu `Enter`, atau tekan `1`/`2`.

### 5. Pilih Bahasa

| Pilihan | Bahasa CLI | Bahasa aturan |
|:---|:---|:---|
| **Bahasa Indonesia** | Indonesia | Indonesia |
| **English** | English | English |
| **Lainnya / Other** | English | Bahasa kustom yang Anda ketik |

Pilihan **Lainnya** meminta nama bahasa AI (mis. `Japanese`). Kosongkan untuk memakai English.

### 6. Pilih Cakupan

| Cakupan | Lokasi | Cocok untuk |
|:---|:---|:---|
| **Project Lokal** | Folder saat ini | Satu repository / tugas |
| **Global** | Home directory (`~`) | Semua project di komputer |

> 💡 Untuk kerja tim, pilih **Project Lokal** lalu commit `.trrunner` agar standar ikut tersimpan di repository.

### 7. Pilih Platform AI

Centang satu atau lebih adapter. `.trrunner` **selalu dibuat** meskipun tidak ada adapter yang dipilih.

```text
◆ Pilih platform AI (file .trrunner selalu dibuat)
  › [✓] Cursor (.cursorrules)
    [✓] Claude (CLAUDE.md & .claude/skills/)
    [ ] GitHub Copilot & VS Code (.github/copilot-instructions.md)
  ℹ Aturan otomatis untuk Cursor AI IDE
  └ 2 platform dipilih • ↑/↓: pindah • Space: pilih • A: semua • Enter: konfirmasi • Esc: batal
```

**Kontrol keyboard (berlaku di semua menu):**

| Tombol | Fungsi |
|:---:|:---|
| `↑` / `↓` | Pindah pilihan |
| `1`–`9` | Lompat cepat ke item (radio) |
| `Space` | Pilih / lepas item (checkbox) |
| `A` | Pilih semua / lepas semua (checkbox) |
| `Enter` | Konfirmasi / lanjut |
| `Esc` / `Ctrl+C` | Batalkan |

Daftar file per platform ada di [File yang Dihasilkan](#-file-yang-dihasilkan).

### 8. Tunggu & Verifikasi

Wizard menampilkan 7 tahap loading, lalu ringkasan file:

```text
✔ Selesai
  Cakupan   Project Lokal
  Folder    /path/ke/project-anda
  Bahasa    Bahasa Indonesia

File yang dibuat:
  → /path/ke/project-anda/.trrunner
  → /path/ke/project-anda/.cursorrules
```

Verifikasi dari terminal:

```bash
ls -a
```

Di Windows PowerShell:

```powershell
Get-ChildItem -Force
```

Minimal harus ada `.trrunner`. File adapter mengikuti platform yang Anda centang.

### 9. Setelah Instalasi

1. **Mulai sesi/chat baru** di agent AI agar file aturan dibaca ulang.
2. **Commit** `.trrunner` dan adapter pilihan bila digunakan untuk tim.
3. **Opsional:** hubungkan agent lewat [MCP](#-integrasi-mcp) untuk membaca aturan secara dinamis.

> ⚠️ Menjalankan wizard lagi akan **menimpa** `.trrunner` dan adapter yang dipilih. Simpan perubahan manual di tempat lain bila perlu.

### 10. Update atau Hapus

**Update** — jalankan wizard lagi dan pilih `Install`:

```bash
npx trrunner install
```

**Hapus** — jalankan:

```bash
npx trrunner uninstall
```

Alur hapus: pilih cakupan → wizard mendeteksi file terpasang → centang yang ingin dihapus → konfirmasi. Konfirmasi default adalah **No**, jadi file tidak terhapus tanpa persetujuan.

Perintah alternatif dan opsinya ada di [Perintah CLI](#-perintah-cli).

---

## 🧭 Perintah CLI

Semua perintah dijalankan lewat `npx` — tanpa instalasi global.

| Perintah | Fungsi |
|:---|:---|
| `npx trrunner` | Wizard interaktif: Install / Remove. |
| `npx trrunner install` | Langsung masuk alur pemasangan / pembaruan. |
| `npx trrunner uninstall` | Langsung masuk alur penghapusan. |
| `npx trrunner mcp` | Jalankan MCP server mode stdio untuk agent. |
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

`.trrunner` adalah bundel lengkap. Adapter lain berisi ringkasan aturan + rujukan ke `.trrunner`, atau salinan bundel penuh sesuai kebutuhan platform.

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

```mermaid
flowchart TD
    subgraph Core[" Sumber Daya Skill "]
        A[.draft/<br/>Aturan Master]
        B[SKILL.md<br/>Aturan Pendukung]
        C[references/<br/>Referensi Teknis]
    end

    subgraph CLI[" CLI trrunner "]
        E["trrunner"]
    end

    subgraph Target[" Project Target "]
        F[(".trrunner<br/>(Single Source of Truth)")]
    end

    subgraph Agents[" AI Coding Agents "]
        G1[Claude Code]
        G2[Cursor / Windsurf]
        G3[Gemini CLI]
        G4[GitHub Copilot]
        G5[OpenCode / Codex]
    end

    A --> E
    B --> E
    C --> E
    E -->|Bundling Bersih| F
    F -->|Dibaca & Dipatuhi| G1
    F -->|Dibaca & Dipatuhi| G2
    F -->|Dibaca & Dipatuhi| G3
    F -->|Dibaca & Dipatuhi| G4
    F -->|Dibaca & Dipatuhi| G5
```

**Urutan sumber bundel `.trrunner`:**

1. **Aturan master pengguna (`.draft/CODING_RULES_byTheRabdal.md`)** — sumber utama dan otoritatif.
2. **Aturan pendukung (`SKILL.md`)**
3. **Semua referensi teknis (`references/`)**

> 🔌 MCP memakai sumber yang sama: agent memanggil `trrunner_get_rules` atau `trrunner_build_bundle` sehingga aturan yang dibaca selalu versi terbaru, tanpa perlu file `.trrunner`.

---

## 🔌 Integrasi MCP

MCP membuat agent bisa **meminta aturan langsung** ke TRrunner — tanpa menunggu file `.trrunner` di-generate. Server berjalan lewat **stdio** dan bersifat **read-only**.

### 1. Connect sekali, pakai di semua project

Tambahkan blok berikut ke konfigurasi MCP agent Anda. File [`TRrunner.json`](TRrunner.json) di repo ini sudah berisi isi yang sama.

```json
{
  "mcpServers": {
    "trrunner": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "trrunner", "mcp"]
    }
  }
}
```

| Agent | Tempat menaruh konfigurasi |
|:---|:---|
| **Claude Code** | `.mcp.json` di project, atau scope `user` agar global |
| **Cursor** | `~/.cursor/mcp.json` (global) atau `.cursor/mcp.json` (project) |
| **VS Code / Copilot** | *MCP: Open User Configuration* |
| **OpenCode** | `mcp.servers` pada config global |
| **Agent lain** | File konfigurasi MCP masing-masing |

> 🔒 **Privat secara default:** stdio tidak membuka port atau URL. Simpan konfigurasi di folder home user (`~` / `%USERPROFILE%`) agar tidak ikut ter-commit.

> 🪟 **Windows:** jika agent gagal menemukan `npx`, bungkus dengan `cmd`:
>
> ```json
> { "command": "cmd", "args": ["/c", "npx", "-y", "trrunner", "mcp"] }
> ```

### 2. Tanpa npm — langsung dari GitHub

```json
{
  "mcpServers": {
    "trrunner": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "-y",
        "github:TheRabdal/Universal-AI-Coding-Skill-For-Flutter",
        "mcp"
      ]
    }
  }
}
```

### Tool yang tersedia

| Tool | Fungsi |
|:---|:---|
| `trrunner_info` | Versi, lokasi sumber aturan, dan jumlah adapter. |
| `trrunner_get_rules` | Isi aturan master `.draft/CODING_RULES_byTheRabdal.md`. |
| `trrunner_build_bundle` | Membangun isi `.trrunner` (`lang`, `scope`, `aiLangName`) tanpa menulis file. |
| `trrunner_list_adapters` | Daftar adapter dan file tujuan (`scope`, `projectRoot`). |
| `trrunner_detect_installed` | Deteksi file yang sudah terpasang (`scope`, `projectRoot`). |

> 🛡️ Semua tool MCP bersifat **read-only**: tidak ada tool yang menulis, menghapus, atau menjalankan project. Pemasangan tetap dilakukan manual lewat wizard CLI.

---

## 🏛️ Pilar Standar Utama

> **Sumber otoritatif:** seluruh pilar di bawah ini adalah ringkasan dari aturan master `.draft/CODING_RULES_byTheRabdal.md`. Jika ada perbedaan, `.draft` selalu menang. Detail teknis di `references/` bersifat turunan dan subordinat, bukan aturan master tambahan.

### 1. Standar Wajib Flutter & Dart

- **Standar `StatelessWidget`**: `StatelessWidget` adalah standar utama. `StatefulWidget` hanya boleh untuk state dan lifecycle yang murni milik UI (`AnimationController`, `TextEditingController`, `FocusNode`, `ScrollController`); `setState()` hanya untuk state visual lokal.
- **Pemisahan State**: State dikelola lewat `Provider` (default tugas), `BLoC` / `Riverpod` (enterprise), atau ikuti state management yang sudah dipakai project (termasuk `GetX` dengan aturan ketat tanpa logic UI/navigasi di controller). Tidak boleh mencampur state management berbeda pada satu domain.
- **Animasi Bersih**: Prioritaskan animasi implisit (`AnimatedContainer`, `AnimatedOpacity`, `AnimatedSwitcher`, `AnimatedCrossFade`). Jika `AnimationController` dibutuhkan, kelola di `StatefulWidget` sesuai aturan state UI (bukan di Provider/BLoC) dan pastikan `dispose()`.
- **Service Locator**: Gunakan `get_it` secara terpusat jika sudah menjadi pilihan atau dibutuhkan skala project.

### 2. Alur Arsitektur Berlapis

Setiap fitur wajib mengikuti pola pemisahan tanggung jawab yang ketat:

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

> **Larangan Keras:** Widget atau State dilarang mengakses DataSource secara langsung!

### 3. Anti-Slop Filter

AI dilarang menghasilkan kode yang "terlihat seperti buatan AI":

- Tidak ada komentar di dalam kode.
- Usahakan setiap file source code maksimal 300 baris tanpa memecah kode secara berlebihan.
- Satu statement atau deklarasi per baris, blok multi-line dengan `{}`, object/list/parameter multi-item satu per baris, dan tanpa ternary bersarang.
- Tidak ada nama variabel generik seperti `data1`, `temp`, `myHandler`.
- Tidak ada fallback silent yang menyembunyikan error.
- Jangan mengarang file, API, atau konfigurasi; tanyakan jika target tidak ada atau konteks ambigu.
- Gunakan patch minimal dan jangan mengulang kode yang tidak berubah.
- UI tidak boleh generik dengan layout membosankan.

### 4. Security Audit Engine

- **Zero Hardcoded Secrets**: Dilarang meletakkan token, API key, atau password di kode sumber.
- **Penyimpanan Aman**: Data rahasia wajib memakai secure storage, bukan `SharedPreferences` (contoh: `flutter_secure_storage`).
- **Network Resilience**: Wajib HTTPS/TLS, timeout request, dan sanitasi input. Detail pengerasan seperti certificate pinning ada di `references/security-audit.md`.
- **Obfuscation**: Detail pengerasan rilis (`--obfuscate --split-debug-info`) ada di `references/security-audit.md`.

### 5. Batasan Eksekusi & Persetujuan

AI **tidak boleh menjalankan project, `flutter analyze`, build, atau run aplikasi** secara lokal.

- AI melakukan inspeksi dan review statis; `flutter analyze` dijalankan manual oleh pemilik project.
- Eksekusi **Test Automation** dan **Security Audit Skill** oleh AI wajib mendapatkan persetujuan eksplisit pengguna (setelah AI menjelaskan jenis, cakupan, dan perintahnya).
- Operasi Git yang mengubah repository (commit, push, merge, rebase, reset, stash, ganti branch) maupun hapus/pindah/rename file juga wajib persetujuan eksplisit pengguna.

---

## ⚖️ Perbandingan Sebelum & Sesudah

Berikut perbedaan nyata antara kode yang biasa dihasilkan oleh AI default (*AI Slop*) dibandingkan kode setelah menerapkan standar **TRrunner**:

### 1. State Management & Widget Lifecycle

<table>
<tr>
<th width="50%">❌ Sebelum (AI Slop Default)</th>
<th width="50%">✅ Sesudah (Standar TRrunner)</th>
</tr>
<tr>
<td>

```dart
// Stateful & setState dilarang!
// Logic HTTP bercampur di dalam UI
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
    // HTTP call langsung di initState!
    fetchProducts();
  }

  void fetchProducts() async {
    setState(() => isLoading = true);
    // Hardcoded URL & tanpa error boundary
    var res = await http.get(Uri.parse('https://api.com/items'));
    setState(() {
      data = jsonDecode(res.body);
      isLoading = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    // Boilerplate loading & unhandled empty state
    return isLoading
      ? CircularProgressIndicator()
      : ListView.builder(
          itemCount: data.length,
          itemBuilder: (ctx, i) => Text(data[i]['name']),
        );
  }
}
```

</td>
<td>

```dart
// Standar StatelessWidget!
// UI hanya membaca state & menampilkan status yang relevan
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
🔴 <b>Kelemahan:</b> Memory leak, logika bercampur di UI, tidak ada unit test, setState memicu re-render seluruh halaman.
</td>
<td>
🟢 <b>Keunggulan:</b> Standar Stateless, rendering reaktif terarah, status UI jelas (loading, empty, error, success), testable.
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
// Widget memanggil API & parsing JSON secara liar
ElevatedButton(
  onPressed: () async {
    // Hardcode token & bypass domain layer
    final res = await http.post(
      Uri.parse('https://api.com/pay'),
      headers: {'Authorization': 'Bearer hardcoded_secret_token_123'},
      body: {'amount': 50000},
    );
    if (res.statusCode == 200) {
      Navigator.pushNamed(context, '/success');
    }
  },
  child: Text('Bayar Sekarang'),
)
```

</td>
<td>

```dart
// UI hanya memicu aksi usecase via Provider/BLoC
ElevatedButton(
  onPressed: () {
    // Memanggil UseCase terdaftar via Provider
    context.read<PaymentProvider>().processPayment(
      amount: 50000,
    );
  },
  child: const Text('Bayar Sekarang'),
)

// Data Flow:
// UI ➔ PaymentProvider ➔ ProcessPaymentUseCase
//    ➔ PaymentRepository ➔ RemotePaymentDataSource
```

</td>
</tr>
<tr>
<td>
🔴 <b>Kelemahan:</b> Hardcoded token rawan bocor, logic pembayaran tidak bisa diuji terpisah, melanggar prinsip Single Responsibility.
</td>
<td>
🟢 <b>Keunggulan:</b> Alur UI ➔ State ➔ UseCase ➔ Repository ➔ DataSource terjaga, dependensi dikelola rapi via <code>get_it</code>.
</td>
</tr>
</table>

---

### 3. Keamanan & Manajemen Kredensial

| Area Keamanan | ❌ Sebelum (AI Slop Default) | ✅ Sesudah (Standar TRrunner) |
| :--- | :--- | :--- |
| **Penyimpanan Token** | Disimpan di `SharedPreferences` biasa (file XML/Plist mentah tanpa enkripsi). | Menggunakan secure storage (mis. `FlutterSecureStorage`) yang terintegrasi dengan **Android Keystore** & **iOS Keychain**. |
| **Secret / API Keys** | Hardcoded langsung di source code (`const apiKey = "sk_live_123"`). | Disimpan di backend / secret manager (`--dart-define` dan `.env` yang ikut dibundel tetap tidak aman untuk secret). |
| **Network Security** | HTTP polos tanpa TLS, timeout tidak ditentukan, tanpa retry backoff. | Wajib HTTPS/TLS, timeout eksplisit, sanitasi respons (detail pengerasan seperti certificate pinning di `references/security-audit.md`). |
| **Release Build** | Build binary polos tanpa obfuscation (mudah di-reverse engineer via jadx / hopper). | Detail pengerasan rilis (`--obfuscate --split-debug-info=symbols/`) ada di `references/security-audit.md`. |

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
// Masalah umum: Unbounded height crash
Column(
  children: [
    Text('Daftar Item'),
    // Expanded di dalam ScrollView memicu RenderFlex overflow!
    Expanded(
      child: ListView(...),
    ),
  ],
)

// AnimationController dibuat di widget tanpa dispose
// memicu memory leak saat pindah screen
```

</td>
<td>

```dart
// Layout terstruktur & aman dari overflow
Column(
  crossAxisAlignment: CrossAxisAlignment.stretch,
  children: [
    const Text('Daftar Item'),
    // SizedBox atau Flexible terukur dengan constraint jelas
    Flexible(
      child: ListView(...),
    ),
  ],
)

// Animasi implisit aman (tanpa perlu manual controller)
AnimatedContainer(
  duration: const Duration(milliseconds: 300),
  curve: Curves.easeInOut,
  height: isExpanded ? 200 : 80,
  child: child,
)
```

</td>
</tr>
<tr>
<td>
🔴 Sering menghasilkan crash <code>RenderFlex overflowed</code>, boros rebuild memori, dan kebocoran controller.
</td>
<td>
🟢 Desain adaptif bebas overflow, prioritas animasi implisit bebas leak, dan hemat baterai/memori.
</td>
</tr>
</table>

---

## 📂 Struktur Proyek

```text
Universal-AI-Coding-Skill/
├── .draft/
│   └── CODING_RULES_byTheRabdal.md  # Aturan master; sumber utama semua aturan
├── SKILL.md                         # Aturan pendukung Universal AI Coding
├── TRrunner.json                    # Konfigurasi MCP siap pakai (mcpServers)
├── references/                      # Modul referensi teknis spesifik
│   ├── flutter-standards.md         # Aturan wajib Flutter & Dart
│   ├── architecture.md              # Clean Architecture (Presentation, Domain, Data)
│   ├── coding-standards.md          # Standar penulisan & clean code
│   ├── refactoring.md               # Pedoman refactoring & larangan perubahan visual
│   ├── scalability.md               # Skalabilitas & modularisasi
│   ├── security-audit.md            # Standar audit keamanan kode
│   ├── strict-execution.md          # Ketentuan Strict Execution Mode
│   └── anti-slop.md                 # Ringkasan filter anti-slop
├── index.mjs                        # Entry point CLI & wizard
├── builder.mjs                      # Pembuat bundel .trrunner
├── adapters.mjs                     # Definisi adapter platform AI
├── installer.mjs                    # Proses install & uninstall
├── ui.mjs                           # Komponen tampilan terminal
├── i18n.mjs                         # Teks antarmuka (ID/EN)
├── mcp-server.mjs                   # Server MCP mode stdio
├── mcp-tools.mjs                    # Definisi tool MCP (read-only)
├── prepare-package.mjs              # Menyiapkan resources/ saat npm pack
├── package.json                     # Metadata npm, bin, & sumber versi
├── assets/                          # Banner resmi TRrunner (trrunner-banner.svg)
└── LICENSE
```

---

## 🤖 Dukungan Agen & Ekosistem AI

Dengan menjalankan `npx trrunner` dan memilih platform yang Anda inginkan, **TRrunner** otomatis men-generate file konfigurasi dan adapter native untuk ekosistem AI berikut:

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

`.trrunner` adalah **bundel lengkap** berisi seluruh aturan. Adapter seperti `.cursorrules` atau `CLAUDE.md` berisi **ringkasan + rujukan** ke `.trrunner` (beberapa adapter menyalin bundel penuh). Keduanya dibuat otomatis oleh wizard.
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
<summary><b>AI tetap tidak mengikuti aturan. Apa yang salah?</b></summary>

Pastikan `.trrunner` berada di **root project**. Beberapa agen hanya membaca file adapter spesifik (mis. `.cursorrules` atau `.github/copilot-instructions.md`), jadi pasang adapter yang sesuai. Setelah itu, mulai sesi/chat baru agar agen membaca ulang konteks.
</details>

<details>
<summary><b>Bagaimana memperbarui aturan ke versi terbaru?</b></summary>

Jalankan `npx trrunner` (atau `npx trrunner install`) lagi di project yang sama. File aturan akan ditimpa dengan bundel terbaru.
</details>

<details>
<summary><b>Bagaimana menghapus aturan yang sudah terpasang?</b></summary>

Jalankan `npx trrunner uninstall`, pilih cakupan, lalu centang file yang ingin dihapus. Folder kosong yang ditinggalkan akan dibersihkan otomatis.
</details>

<details>
<summary><b>Kenapa butuh Node.js 20.12+?</b></summary>

CLI memakai fitur Node.js modern (ESM, `fs.cp`, dan API terminal) yang stabil pada versi tersebut. Tidak ada dependency npm tambahan.
</details>

---

## 📄 Lisensi

Didistribusikan di bawah lisensi **MIT License**. Lihat file [LICENSE](LICENSE) untuk informasi lebih lanjut.

---

<p align="center">
  Dibuat dengan ❤️ untuk ekosistem developer Flutter yang mendambakan kode berkualitas tinggi dari AI.
</p>

<p align="center">
  <a href="#-trrunner">⬆️ Kembali ke atas</a>
</p>
