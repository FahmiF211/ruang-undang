# Ruang Undang — Website Bisnis Undangan Digital

Website bisnis statis (HTML5, CSS3, JavaScript Vanilla) untuk jasa pembuatan undangan digital **Ruang Undang**. Ringan, responsif di HP/tablet/laptop, tanpa backend atau database, dan siap di-deploy gratis ke Vercel.

## Struktur Folder

```text
ruang-undang/
├── index.html          # Halaman utama website bisnis
├── style.css           # Stylesheet utama (Cream, Sage Green, Soft Beige, Charcoal)
├── script.js           # Logika halaman utama (WA dinamis, filter katalog, FAQ, menu mobile)
├── config.js           # Konfigurasi terpusat (brand, WhatsApp, kontak, harga paket)
├── demo/
│   ├── wedding-elegant.html
│   ├── wedding-floral.html
│   └── birthday.html
├── css/
│   └── demo.css        # Stylesheet untuk halaman demo undangan
├── js/
│   └── demo.js         # Logika demo (cover undangan, countdown, musik, RSVP WhatsApp)
├── assets/
│   ├── images/         # Gambar galeri dan aset visual
│   ├── icons/          # Favicon SVG
│   └── audio/          # Musik latar undangan (ambient-wedding.wav)
└── README.md
```

---

## 1. Cara Membuka Website Secara Lokal

1. Ekstrak file `ruang-undang-website.zip`.
2. Buka folder `ruang-undang`.
3. Anda bisa langsung klik dua kali file `index.html` untuk membukanya di browser (Chrome, Edge, Safari, atau Firefox).
4. **Opsional (Disarankan saat mengembangkan):** Jika menggunakan VS Code, instal ekstensi **Live Server**, klik kanan `index.html`, lalu pilih **Open with Live Server**.

---

## 2. Cara Mengganti Nomor WhatsApp

Semua tombol WhatsApp (di navbar, hero, katalog, paket harga, kontak, dan RSVP demo) membaca satu konfigurasi terpusat di file **`config.js`**:

1. Buka file `config.js`.
2. Cari baris:
   ```js
   whatsappNumber: "6281234567890",
   ```
3. Ganti dengan nomor WhatsApp admin Anda dalam format internasional Indonesia (diawali `62`, tanpa `+`, spasi, atau tanda hubung `-`), misalnya `"6281298765432"`.
4. Simpan file. Seluruh tombol pemesanan akan otomatis mengarah ke nomor baru.

---

## 3. Cara Mengganti Nama Brand, Kontak, dan Harga

Masih di dalam file **`config.js`**:

- **Nama Brand:** Ubah nilai `brandName: "Ruang Undang"`.
- **Instagram & Email:** Ubah `instagramHandle`, `instagramUrl`, `email`, dan `operatingHours`.
- **Harga & Fitur Paket:** Ubah objek `packages` (`basic`, `medium`, `complete`) pada bagian `price`, `description`, dan `features`. Perubahan akan otomatis tampil di kartu Paket Harga pada `index.html`.

---

## 4. Cara Mengganti Gambar

1. Siapkan gambar baru Anda (disarankan format `.jpg` atau `.webp` dengan ukuran di bawah 300 KB agar website tetap cepat dibuka).
2. Masukkan gambar ke folder `assets/images/`.
3. Untuk mengganti gambar galeri di halaman demo (`demo/wedding-elegant.html`, `demo/wedding-floral.html`, atau `demo/birthday.html`), ubah atribut `src` pada tag `<img>`:
   ```html
   <img src="../assets/images/nama-foto-baru.jpg" alt="Deskripsi foto" loading="lazy">
   ```

---

## 5. Cara Menambahkan Template Undangan Baru

1. Duplikat salah satu file demo di folder `demo/`, misalnya `demo/wedding-elegant.html`, lalu beri nama baru (contoh: `demo/wedding-adat.html`).
2. Sesuaikan judul, nama acara, tanggal countdown (`data-target-date`), dan teks di dalam file HTML baru tersebut.
3. Buka `index.html`, cari bagian `<div class="catalog-grid">`, lalu salin salah satu blok `<article class="catalog-card">...</article>`.
4. Ubah:
   - `href="demo/wedding-adat.html"` pada tombol **Lihat Demo**.
   - `data-template="Nama Template Baru"` pada tombol **Pesan Template**.

---

## 6. Cara Deploy Gratis ke Vercel

Karena website ini murni statis (tanpa build step), Anda bisa langsung men-deploy dalam hitungan menit:

1. Buat akun gratis di [vercel.com](https://vercel.com).
2. **Cara Termudah (Tanpa Git):**
   - Instal Vercel CLI (`npm i -g vercel`) atau unggah folder `ruang-undang` ke repositori GitHub Anda terlebih dahulu.
   - Di dashboard Vercel, klik **Add New Project** &rarr; pilih repositori GitHub `ruang-undang`.
   - Biarkan **Framework Preset** pada **Other** (atau kosong), **Build Command** kosong, dan **Output Directory** pada `.` (root).
   - Klik **Deploy**. Dalam beberapa detik, website Anda akan aktif dengan URL HTTPS gratis (misalnya `ruang-undang.vercel.app`).
