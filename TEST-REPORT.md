# TEST REPORT — RUANG UNDANG

Laporan hasil pengujian pasca-perbaikan (**Regression Testing**). Pengujian dibedakan secara jujur antara **pengujian otomatis di sandbox** (link checker & `node --check`), **audit kode statis**, dan **pengujian interaksi browser/perangkat nyata** yang belum dapat dijalankan langsung di lingkungan CLI.

## Ringkasan Pengujian Otomatis (Terverifikasi)
- **HTML & Asset Link Check (Python):** 4 file HTML (`index.html`, `demo/wedding-elegant.html`, `demo/wedding-floral.html`, `demo/birthday.html`) diperiksa — **0 broken links**, seluruh 16 tautan `wa.me` menggunakan `6281770024655`.
- **JavaScript Syntax Check (`node --check`):** `config.js`, `script.js`, dan `js/demo.js` lulus tanpa syntax error.
- **Config Verification:** `window.RUANG_UNDANG_CONFIG.whatsappNumber` terverifikasi `"6281770024655"`.

---

## Tabel Hasil Pengujian

| Fitur | Status | Metode Pengujian & Keterangan |
| --- | --- | --- |
| **Navbar** | PASS (Audit Kode) | Seluruh tautan `#beranda`, `#katalog`, `#harga`, `#tentang`, `#kontak` terverifikasi cocok dengan `id` section di `index.html`. |
| **Hamburger menu** | BELUM TERVERIFIKASI DI BROWSER | Logika toggle `.is-open`, `aria-expanded`, tutup saat klik menu & tombol `Escape` valid di `script.js`; interaksi tap di HP perlu diuji manual. |
| **WhatsApp** | PASS (Otomatis + Audit Kode) | 16 tautan `<a href="https://wa.me/6281770024655?text=...">` terverifikasi menggunakan `encodeURIComponent` & normalisasi `08...` -> `628...`. Pengiriman ke aplikasi WA asli perlu dicek di HP. |
| **Katalog** | PASS (Otomatis + Audit Kode) | 6 kartu katalog memiliki nama pasangan, tanggal, dan kategori yang konsisten dengan halaman demonya (termasuk `Nala & Sinta`). |
| **Filter katalog** | BELUM TERVERIFIKASI DI BROWSER | Logika `.filter-btn[data-filter]` dan `.is-hidden` valid di `script.js`; klik interaktif belum dijalankan di headless browser. |
| **Lihat Demo** | PASS (Otomatis) | Seluruh 6 tombol `Lihat Demo` mengarah ke file HTML yang ada (`demo/wedding-elegant.html`, `demo/wedding-floral.html`, `demo/birthday.html`) dengan `?preset=` yang ditangani `js/demo.js`. |
| **Buka Undangan** | BELUM TERVERIFIKASI DI BROWSER | Handler `#openInviteBtn` menghapus `is-locked` dan menambah `is-opened`, serta `.invite-cover` diberi `overflow-y: auto` untuk layar kecil; perlu uji visual di browser HP. |
| **Musik** | BELUM TERVERIFIKASI DI BROWSER | File `assets/audio/ambient-wedding.wav` (176 KB) ada dan path valid; handler `error`, `pagehide`, dan toggle `♪`/`❚❚` sudah terpasang, namun pemutaran audio nyata perlu dicek di browser. |
| **Countdown** | PASS (Audit Kode + `node --check`) | Validasi `isNaN(targetTime)`, zona waktu `+07:00`, dan kondisi `diff <= 0` ("Acara telah berlangsung") sudah diterapkan di `js/demo.js`. |
| **RSVP** | BELUM TERVERIFIKASI DI BROWSER | Validasi nama kosong (`#rsvpError`), pratinjau ucapan lokal tanpa database, dan pembentukan URL `wa.me` terverifikasi di kode; submit form nyata perlu diuji di browser. |
| **FAQ** | BELUM TERVERIFIKASI DI BROWSER | Accordion toggle + kalkulasi ulang `maxHeight` saat `resize` valid di `script.js`; klik buka/tutup belum diuji di browser. |
| **Responsive** | PASS (Audit CSS) | Breakpoint `320px–420px`, `520px`, `768px`, `992px`, dan desktop `1160px+` sudah diaudit agar bebas overflow horizontal. Uji visual langsung di perangkat 320px–1440px disarankan. |
| **Google Maps** | PASS (Otomatis) | Ketiga halaman demo memiliki tautan eksternal `https://maps.google.com/?q=...` yang valid dengan `target="_blank"` dan `rel="noopener noreferrer"`. |
| **Semua halaman demo** | PASS (Otomatis) | `wedding-elegant.html`, `wedding-floral.html`, `birthday.html` beserta `css/demo.css`, `js/demo.js`, dan seluruh 9 gambar galeri terverifikasi ada tanpa link rusak. |

## Catatan Keterbatasan Lingkungan
Lingkungan sandbox CLI tidak memiliki browser GUI (Chromium/Safari) maupun perangkat HP fisik, sehingga pengujian interaktif berbasis DOM/audio/viewport nyata ditandai **BELUM TERVERIFIKASI DI BROWSER** dan direkomendasikan untuk diuji langsung setelah deploy ke Vercel.
