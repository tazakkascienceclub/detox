# Digital Detox (detox.scientaz.id)

Situs tiga bahasa (Indonesia, Inggris, Arab) untuk artikel penelitian "Dari Ketergantungan Digital ke Detoks Digital: FOMO, Kecemasan, dan Adaptasi Psikologis Santri dalam Transisi dari Kehidupan Rumah ke Pesantren", KMI Pondok Modern Tazakka. Berisi Beranda, Artikel (teks + 16 halaman PDF, bisa diunduh), Tim Peneliti, Institusi, Galeri, Testimoni, dan Dashboard grafik interaktif.

Situs statis (HTML, CSS, JavaScript) tanpa proses build. Dipublikasikan dengan GitHub Pages (branch `main`, folder root) di domain `detox.scientaz.id` (lihat `CNAME`).

## Backend (Supabase)

Proyek Supabase: **Website science** (`rxfmwgubbmwlyxeefbdk`). Skema ada di `supabase/detox.sql`. Situs memanggil REST API Supabase langsung dari `backend.js` memakai kunci *publishable* (publik, aman di browser). Jangan pernah memasukkan service_role / secret key ke repo ini.

| Tabel | Isi | Aturan akses publik |
|---|---|---|
| `detox_testimoni` | Testimoni pengunjung | Kirim: boleh (status otomatis `menunggu`). Baca: hanya yang `disetujui`. Ubah/hapus: tidak. Maks. 20 kiriman per 10 menit. |

### Moderasi

Supabase -> Table Editor -> `detox_testimoni` -> ubah kolom `status` dari `menunggu` ke `disetujui` (atau `ditolak`).

## Foto tim

Foto anggota tim masih gambar pengganti (`person.svg`). Untuk memasang foto asli, simpan file (mis. `m1.webp`) di folder ini dan ubah `photo` pada daftar `TEAM` di `app.js`.

## Mencoba di komputer

Jalankan `python3 -m http.server` di folder ini, lalu buka `http://localhost:8000`.
