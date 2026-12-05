/**
 * ============================================================================
 * RUANG UNDANG - DEMO INVITATION SCRIPT
 * Menangani: Cover Buka Undangan, Nama Tamu (?to=), Countdown, Musik Latar,
 * RSVP WhatsApp (encodeURIComponent), dan Ucapan Tamu statis.
 * ============================================================================
 */

(function () {
  "use strict";

  const config = window.RUANG_UNDANG_CONFIG || {
    brandName: "Ruang Undang",
    whatsappNumber: "6281234567890"
  };

  function buildWhatsAppUrl(message) {
    const cleanPhone = String(config.whatsappNumber || "").replace(/[^0-9]/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  // Personalisasi nama tamu via query parameter ?to=Nama+Tamu
  function initGuestName() {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("to");
    const guestEl = document.getElementById("guestName");
    if (guest && guestEl) {
      guestEl.textContent = guest;
    }

    // Preset opsional untuk menampilkan variasi kategori katalog
    const preset = params.get("preset");
    const badgeEl = document.getElementById("demoCategoryLabel");
    if (preset === "minimalist" && badgeEl) {
      badgeEl.textContent = "Demo: Wedding Minimalist (Nordic Sage)";
    } else if (preset === "islamic" && badgeEl) {
      badgeEl.textContent = "Demo: Islamic Wedding (Sakinah Olive)";
    } else if (preset === "anniversary" && badgeEl) {
      badgeEl.textContent = "Demo: Anniversary Invitation (Golden Years)";
    }
  }

  // Tombol Buka Undangan & Pemutar Musik
  function initCoverAndMusic() {
    const cover = document.getElementById("inviteCover");
    const openBtn = document.getElementById("openInviteBtn");
    const audio = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicToggle");

    let isPlaying = false;

    const updateMusicUI = () => {
      if (!musicBtn) return;
      musicBtn.classList.toggle("is-playing", isPlaying);
      musicBtn.setAttribute("aria-label", isPlaying ? "Jeda musik latar" : "Putar musik latar");
      musicBtn.innerHTML = isPlaying ? "❚❚" : "♪";
    };

    if (openBtn && cover) {
      openBtn.addEventListener("click", () => {
        cover.classList.add("is-opened");
        document.body.classList.remove("is-locked");

        if (audio) {
          audio.play()
            .then(() => {
              isPlaying = true;
              updateMusicUI();
            })
            .catch(() => {
              isPlaying = false;
              updateMusicUI();
            });
        }
      });
    }

    if (musicBtn && audio) {
      musicBtn.addEventListener("click", () => {
        if (isPlaying) {
          audio.pause();
          isPlaying = false;
        } else {
          audio.play().catch(() => {});
          isPlaying = true;
        }
        updateMusicUI();
      });
    }
  }

  // Hitung Mundur Acara
  function initCountdown() {
    const container = document.getElementById("countdown");
    if (!container) return;

    const targetDateStr = container.getAttribute("data-target-date") || "2027-06-20T09:00:00+07:00";
    const targetTime = new Date(targetDateStr).getTime();

    const daysEl = document.getElementById("cdDays");
    const hoursEl = document.getElementById("cdHours");
    const minsEl = document.getElementById("cdMins");
    const secsEl = document.getElementById("cdSecs");

    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, targetTime - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
      if (minsEl) minsEl.textContent = String(mins).padStart(2, "0");
      if (secsEl) secsEl.textContent = String(secs).padStart(2, "0");
    };

    tick();
    setInterval(tick, 1000);
  }

  // Form RSVP via WhatsApp + Tambah ke daftar ucapan lokal
  function initRsvpForm() {
    const form = document.getElementById("rsvpForm");
    if (!form) return;

    const eventName = form.getAttribute("data-event-name") || "Acara Spesial";
    const wishesList = document.getElementById("wishesList");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("rsvpName")?.value || "").trim() || "Tamu Undangan";
      const status = document.getElementById("rsvpStatus")?.value || "Hadir";
      const count = document.getElementById("rsvpCount")?.value || "1";
      const wish = (document.getElementById("rsvpWish")?.value || "").trim();

      if (wishesList && wish) {
        const item = document.createElement("div");
        item.className = "wish-item";
        const strong = document.createElement("strong");
        strong.textContent = `${name} (${status})`;
        const p = document.createElement("p");
        p.textContent = wish;
        item.appendChild(strong);
        item.appendChild(p);
        wishesList.prepend(item);
      }

      const message =
        `Halo, saya ${name}. Saya ingin mengonfirmasi kehadiran untuk acara *${eventName}*:\n` +
        `• Status: ${status}\n` +
        `• Jumlah Tamu: ${count} orang` +
        (wish ? `\n• Ucapan: "${wish}"` : "");

      window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    });
  }

  // Tombol pesan desain ini dari topbar demo
  function initOrderThisTemplate() {
    const btn = document.getElementById("orderDemoBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const templateName = btn.getAttribute("data-template") || "Undangan Digital";
      const msg = `Halo ${config.brandName}, saya tertarik memesan template ${templateName}. Boleh minta informasi lebih lanjut?`;
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initGuestName();
    initCoverAndMusic();
    initCountdown();
    initRsvpForm();
    initOrderThisTemplate();
  });
})();
