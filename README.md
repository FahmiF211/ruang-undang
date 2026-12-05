# Ruang Undang — Website Bisnis Undangan Digital (v2 Fixed)

Website bisnis statis (HTML5, CSS3, JavaScript Vanilla) untuk jasa pembuatan undangan digital **Ruang Undang**. Ringan, responsif di HP/tablet/laptop, tanpa backend atau database, dan siap di-deploy gratis ke Vercel.

## Perubahan Utama di Versi v2
- Nomor WhatsApp terpusat diperbarui ke **081770024655** (`6281770024655`).
- Nama pasangan utama pada demo Wedding Elegant diperbarui menjadi **Nala & Sinta**.
- Seluruh tombol WhatsApp diubah menjadi tautan `<a href="https://wa.me/...">` agar tidak terblokir pop-up blocker di browser HP.
- Sinkronisasi penuh antara kartu katalog dan halaman demo (termasuk parameter `?preset=`).
- Perbaikan countdown (`NaN` & pesan acara berlangsung), kontrol audio aman, validasi RSVP, serta responsivitas layar `320px–1440px`.

## Struktur Folder

```text
ruang-undang/
├── index.html          # Halaman utama website bisnis
├── style.css           # Stylesheet utama
├── script.js           # Logika halaman utama
├── config.js           # Konfigurasi terpusat (brand, WhatsApp, kontak, harga paket)
├── demo/
│   ├── wedding-elegant.html
│   ├── wedding-floral.html
│   └── birthday.html
├── css/
│   └── demo.css        # Stylesheet halaman demo undangan
├── js/
│   └── demo.js         # Logika halaman demo
├── assets/
│   ├── images/         # Gambar galeri (lazy loading)
│   ├── icons/          # Favicon SVG
│   └── audio/          # Musik latar (ambient-wedding.wav)
├── BUG-REPORT.md       # Daftar temuan bug & perbaikan
├── TEST-REPORT.md      # Laporan hasil pengujian pasca-perbaikan
└── README.md           # Panduan penggunaan & deployment
```

---

## 1. Cara Membuka Website Secara Lokal
1. Ekstrak `ruang-undang-v2-fixed.zip`.
2. Buka folder `ruang-undang`.
3. Buka `index.html` melalui browser HP/laptop (Chrome, Safari, Edge, atau Firefox). *(Hindari membuka dari previewer bawaan aplikasi pengelola ZIP karena sering memblokir JavaScript dan link eksternal).*

## 2. Cara Mengganti Nomor WhatsApp, Brand, dan Harga
Buka satu file saja: **`config.js`**:
- Ubah `whatsappNumber: "6281770024655"` (boleh format `628...` atau `08...`, skrip akan otomatis menormalisasikannya).
- Ubah `brandName`, `instagramHandle`, `instagramUrl`, `email`, `operatingHours`, serta objek `packages` (`basic`, `medium`, `complete`).

## 3. Cara Mengganti Gambar & Menambah Template
- **Ganti Gambar:** Simpan foto baru (< 300 KB) di `assets/images/`, lalu ubah `src` pada tag `<img>` di file demo terkait.
- **Tambah Template:** Duplikat salah satu file di `demo/`, sesuaikan isi & tanggal `data-target-date`, lalu tambahkan kartu baru di `index.html` pada bagian `<div class="catalog-grid">`.

## 4. Cara Deploy Ulang ke Vercel (Dari GitHub / HP)
1. Upload isi folder `ruang-undang` (pastikan `index.html` ada di root repository GitHub, bukan terbungkus folder `ruang-undang/` lagi).
2. Jika project sudah terhubung di Vercel (`ruang-undang.vercel.app`), setiap kali kamu melakukan **Commit changes** di GitHub, Vercel akan otomatis melakukan re-deploy dalam ~30 detik tanpa perlu setting ulang.
3. Jika membuat project baru di `vercel.com`: pilih **Add New → Project**, import repo GitHub, biarkan **Framework Preset: Other** dan **Build Command** kosong, lalu klik **Deploy**.
