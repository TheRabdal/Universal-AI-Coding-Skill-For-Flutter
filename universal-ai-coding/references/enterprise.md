# Project Enterprise

> Sumber otoritatif: `rules.mjs`. Jika ada perbedaan, aturan `rules.mjs` selalu menang.

Berlaku untuk project production, dipakai pengguna nyata, atau dikerjakan tim (bagian 4.1). Seluruh bagian 20 sampai 38 aturan master wajib dipatuhi. File ini hanya membantu menemukan bagian yang relevan.

## Bagian yang dibaca sesuai perubahan

| Perubahan | Bagian aturan master |
|:---|:---|
| Login, sesi, dan token | 12, 21, 32, 33 |
| Role, hak akses, dan persetujuan | 12.3, 32, 33 |
| API dan jaringan | 10, 22, 37 |
| Tabel, query, dan migrasi | 12.1, 33, 34 |
| Modul, route, dan struktur folder | 4.3, 4.4, 31 |
| Form dan tampilan | 6, 7, 28 |
| Unggah, unduh, dan ekspor file | 12.4, 32, 33, 36 |
| Dependency baru | 2.3, 23, 36 |
| Environment, CI/CD, dan rilis | 13.2, 25, 26, 30, 35 |
| Pull request | 25, 29, 38 |

## Alur kerja

1. Pastikan kategori project. Jika tidak jelas, tanyakan.
2. Baca bagian pada tabel di atas sebelum mengubah kode.
3. Periksa nilai kebijakan yang dibutuhkan, seperti durasi sesi, masa simpan jejak audit, RPO, dan RTO. Jika belum ditetapkan, tanyakan kepada pemilik project. Jangan mengarang angkanya.
4. Jika sebuah aturan tidak bisa dipenuhi, berhenti dan ajukan pengecualian tertulis (bagian 20). AI tidak boleh menyetujuinya sendiri.
5. Laporkan status Definition of Done (bagian 29) per poin: terpenuhi, gagal, atau belum diverifikasi.

## Isi pengecualian tertulis

- Aturan yang dilanggar
- Alasan
- Risiko
- Mitigasi
- Penanggung jawab
- Persetujuan pemilik project
- Tanggal kedaluwarsa
