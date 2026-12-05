# BUG REPORT — RUANG UNDANG

Laporan hasil audit menyeluruh terhadap source code website **Ruang Undang** (HTML5, CSS3, Vanilla JavaScript) beserta daftar perbaikan yang telah diterapkan.

## Daftar Temuan Bug & Perbaikan

### 1. Tombol WhatsApp Diblokir di Browser HP / WebView
- **Masalah:** Tombol pemesanan WhatsApp sebelumnya menggunakan elemen `<button>` dengan `window.open(...)` di JavaScript. Pada browser smartphone (Chrome/Safari/in-app browser) atau pembuka file lokal, `window.open` sering dianggap pop-up dan diblokir sehingga tombol tampak tidak bisa dipencet.
- **Perbaikan:** Seluruh 13 tombol WhatsApp di `index.html` dan tombol `#orderDemoBtn` di `demo/*.html` diubah menjadi tautan native `<a href="https://wa.me/..." target="_blank" rel="noopener noreferrer">`. `script.js` dan `js/demo.js` tetap memperbarui `href` secara dinamis dari `config.js` menggunakan `encodeURIComponent`, dengan fallback `window.location.href` jika dipicu lewat JavaScript (seperti form RSVP).

### 2. Nomor WhatsApp & Normalisasi Format `08...`
- **Masalah:** Nomor WhatsApp masih menggunakan placeholder `6281234567890` dan belum otomatis menormalisasi jika admin mengisi awalan `08...` di `config.js`.
- **Perbaikan:** Nomor WhatsApp di `config.js` dan seluruh fallback `href` diperbarui menjadi `6281770024655` (dari `081770024655`). Ditambahkan fungsi `normalizePhone()` di `script.js` dan `js/demo.js` agar angka `08...` atau `8...` otomatis dikonversi ke format internasional `628...`.

### 3. Ketidaksesuaian Data Katalog dengan Halaman Demo
- **Masalah:**
  - Tanggal di kartu katalog `index.html` (2026) berbeda dengan tanggal pada halaman demo `demo/*.html` (2027).
  - Nama pasangan pada Wedding Elegant belum menggunakan `"Nala & Sinta"`.
  - Parameter `?preset=minimalist`, `?preset=islamic`, dan `?preset=anniversary` hanya mengubah label topbar demo, tidak mengubah nama pasangan, monogram, tanggal acara, target countdown, dan nama template tombol pesan.
- **Perbaikan:**
  - Menyelaraskan seluruh tanggal dan nama pasangan antara `index.html` dan `demo/*.html` (Wedding Elegant menggunakan **Nala & Sinta**, 24 Juli 2027).
  - Memperluas `initGuestAndPreset()` di `js/demo.js` agar `?preset=minimalist` (Salma & Dimas, 07 November 2027), `?preset=islamic` (Fatimah & Zaki, 15 Januari 2028), dan `?preset=anniversary` (Rina & Bagus, 20 Desember 2027) mengubah seluruh konten terkait secara konsisten.

### 4. Countdown Tidak Menangani Tanggal Tidak Valid (`NaN`) & Acara Sudah Lewat
- **Masalah:** Jika atribut `data-target-date` salah format, countdown berpotensi menampilkan `NaN`. Selain itu, jika tanggal acara sudah lewat, countdown hanya berhenti di `00` tanpa keterangan status.
- **Perbaikan:** Menambahkan pengecekan `Number.isNaN(targetTime)`, menampilkan pesan `"Acara telah berlangsung. Terima kasih atas doa dan kehadirannya."` saat `diff <= 0`, serta menghentikan `setInterval` agar tidak berjalan sia-sia.

### 5. Penanganan Audio Latar & Siklus Hidup Halaman
- **Masalah:** Jika file audio gagal dimuat, tombol musik tetap terlihat aktif, dan audio tidak otomatis berhenti saat pengguna berpindah halaman/tab.
- **Perbaikan:** Menambahkan listener `error` pada elemen `<audio>` untuk menonaktifkan tombol secara aman tanpa error console, serta menambahkan listener `pagehide` dan `visibilitychange` untuk menjeda audio otomatis saat pengguna meninggalkan halaman.

### 6. Validasi Form RSVP & Transparansi Tanpa Database
- **Masalah:** Input nama yang hanya berisi spasi lolos menjadi `"Tamu Undangan"` dan tidak menampilkan pesan validasi visual.
- **Perbaikan:** Menambahkan validasi trim pada `rsvpName` dengan pesan error inline `#rsvpError` serta catatan bahwa pratinjau ucapan bersifat sementara di sisi klien (tanpa database).

### 7. Responsivitas Layar Sangat Kecil (320px–420px) & Cover Undangan
- **Masalah:**
  - `.invite-cover` pada layar pendek/kecil tidak memiliki `overflow-y: auto`, sehingga tombol **Buka Undangan** berisiko terpotong.
  - `.mockup-backdrop` (`340px`) dan `.phone-mockup` (`276px`) pada `style.css` melebihi lebar layar `320px`.
  - `.demo-topbar` pada layar `< 480px` terlalu sempit jika label kategori panjang tampil penuh.
- **Perbaikan:** Menambahkan `overflow-y: auto` pada `.invite-cover`, menyesuaikan ukuran `.mockup-backdrop` dan `.phone-mockup` pada `@media (max-width: 420px)`, serta menyembunyikan `#demoCategoryLabel` pada `@media (max-width: 520px)` agar tombol kembali dan pesan tetap lega.
