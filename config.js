/**
 * ============================================================================
 * KONFIGURASI UTAMA - RUANG UNDANG
 * ============================================================================
 * Ubah informasi bisnis, nomor WhatsApp, media sosial, dan harga paket
 * di satu file ini saja. Perubahan akan otomatis diterapkan ke seluruh halaman.
 * ============================================================================
 */

window.RUANG_UNDANG_CONFIG = {
  // 1. Identitas Brand
  brandName: "Ruang Undang",
  brandTagline: "Setiap Momen Pantas Dirayakan dengan Cara yang Istimewa.",

  // 2. Nomor WhatsApp (Gunakan format internasional Indonesia tanpa '+' atau spasi, contoh: 6281234567890)
  whatsappNumber: "6281234567890",

  // 3. Kontak & Media Sosial (Placeholder - silakan ganti dengan akun asli Anda)
  instagramHandle: "@ruangundang.id",
  instagramUrl: "https://instagram.com/ruangundang.id",
  email: "halo@ruangundang.id",
  operatingHours: "Senin – Sabtu, 09.00 – 20.00 WIB",
  city: "Indonesia",

  // 4. Daftar Paket Harga
  packages: {
    basic: {
      name: "BASIC",
      price: "Rp30.000",
      description: "Cocok untuk undangan ringkas dan praktis.",
      features: [
        "Desain undangan sederhana",
        "Informasi acara lengkap",
        "Link undangan unik",
        "Tampilan mobile-friendly"
      ]
    },
    medium: {
      name: "MEDIUM",
      price: "Rp50.000",
      description: "Pilihan favorit untuk pernikahan dan acara keluarga.",
      popular: true,
      features: [
        "Semua fitur paket Basic",
        "Galeri foto momen spesial",
        "Musik latar romantis/ceria",
        "Countdown menuju hari acara"
      ]
    },
    complete: {
      name: "COMPLETE",
      price: "Rp100.000",
      description: "Pengalaman undangan eksklusif dengan kustomisasi penuh.",
      features: [
        "Semua fitur paket Medium",
        "RSVP atau konfirmasi kehadiran",
        "Kolom ucapan & doa tamu",
        "Kustomisasi desain & warna"
      ]
    }
  },

  // 5. Template Pesan Otomatis WhatsApp
  messages: {
    general: "Halo {brand}, saya tertarik membuat undangan digital. Boleh minta informasi lebih lanjut?",
    template: "Halo {brand}, saya tertarik memesan template {templateName}. Boleh minta informasi lebih lanjut?",
    package: "Halo {brand}, saya ingin memesan undangan digital Paket {packageName} ({packagePrice}). Bagaimana cara memulainya?"
  }
};
