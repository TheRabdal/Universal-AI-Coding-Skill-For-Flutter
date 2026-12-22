# Security, Privacy, and Observability

> Sumber otoritatif: `rules.mjs`. Jika ada perbedaan, aturan `rules.mjs` selalu menang.

Lakukan review keamanan proporsional pada semua perubahan; lakukan threat model untuk fitur baru yang menyentuh data sensitif. Security audit wajib sebelum rilis mayor. Jangan menyebut aplikasi sepenuhnya aman tanpa bukti yang memadai.

## Checklist keamanan

- **Secrets:** jangan hardcode secret, API key, token, atau password. Simpan di secret manager/backend; `--dart-define` dan file `.env` yang ikut dibundel tidak membuat secret aman. Key yang memang ikut di aplikasi (seperti Firebase API key) bukan secret, tetapi tetap batasi penggunaannya dan lindungi data dengan rules.
- **Storage & Database Lokal:** simpan token/kredensial di secure storage (`flutter_secure_storage`), bukan `SharedPreferences`. Data sensitif di database lokal wajib dienkripsi (`SQLCipher` untuk SQLite, `HiveAesCipher` untuk Hive) dengan kunci acak per perangkat di secure storage. Untuk web, hindari menyimpan data sensitif di browser. Penambahan package enkripsi wajib persetujuan pengguna.
- **Migrasi Database:** jika mengenkripsi database yang sudah berisi data, jelaskan rencana migrasi dan risiko kehilangan data sebelum mengubah kode.
- **Database Remote (Wajib Dikunci):** tolak semua akses secara default, buka hanya yang diperlukan di dev/staging/production. Firebase (Firestore/RTDB/Storage) wajib default-deny (dilarang `allow read, write: if true` atau test mode; periksa autentikasi + kepemilikan/role). Supabase wajib mengaktifkan Row Level Security (RLS) beserta policy dan melarang `service_role` key di aplikasi Flutter. MySQL/PostgreSQL/MongoDB tidak boleh diakses langsung dari client. AI dilarang melonggarkan rules/policy, deploy rules, atau menjalankan migrasi tanpa persetujuan eksplisit.
- **Transport:** wajib HTTPS/TLS; terapkan certificate pinning untuk endpoint kritis bila sesuai kebutuhan dan didukung platform.
- **Input/API:** validasi dan sanitasi input pengguna dan respons API. Validasi tipe, panjang, format, rentang, business rules, content type, ukuran payload, dan HTTP method sesuai konteks.
- **Access control:** least privilege, server-side authorization, default-deny, ownership/tenant checks, dan permission pada setiap operasi sensitif.
- **Hak akses di aplikasi:** definisikan aturan role di satu tempat dan anggap pengguna tidak punya akses jika datanya belum dimuat. Menyembunyikan tombol bukan pengamanan.
- **Project enterprise:** terapkan juga pemisahan wewenang, jejak audit, integritas data, pemisahan environment, serta CSP, HSTS, dan SBOM (bagian 32 sampai 36 aturan master).
- **Release:** obfuscate build release Flutter dengan `--obfuscate --split-debug-info`; obfuscation bukan pengganti keamanan backend.
- **Dependencies:** audit dependency berkala dan pin versi dependency kritis. Evaluasi sumber, versi, pemeliharaan, lockfile, dan lifecycle scripts.
- **Pipeline:** gunakan SAST dan DAST dalam pipeline. Jangan menjalankan scanner aktif, fuzzing, atau penetration test tanpa otorisasi dan scope eksplisit.
- **Threat modeling:** lakukan untuk fitur baru yang memproses data sensitif.

## Review teknis sesuai permukaan serangan

- Authentication: bypass, session fixation/expiry, token leakage, password handling, reset flow, dan MFA jika relevan.
- Authorization: IDOR/BOLA, privilege escalation, tenant isolation, ownership, dan pemeriksaan server-side.
- Injection: SQL/NoSQL/ORM, command, template, XSS, LDAP, path traversal, header injection, dan unsafe deserialization. Gunakan parameterized query serta encoder sesuai konteks.
- Web/API: CSRF, CORS, CSP, clickjacking, SSRF, open redirect, request smuggling, rate limits, mass assignment, dan kebocoran detail internal.
- File: validasi ekstensi, MIME, ukuran, isi, nama dan lokasi; cegah traversal, overwrite, executable upload, dan akses publik tak sengaja.
- Data/ops: periksa `.env`, config, storage, backup, cache, telemetry, retention, debug mode, default credentials, error leakage, admin routes, serta cloud permissions.
- Flutter/mobile: deep link/intent, WebView, backup, screenshot, clipboard, logging, certificate validation, dan asumsi client-side tentang role/harga/transaksi.

## Privasi dan observability

- Klasifikasikan data sebagai publik, internal, atau sensitif. Minimalkan pengumpulan data pribadi dan jelaskan dasar kebutuhannya.
- Batasi retensi log/analytics. Analytics opt-in jika diwajibkan regulasi; jangan kirim data pribadi ke pihak ketiga tanpa persetujuan. Jika data error tidak boleh disimpan di pihak ketiga, gunakan Sentry yang di-host di server sendiri.
- Structured logging wajib memuat level dan konteks tanpa secret atau data pribadi.
- Project yang membutuhkan pemantauan production sebaiknya memiliki crash reporting (Sentry/Firebase Crashlytics), analytics untuk fitur utama sesuai kebijakan privasi, tracing alur kritis, dan alerting error rate/performa.
- Floating logger hanya untuk debug/staging, tidak aktif di production untuk role apa pun (termasuk superadmin; pengecekan role bukan pengganti pemisahan build), tidak memuat data sensitif, dan bukan pengganti crash reporting. Terapkan detail Flutter di `flutter-standards.md`.

## Security Audit Skill & pelaporan temuan

- Sebelum rilis mayor, jalankan audit keamanan (`security audit this codebase` via Skills CLI) setelah mendapat persetujuan eksplisit pengguna (jelaskan cakupan, perintah, dan artefak output seperti pada aturan Test Automation).
- Output wajib disimpan di folder yang di-ignore VCS (mis. `~/security-audit-skill/<repo>/run-<N>`): `findings.json`, `REPORT.md`, `FINDINGS-DETAIL.md`, `NEEDS-VALIDATION.md`.
- Aturan validasi temuan: **Confirmed** (bukti sumber lengkap + hasil teramati, divalidasi agent independen atau manual oleh pemilik project), **Needs Validation** (fakta belum terpecahkan persis, tanpa severity), **Rejected** (terbantahkan dengan bukti). Severity = likelihood x impact; gap defense-in-depth dicatat sebagai hardening note, bukan vulnerability.
- Temuan `confirmed` wajib diperbaiki sebelum deploy; temuan `needs_validation` wajib ditindaklanjuti dalam 1 sprint. Jangan jadikan hasil audit sebagai pengganti code review biasa.
