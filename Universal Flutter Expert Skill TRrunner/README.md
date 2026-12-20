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
[![Version](https://img.shields.io/badge/TRrunner-v1.4.0-2563EB?style=for-the-badge)](package.json)
[![Zero Dependency](https://img.shields.io/badge/Dependencies-0-brightgreen?style=for-the-badge)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![AI Ecosystem](https://img.shields.io/badge/Multi--Platform-Cursor%20%7C%20Claude%20%7C%20Copilot%20%7C%20Gemini%20%7C%20OpenCode%20%7C%20Kiro%20%7C%20Windsurf-blueviolet?style=for-the-badge)](#-dukungan-agen--ekosistem-ai)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/pulls)
[![Support Me](https://img.shields.io/badge/Support%20Me-Tiptap-FF5E5B?style=for-the-badge&logo=buymeacoffee&logoColor=white)](https://tiptap.gg/therabdal)

</div>

---

<div align="center">

[✨ Fitur](#-fitur-utama) · [⚡ Mulai Cepat](#-mulai-cepat) · [🧭 CLI](#-perintah-cli) · [⛔ Anti-AI](#-mode-anti-ai-mentor) · [🔐 Scan](#-pemindai-secret) · [📦 Output](#-file-yang-dihasilkan) · [🏛️ Aturan](#-pilar-standar-utama) · [❓ FAQ](#-faq--troubleshooting) · [☕ Dukung](#-dukung-saya)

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
- [⛔ Mode Anti-AI (Mentor)](#-mode-anti-ai-mentor)
- [🔐 Pemindai Secret](#-pemindai-secret)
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
| 🧩 | **Satu sumber, satu file** | Aturan master `rules.mjs` dibangun menjadi `.trrunner` — *single source of truth* yang bisa dibaca AI mana pun. |
| 🤖 | **AGENTS.md + 8 adapter + universal** | Claude, Cursor, Copilot, Gemini/Antigravity, OpenCode, Kiro, Windsurf, Continue.dev, plus ekspor system prompt manual (Ollama, gateway, NIM) dan `.trrunner`. |
| 🏛️ | **Clean Architecture** | Alur `UI → State → UseCase → Repository → DataSource` dijaga ketat; UI dilarang menyentuh DataSource. |
| 🧹 | **Anti-Slop Filter** | Tanpa komentar di kode, tanpa boilerplate, tanpa penamaan generik, tanpa `if` bersarang, target maksimal 300 baris per file. |
| 🔐 | **Security Audit** | Zero hardcoded secrets, anti bocor secret & script (aturan 12.2), secure storage, HTTPS/TLS, dan panduan pengerasan rilis. |
| 🕵️ | **Pemindai secret** | `npx trrunner scan` mendeteksi API key, token, dan file kredensial yang bocor; `--hook-on` menolak commit yang berisi secret. |
| 📌 | **AI patuh di setiap sesi** | Direktif wajib baca ulang `.trrunner` sebelum mengubah kode, laporan *"Cek TRrunner: lulus"*, dan hook pengingat Claude Code di setiap prompt. |
| ⛔ | **Mode Anti-AI (Mentor)** | `npx trrunner anti-ai on` membuat AI hanya menjelaskan dan mereview; kode ditulis sendiri. `--lock` mengunci Claude Code. |
| 🛑 | **Strict Execution** | AI tidak menjalankan project, build, atau operasi Git tanpa persetujuan eksplisit; `flutter analyze` selalu manual. |
| 🎯 | **Wizard interaktif modern** | Logo gradien, navigasi panah yang halus, spinner, dan kartu ringkasan. Simbol otomatis beralih ke ASCII di terminal Windows lama, dengan fallback input bernomor. |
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
Install : Welcome → Bahasa → Aksi → Cakupan → Platform AI → Ringkasan per platform
Remove  : Welcome → Bahasa → Aksi → Cakupan → Pilih komponen → Konfirmasi → Selesai
Status  : Welcome → Bahasa → Aksi → Daftar AI yang sudah/belum membaca TRrunner
Anti-AI : Welcome → Bahasa → Aksi → Aktifkan/Nonaktifkan → Cakupan → Kunci Claude Code (saat aktif)
Scan    : Welcome → Bahasa → Aksi → Pindai project / Pindai staged / Pasang hook / Hapus hook
```

> 💡 **Cukup ingat `npx trrunner`.** Semua fitur bisa dipilih dari menu wizard. Subperintah seperti `npx trrunner scan` atau `npx trrunner anti-ai on` hanya jalan pintas.

| Langkah | Yang Ditanyakan | Pilihan |
|:---:|:---|:---|
| **1. Bahasa** | Bahasa CLI & bahasa AI (selalu ditanyakan pertama) | Indonesia (default) / English |
| **2. Aksi** | Apa yang ingin dilakukan | `Install / Perbarui` / `Hapus` / `Status` / `Mode Anti-AI` / `Pemindai secret` |
| **3. Cakupan** | Lokasi pemasangan | Project lokal (folder saat ini) / Global (`~`) |
| **4. Platform AI** | Adapter yang dipasang | Multi-select checkbox, AI utama sudah tercentang |
| **Selesai** | Ringkasan | File per platform + langkah verifikasi |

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

> ℹ️ File `.trrunner` dan `AGENTS.md` **selalu dibuat**. Adapter untuk Claude, Cursor, Copilot, Gemini/Antigravity, OpenCode, Kiro, Windsurf, dan Continue **sudah tercentang secara default** agar semua AI langsung membaca TRrunner. Pada cakupan **Global**, Cursor, Copilot, dan Windsurf disembunyikan karena tidak punya file aturan global. Opsi **Ekspor system prompt** bersifat manual dan tidak tercentang.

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

Setelah terpasang, setiap AI memuat file auto-load miliknya (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, rule Cursor/Kiro/Windsurf) di awal sesi. File itu mewajibkan AI **membaca `.trrunner` terlebih dahulu**, lalu bekerja sesuai aturannya. Di respons pertama, AI akan menulis *"TRrunner aktif: aturan .trrunner sudah dibaca."*

**Bahasa percakapan AI** mengikuti bahasa yang Anda pilih di langkah pertama wizard (atau `--lang id|en`). Bahasa itu ditulis tegas di `.trrunner`, di setiap file auto-load, dan di hook Claude Code, jadi AI menjawab dalam bahasa tersebut apa pun bahasa kode di project. Install ulang dengan bahasa lain memperbarui semuanya.

**Agar AI tetap patuh sepanjang sesi:**

- Direktif di setiap file auto-load memuat **aturan inti yang tidak boleh dilanggar**, kewajiban **membaca ulang bagian `.trrunner` yang relevan sebelum setiap perubahan kode**, dan laporan cek mandiri *"Cek TRrunner: lulus"* (atau daftar pelanggaran) setelah mengubah kode.
- Jika permintaan Anda bertentangan dengan `.trrunner`, AI wajib menyebutkan aturan yang dilanggar dan meminta konfirmasi eksplisit dulu, bukan melanggar diam-diam.
- **Claude Code** mendapat hook `UserPromptSubmit` di `.claude/settings.json` yang menyisipkan pengingat aturan inti di setiap prompt, termasuk setelah percakapan dipadatkan. Hook lain milik Anda tetap utuh dan uninstall hanya menghapus hook TRrunner. Hook ini memerlukan `node` di PATH.
- **GitHub Copilot** juga mendapat `.github/instructions/trrunner.instructions.md` dengan `applyTo: "**"`, sehingga aturan ikut terbaca untuk setiap file.

> ⚠️ **Batasan:** selain hook dan kunci Claude Code, semua ini adalah instruksi. Kepatuhan akhirnya bergantung pada model AI yang dipakai, dan AI di luar editor (misalnya chat di browser) tidak membaca file project.

**Memperbarui aturan:** jalankan `npx trrunner` (atau `npx trrunner install`) lagi — file akan ditimpa dengan versi terbaru.

**Menghapus aturan:** jalankan `npx trrunner uninstall` (lihat [Perintah CLI](#-perintah-cli)).

### 6. Alternatif: Jalankan dari Source

Jika paket belum tersedia di registry atau Anda ingin memakai versi lokal:

```bash
git clone https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter.git
cd path/ke/project-flutter
node "path/ke/Universal-AI-Coding-Skill-For-Flutter/Universal Flutter Expert Skill TRrunner/index.mjs"
```

Wizard tetap berjalan sama. Tidak ada dependency yang perlu di-install.

### 7. Mengubah Aturan Master

Edit `RULES_CODINGbyTheRabdal.txt` di root repo, lalu sinkronkan ke `rules.mjs`:

```bash
npm run sync-rules
```

Sinkronisasi juga berjalan otomatis saat `npm pack` / `npm publish` (melalui `prepack`).

---

## 🧭 Perintah CLI

| Perintah | Fungsi |
|:---|:---|
| `npx trrunner` | Wizard interaktif: Install / Hapus / Status / Mode Anti-AI / Pemindai secret. Semua fitur ada di sini. |
| `npx trrunner install` | Langsung masuk alur pemasangan / pembaruan. |
| `npx trrunner uninstall` | Langsung masuk alur penghapusan. |
| `npx trrunner status` | Tampilkan AI mana yang sudah membaca TRrunner (project & global). |
| `npx trrunner -y` | Pasang dengan pilihan default tanpa pertanyaan (Bahasa Indonesia, project ini, semua AI utama). |
| `npx trrunner -g` / `--global` | Pakai cakupan global (`~`). |
| `npx trrunner --lang <id\|en>` | Tentukan bahasa AI dan CLI. |
| `npx trrunner --uninstall` / `-u` | Alias penghapusan. |
| `npx trrunner anti-ai on` | Aktifkan mode Anti-AI (AI hanya menjadi mentor). Tambahkan `--lock` untuk mengunci Claude Code, `-g` untuk global. |
| `npx trrunner anti-ai off` | Matikan mode Anti-AI dan lepas kunci Claude Code. |
| `npx trrunner anti-ai status` | Lihat status Anti-AI. |
| `npx trrunner scan` | Pindai project untuk secret dan API key yang bocor. Tambahkan `--staged` untuk file yang di-stage saja. |
| `npx trrunner scan --hook-on` / `--hook-off` | Pasang atau hapus pre-commit hook yang menolak commit berisi secret. |
| `npx trrunner --help` / `-h` | Tampilkan bantuan. |
| `npx trrunner --version` / `-v` | Tampilkan versi CLI. |

**Alur Remove** mendeteksi file TRrunner yang sudah terpasang pada cakupan yang dipilih, lalu menampilkan checkbox untuk memilih file yang ingin dihapus. Folder kosong yang ditinggalkan akan dibersihkan otomatis.

> ⚠️ Perintah `Remove` menghapus file aturan yang terpasang (`.trrunner`, adapter, dan skill), bukan kode project Anda.

---

## ⛔ Mode Anti-AI (Mentor)

Untuk project tugas, latihan, atau penilaian, aktifkan **mode Anti-AI** agar seluruh kode ditulis sendiri:

```bash
npx trrunner anti-ai on          # AI hanya boleh menjadi mentor
npx trrunner anti-ai on --lock   # + kunci teknis Claude Code (blokir tool Edit/Write)
npx trrunner anti-ai off         # kembali normal
```

Saat aktif, direktif **ANTI-AI (prioritas tertinggi)** disisipkan ke `.trrunner` dan ke semua file auto-load yang terpasang. AI **dilarang** membuat atau mengubah file, menulis kode siap pakai, atau menjalankan perintah yang mengubah project. AI **boleh** menjelaskan konsep, mereview kode Anda, menunjukkan letak bug, dan memberi petunjuk atau pseudocode singkat. Permintaan di chat tidak bisa membatalkan mode ini; hanya `anti-ai off` yang bisa.

| Hal | Perilaku |
|:---|:---|
| Install ulang (`npx trrunner`) | Status Anti-AI dipertahankan |
| `--lock` | Menambahkan `Edit`, `Write`, `NotebookEdit` ke `permissions.deny` di `.claude/settings.json`; isi setting Anda yang lain tetap utuh dan dikembalikan saat `off`/uninstall |
| `trrunner status` | Menampilkan `Mode Anti-AI: ON/OFF` |

> ⚠️ Selain kunci Claude Code, mode ini adalah **instruksi**, bukan paksaan teknis. AI di luar editor (mis. chat web) tidak dapat dicegah.

---

## 🔐 Pemindai Secret

TRrunner punya pemindai secret bawaan tanpa dependency, untuk menangkap API key, token, dan kredensial sebelum ikut ter-commit atau dibundel ke aplikasi.

```bash
npx trrunner scan              # pindai seluruh project
npx trrunner scan --staged     # pindai file yang di-stage saja
npx trrunner scan --hook-on    # pasang pre-commit hook: commit ditolak bila ada secret
npx trrunner scan --hook-off   # hapus pre-commit hook
```

| Yang diperiksa | Contoh |
|:---|:---|
| **Secret** (HIGH, commit ditolak) | private key, AWS, GitHub, OpenAI, Anthropic, Stripe live, Slack, SendGrid, Telegram bot, Google OAuth secret, Supabase `service_role` / `sb_secret_`, URL database berisi password |
| **Mencurigakan** (MEDIUM, commit ditolak) | `password = "..."`, `apiKey: "..."`, header `Bearer` ditulis langsung, Stripe test key, JWT selain `anon` |
| **Key publik klien** (INFO, tidak menolak) | Firebase/Google `AIza...`; diingatkan agar dibatasi |
| **File kredensial** | `.env`, `*.jks`, `*.keystore`, `key.properties`, `*.p8`, `*.p12`, `*.mobileprovision`, service account yang tidak di-ignore |
| **.gitignore** | Pola wajib dari aturan 12.2 yang belum tercakup |

- Nilai secret selalu **disamarkan** di output (mis. `sk_l****a1B2`), jadi aman ditampilkan.
- Di repository git, yang dipindai hanya file yang akan ikut ter-commit (file yang di-ignore dilewati). Folder `build/`, `.dart_tool/`, dan sejenisnya dilewati.
- Placeholder seperti `<API_KEY>`, `xxxx`, `${VAR}`, atau `String.fromEnvironment` tidak dianggap secret.
- Baris yang memang bukan secret bisa diabaikan dengan menambahkan teks `trrunner-scan:ignore` di baris itu.
- Exit code `1` bila ada temuan HIGH/MEDIUM, sehingga bisa dipakai di CI.
- Hook ditambahkan sebagai blok bertanda di `.git/hooks/pre-commit`, jadi hook Anda yang lain tetap utuh. Hook memanggil `npx --yes trrunner scan --staged`.

> ⚠️ Pemindai berbasis pola tidak menangkap semua kemungkinan. Untuk project enterprise, tetap jalankan secret scan di CI (bagian 25 aturan master).

---

## 📦 Cakupan Instalasi

| Cakupan | Lokasi Tujuan | Cocok Untuk | Catatan |
|:---|:---|:---|:---|
| **Project Lokal** | Folder saat ini (`process.cwd()`) | Satu repository / tugas tertentu | Aturan hanya berlaku di project tersebut; aman untuk di-commit. |
| **Global** | Home directory (`~`) | Semua project di komputer ini | Berlaku lintas project; tidak ikut ter-commit ke repository mana pun. |

> 💡 Untuk kerja tim, gunakan **Project Lokal** lalu commit `.trrunner` (dan adapter pilihan) agar seluruh anggota tim memakai standar yang sama.

---

## 📁 File yang Dihasilkan

Tidak ada AI yang membaca `.trrunner` dengan sendirinya. Setiap AI hanya memuat file instruksi miliknya sendiri di awal sesi. Karena itu TRrunner menulis **file auto-load** untuk tiap platform. Isinya direktif "baca `.trrunner` sampai selesai sebelum mulai bekerja", ringkasan aturan, dan, bila platform mendukung, baris import yang memuat `.trrunner` otomatis.

| Platform | File (Project) | File (Global) | Cara memuat `.trrunner` |
|:---|:---|:---|:---|
| **Universal** | `.trrunner` | `~/.trrunner` | Bundel penuh, selalu dibuat |
| **AGENTS.md** (Codex, Cursor, Copilot, Windsurf, Kiro, OpenCode, Antigravity) | `AGENTS.md` | `~/.codex/AGENTS.md`, `~/.config/opencode/AGENTS.md`, `~/.gemini/AGENTS.md`, `~/.copilot/copilot-instructions.md` | Direktif baca dulu, **selalu dibuat** |
| **Claude Code** | `CLAUDE.md` + `.claude/skills/universal-ai-coding/` (`SKILL.md` + `references/`) + hook di `.claude/settings.json` | `~/.claude/CLAUDE.md` + `~/.claude/skills/...` + hook di `~/.claude/settings.json` | `@./.trrunner` (import otomatis) + pengingat di setiap prompt |
| **Cursor** | `.cursor/rules/trrunner.mdc` (`alwaysApply: true`) | Tidak tersedia (disembunyikan) | Direktif + bundel penuh (referensi `@file` di rule Cursor tidak selalu dimuat) |
| **GitHub Copilot** | `.github/copilot-instructions.md` + `.github/instructions/trrunner.instructions.md` | Tidak tersedia (Copilot CLI global lewat AGENTS.md) | Direktif baca dulu |
| **Gemini CLI & Antigravity** | `GEMINI.md` + `.gemini/skills/universal-ai-coding/` (`SKILL.md` + `references/`) | `~/.gemini/GEMINI.md` | `@./.trrunner` (import otomatis) |
| **OpenCode** | `.opencode/skills/universal-ai-coding/` (`SKILL.md` + `references/`, aturan via AGENTS.md) | `~/.config/opencode/skills/...` | Lewat AGENTS.md |
| **Kiro** | `.kiro/steering/trrunner.md` (`inclusion: always`) | `~/.kiro/steering/trrunner.md` | `#[[file:.trrunner]]` + direktif |
| **Windsurf** | `.windsurf/rules/trrunner.md` (`trigger: always_on`) | Tidak tersedia (disembunyikan) | Direktif baca dulu |
| **CommandCode / Continue.dev** | `.continue/rules/trrunner.md` (`alwaysApply: true`) | `~/.continue/rules/trrunner.md` | Bundel penuh |
| **Ekspor system prompt (manual)** | `trrunner-system-prompt.txt`, `Modelfile.trrunner` | Sama, di `~` | Tidak dibaca otomatis; tempel sebagai system prompt (Ollama, gateway, Nvidia NIM, dll.) |

> ✅ **Cara memastikan AI sudah membaca TRrunner:** di respons pertama sesi, AI diminta menulis *"TRrunner aktif: aturan .trrunner sudah dibaca."* Jika baris itu tidak muncul, mulai sesi baru atau periksa apakah file adapter platform tersebut terpasang.

> 🛡️ **File milik Anda aman.** `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, dan `copilot-instructions.md` sering sudah berisi instruksi Anda sendiri. TRrunner hanya menyisipkan blok di antara `<!-- TRrunner:start -->` dan `<!-- TRrunner:end -->` di bagian atas file. Install ulang hanya memperbarui blok itu, dan uninstall hanya menghapus blok itu. File khusus lain yang sudah ada dan bukan buatan TRrunner tidak ditimpa.

> ℹ️ `.trrunner` sengaja tidak disalin penuh ke `AGENTS.md`, karena beberapa agen memotong file instruksi yang besar (Codex sekitar 32 KiB, Antigravity sekitar 24 KB per file). AI membaca `.trrunner` langsung sesuai direktif.

---

## 🔄 Bagaimana Cara Kerjanya?

<p align="center">
  <img src="https://raw.githubusercontent.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/main/assets/trrunner-pipeline.svg" alt="Alur rules.mjs → trrunner → .trrunner → AI Agents" width="100%" />
</p>

1. **Sumber** — `RULES_CODINGbyTheRabdal.txt` di root repo adalah aturan master. `rules.mjs` dibuat otomatis darinya dan menjadi satu-satunya sumber bundel.
2. **Build** — CLI `trrunner` membaca aturan master, menambahkan direktif bahasa & cakupan, lalu menyusun satu bundel deterministik.
3. **Output** — `.trrunner` ditulis ke root project (atau home directory untuk cakupan Global).
4. **Konsumsi** — Setiap agen AI membaca `.trrunner` langsung atau melalui adapter native yang dipilih.

**Yang dibundel dan yang tidak:**

| Bagian | Peran | Ikut dibundel ke `.trrunner`? |
|:---|:---|:---:|
| `RULES_CODINGbyTheRabdal.txt` | Aturan master (yang diedit) | ✅ Ya, melalui `rules.mjs` |
| `rules.mjs` | Hasil sinkron dari `.txt` | ✅ Ya |
| `universal-ai-coding/SKILL.md` | Definisi skill untuk repo | ❌ Tidak |
| `universal-ai-coding/references/` | Panduan rinci per topik | ❌ Tidak, tetapi disalin ke folder skill (Claude, Gemini, OpenCode) di samping `SKILL.md` |
| `Universal Flutter Expert Skill TRrunner/` | CLI pembangun bundel | — |

> `references/` ikut dalam paket npm dan dipasang ke `skills/universal-ai-coding/references/`. `SKILL.md` yang terpasang menautkannya dengan path relatif, lalu memuat aturan master lengkap. Uninstall ikut membersihkan folder itu. Jika terjadi perbedaan, `aturan master bawaan` selalu menang.

---

## 🏛️ Pilar Standar Utama

> **Sumber otoritatif:** seluruh pilar di bawah ini adalah ringkasan dari aturan master `rules.mjs`. Jika ada perbedaan, `aturan master bawaan` selalu menang.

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
- **Anti bocor secret & script** — secret hanya di backend; AI tidak menulis key asli di kode, log, commit, atau chat; file kredensial wajib di `.gitignore`; script admin dan logic sensitif tidak dibundel ke aplikasi.
- **Penyimpanan aman** — data rahasia wajib memakai secure storage, bukan `SharedPreferences` (contoh: `flutter_secure_storage`).
- **Network resilience** — wajib HTTPS/TLS, timeout request, retry dengan backoff hanya untuk operasi aman diulang, dan sanitasi input/respons. Detail pengerasan seperti certificate pinning ada di [`references/security-audit.md`](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/security-audit.md).
- **Obfuscation** — detail pengerasan rilis (`--obfuscate --split-debug-info`) ada di [`references/security-audit.md`](https://github.com/TheRabdal/Universal-AI-Coding-Skill-For-Flutter/blob/main/universal-ai-coding/references/security-audit.md).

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
      headers: {'Authorization': 'Bearer <TOKEN_DITULIS_LANGSUNG>'},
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
| **Secret / API Keys** | Hardcoded langsung di source code (`const apiKey = "sk_live_xxxx"`). | Disimpan di backend / secret manager (`--dart-define` dan `.env` yang ikut dibundel tetap tidak aman untuk secret). |
| **Kebocoran ke Repo** | `.env`, keystore, atau `key.properties` ikut ter-commit tanpa disadari. | Pola wajib di `.gitignore`, dicek oleh `npx trrunner scan`; pre-commit hook menolak commit berisi secret. |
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
├── RULES_CODINGbyTheRabdal.txt      # Aturan master (sumber yang diedit)
├── universal-ai-coding/             # Skill (nama folder = nama skill di SKILL.md)
│   ├── SKILL.md                     # Definisi skill universal-ai-coding
│   └── references/                  # Panduan rinci per topik (dipasang ke folder skill)
│       ├── flutter-standards.md     # Aturan wajib Flutter & Dart
│       ├── architecture.md          # Arsitektur & struktur folder modular
│       ├── coding-standards.md      # Standar penulisan & clean code
│       ├── refactoring.md           # Pedoman refactoring & larangan perubahan visual
│       ├── scalability.md           # Skalabilitas, performa & modularisasi
│       ├── security-audit.md        # Standar audit keamanan kode
│       ├── strict-execution.md      # Ketentuan Strict Execution Mode
│       └── anti-slop.md             # Ringkasan filter anti-slop
├── Universal Flutter Expert Skill TRrunner/  # Zero-dependency CLI generator (.trrunner)
│   ├── index.mjs                    # Entry point & wizard CLI
│   ├── rules.mjs                    # Hasil sinkron aturan master (terembed di CLI)
│   ├── builder.mjs                  # Pembuat bundel .trrunner
│   ├── adapters.mjs                 # Definisi adapter platform AI
│   ├── instructions.mjs             # Direktif baca-dulu & blok TRrunner di file bersama
│   ├── paths.mjs                    # Lokasi file auto-load per platform & cakupan
│   ├── targets.mjs                  # Deteksi & penghapusan file terpasang
│   ├── scan.mjs                     # Mesin pemindai secret
│   ├── scan-rules.mjs               # Pola secret, file sensitif, dan sampel .gitignore
│   ├── scan-cli.mjs                 # Output perintah scan & pre-commit hook
│   ├── scan-wizard.mjs              # Menu Pemindai secret di wizard
│   ├── installer.mjs                # Proses install & uninstall
│   ├── wizard.mjs                   # Alur wizard interaktif & mode -y
│   ├── uninstall.mjs                # Alur penghapusan
│   ├── status.mjs                   # Perintah trrunner status
│   ├── anti-ai.mjs                  # Perintah anti-ai on/off/status
│   ├── anti-ai-rules.mjs            # Direktif Anti-AI, status, dan kunci Claude Code
│   ├── claude-settings.mjs          # Hook pengingat & .claude/settings.json
│   ├── anti-ai-wizard.mjs           # Menu Mode Anti-AI di wizard
│   ├── prompts.mjs                  # Pilihan radio/checkbox di terminal
│   ├── prompts-fallback.mjs         # Pilihan bernomor untuk terminal non-interaktif
│   ├── ui.mjs                       # Logo gradien, warna, simbol (fallback ASCII), dan kartu
│   ├── spinner.mjs                  # Spinner proses
│   ├── references.mjs               # Salin references/ ke folder skill
│   ├── i18n.mjs                     # Teks antarmuka (ID/EN)
│   ├── package.json                 # Metadata paket & sumber versi
│   ├── prepare-package.mjs          # Sinkron rules.mjs & salin references/ saat npm pack
│   ├── README.md                    # Dokumentasi paket CLI
│   └── LICENSE                      # Lisensi paket
└── assets/                          # Banner & diagram alur (SVG)
    ├── trrunner-banner.svg          # Banner utama README
    └── trrunner-pipeline.svg        # Diagram alur rules.mjs → .trrunner → AI
```

> `rules.mjs` adalah satu-satunya sumber bundel `.trrunner`. `references/` disalin ke paket npm saat `npm pack`/`publish` dan dipasang di samping `SKILL.md` setiap skill.

---

## 🤖 Dukungan Agen & Ekosistem AI

`AGENTS.md` dan `.trrunner` selalu dibuat, sehingga agen yang mengikuti standar AGENTS.md (Codex, Cursor, GitHub Copilot, Windsurf, Kiro, OpenCode, Antigravity) langsung mendapat direktif TRrunner tanpa adapter tambahan. Adapter khusus menambah pemuatan yang lebih kuat untuk platform tertentu. Lihat tabel lengkap di [File yang Dihasilkan](#-file-yang-dihasilkan).

---

## ❓ FAQ & Troubleshooting

<details>
<summary><b>Apakah TRrunner mengubah kode project saya?</b></summary>

Tidak. CLI hanya **menulis file aturan** (`.trrunner` dan adapter yang dipilih). CLI tidak memodifikasi source code, tidak menjalankan project, dan tidak menjalankan build.
</details>

<details>
<summary><b>Apa bedanya <code>.trrunner</code> dengan adapter lain?</b></summary>

`.trrunner` adalah **bundel lengkap** berisi seluruh aturan dari `aturan master bawaan`. Adapter seperti `.cursorrules` atau `CLAUDE.md` berisi **ringkasan + rujukan** ke `.trrunner` (beberapa adapter menyalin bundel penuh). Keduanya dibuat otomatis oleh wizard.
</details>

<details>
<summary><b>Apakah CLI mengirim data atau memakai telemetri?</b></summary>

Tidak ada telemetri. Satu-satunya request jaringan adalah pengecekan versi terbaru ke registry npm (maksimal sekali per hari, di-cache di `~/.config/trrunner/`); jika offline, pengecekan dilewati. CLI membaca `aturan master bawaan` lalu menulis file aturan ke disk.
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

Pastikan `.trrunner` dan `AGENTS.md` berada di **root project** dan Anda membuka folder itu sebagai workspace. Beberapa agen hanya membaca file miliknya sendiri, jadi pasang adapter yang sesuai (mis. Claude, Gemini, Cursor). Mulai sesi/chat baru agar agen memuat ulang instruksi, lalu cek apakah baris *"TRrunner aktif"* muncul. Instruksi ini dibaca sebagai konteks, bukan paksaan teknis, jadi kepatuhan tetap bergantung pada model AI.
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
2. Ubah aturan di `RULES_CODINGbyTheRabdal.txt` lalu jalankan `npm run sync-rules`, atau ubah kode CLI di `Universal Flutter Expert Skill TRrunner/`.
3. Jaga `universal-ai-coding/SKILL.md` dan `universal-ai-coding/references/` tetap selaras dengan aturan master.
4. Uji CLI secara manual pada project Flutter percobaan — jangan mengandalkan file generated.
5. Buka pull request dengan ringkasan perubahan, alasan, dan dampaknya.

> Jangan mengubah `rules.mjs` secara manual; file itu dibuat ulang dari `RULES_CODINGbyTheRabdal.txt` oleh `npm run sync-rules` dan otomatis saat `npm pack`.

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
