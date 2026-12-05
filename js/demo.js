/**
 * ============================================================================
 * RUANG UNDANG - DEMO INVITATION SCRIPT
 * Menangani: Cover Buka Undangan, Nama Tamu (?to=), Preset Katalog (?preset=),
 * Countdown (validasi NaN & acara berlangsung), Musik Latar aman,
 * RSVP WhatsApp (validasi + encodeURIComponent), dan pratinjau ucapan lokal.
 * ============================================================================
 */

(function () {
  "use strict";

  const config = window.RUANG_UNDANG_CONFIG || {
    brandName: "Ruang Undang",
    whatsappNumber: "6281770024655"
  };

  function normalizePhone(rawPhone) {
    let digits = String(rawPhone || "").replace(/[^0-9]/g, "");
    if (digits.startsWith("0")) {
      digits = "62" + digits.slice(1);
    } else if (digits.startsWith("8")) {
      digits = "62" + digits;
    }
    return digits;
  }

  function buildWhatsAppUrl(message) {
    const cleanPhone = normalizePhone(config.whatsappNumber);
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  // Personalisasi nama tamu (?to=) & sinkronisasi preset kategori (?preset=)
  function initGuestAndPreset() {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("to");
    const guestEl = document.getElementById("guestName");
    if (guest && guestEl) {
      guestEl.textContent = guest.trim();
    }

    const presets = {
      minimalist: {
        label: "Demo: Wedding Minimalist (Nordic Sage)",
        templateName: "Wedding Minimalist",
        monogram: "S & D",
        title: "Salma & Dimas",
        dateText: "Minggu, 07 November 2027",
        targetDate: "2027-11-07T09:00:00+07:00",
        eventName: "Pernikahan Salma & Dimas",
        host1: "Salma Khairunnisa",
        host2: "Dimas Pratama"
      },
      islamic: {
        label: "Demo: Islamic Wedding (Sakinah Olive)",
        templateName: "Islamic Wedding",
        monogram: "F & Z",
        title: "Fatimah & Zaki",
        dateText: "Sabtu, 15 Januari 2028",
        targetDate: "2028-01-15T09:00:00+07:00",
        eventName: "Walimatul Ursy Fatimah & Zaki",
        host1: "Fatimah Az-Zahra",
        host2: "Zaki Mubarak"
      },
      anniversary: {
        label: "Demo: Anniversary Invitation (Golden Years)",
        templateName: "Anniversary Invitation",
        monogram: "10th",
        title: "Rina & Bagus",
        dateText: "Senin, 20 Desember 2027",
        targetDate: "2027-12-20T18:30:00+07:00",
        eventName: "10th Anniversary Rina & Bagus",
        host1: "Rina Wijaya",
        host2: "Bagus Santoso"
      }
    };

    const presetKey = params.get("preset");
    const preset = presets[presetKey];
    if (!preset) return;

    const badgeEl = document.getElementById("demoCategoryLabel");
    if (badgeEl) badgeEl.textContent = preset.label;

    const monogramEl = document.querySelector(".cover-monogram");
    if (monogramEl) monogramEl.textContent = preset.monogram;

    const titleEl = document.querySelector(".cover-title");
    if (titleEl) titleEl.textContent = preset.title;

    const dateEl = document.querySelector(".cover-date");
    if (dateEl) dateEl.textContent = preset.dateText;

    const hostTitles = document.querySelectorAll(".host-card h3");
    if (hostTitles[0]) hostTitles[0].textContent = preset.host1;
    if (hostTitles[1]) hostTitles[1].textContent = preset.host2;

    const countdownEl = document.getElementById("countdown");
    if (countdownEl) countdownEl.setAttribute("data-target-date", preset.targetDate);

    const formEl = document.getElementById("rsvpForm");
    if (formEl) formEl.setAttribute("data-event-name", preset.eventName);

    const orderBtn = document.getElementById("orderDemoBtn");
    if (orderBtn) orderBtn.setAttribute("data-template", preset.templateName);
  }

  // Tombol Buka Undangan & Pemutar Musik yang aman terhadap kebijakan autoplay & error
  function initCoverAndMusic() {
    const cover = document.getElementById("inviteCover");
    const openBtn = document.getElementById("openInviteBtn");
    const audio = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicToggle");

    let isPlaying = false;
    let audioAvailable = Boolean(audio);

    const updateMusicUI = () => {
      if (!musicBtn) return;
      if (!audioAvailable) {
        musicBtn.classList.remove("is-playing");
        musicBtn.disabled = true;
        musicBtn.title = "Audio latar tidak tersedia";
        musicBtn.setAttribute("aria-label", "Audio latar tidak tersedia");
        musicBtn.textContent = "✕";
        return;
      }
      musicBtn.classList.toggle("is-playing", isPlaying);
      musicBtn.setAttribute("aria-label", isPlaying ? "Jeda musik latar" : "Putar musik latar");
      musicBtn.textContent = isPlaying ? "❚❚" : "♪";
    };

    const pauseMusic = () => {
      if (audio && !audio.paused) {
        audio.pause();
      }
      isPlaying = false;
      updateMusicUI();
    };

    const playMusicSafe = () => {
      if (!audio || !audioAvailable || !audio.paused) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            isPlaying = true;
            updateMusicUI();
          })
          .catch(() => {
            isPlaying = false;
            updateMusicUI();
          });
      }
    };

    if (audio) {
      audio.addEventListener("error", () => {
        audioAvailable = false;
        isPlaying = false;
        updateMusicUI();
      });
    }

    if (openBtn && cover) {
      openBtn.addEventListener("click", () => {
        cover.classList.add("is-opened");
        document.body.classList.remove("is-locked");
        playMusicSafe();
      });
    }

    if (musicBtn && audio) {
      musicBtn.addEventListener("click", () => {
        if (!audioAvailable) return;
        if (isPlaying) {
          pauseMusic();
        } else {
          playMusicSafe();
        }
      });
    }

    // Hentikan audio saat pengguna berpindah halaman atau menutup tab
    window.addEventListener("pagehide", pauseMusic);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pauseMusic();
    });

    updateMusicUI();
  }

  // Hitung Mundur Acara (validasi tanggal & kondisi acara sudah berlangsung)
  function initCountdown() {
    const container = document.getElementById("countdown");
    const statusEl = document.getElementById("countdownStatus");
    if (!container) return;

    const targetDateStr = container.getAttribute("data-target-date") || "2027-07-24T09:00:00+07:00";
    const targetTime = new Date(targetDateStr).getTime();

    const daysEl = document.getElementById("cdDays");
    const hoursEl = document.getElementById("cdHours");
    const minsEl = document.getElementById("cdMins");
    const secsEl = document.getElementById("cdSecs");

    if (Number.isNaN(targetTime)) {
      if (statusEl) {
        statusEl.textContent = "Tanggal acara belum dikonfigurasi dengan benar.";
        statusEl.hidden = false;
      }
      return;
    }

    let timerId = null;

    const tick = () => {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        if (daysEl) daysEl.textContent = "00";
        if (hoursEl) hoursEl.textContent = "00";
        if (minsEl) minsEl.textContent = "00";
        if (secsEl) secsEl.textContent = "00";
        if (statusEl) {
          statusEl.textContent = "Acara telah berlangsung. Terima kasih atas doa dan kehadirannya.";
          statusEl.hidden = false;
        }
        if (timerId !== null) clearInterval(timerId);
        return;
      }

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
    timerId = setInterval(tick, 1000);
  }

  // Form RSVP via WhatsApp dengan validasi input
  function initRsvpForm() {
    const form = document.getElementById("rsvpForm");
    if (!form) return;

    const nameInput = document.getElementById("rsvpName");
    const statusInput = document.getElementById("rsvpStatus");
    const countInput = document.getElementById("rsvpCount");
    const wishInput = document.getElementById("rsvpWish");
    const errorEl = document.getElementById("rsvpError");
    const wishesList = document.getElementById("wishesList");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const eventName = form.getAttribute("data-event-name") || "Acara Spesial";
      const name = (nameInput?.value || "").trim();
      const status = statusInput?.value || "Hadir";
      const count = countInput?.value || "1";
      const wish = (wishInput?.value || "").trim();

      if (!name) {
        if (errorEl) {
          errorEl.textContent = "Mohon isi nama lengkap Anda terlebih dahulu sebelum mengirim RSVP.";
          errorEl.hidden = false;
        }
        if (nameInput) nameInput.focus();
        return;
      }

      if (errorEl) {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }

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

      const waUrl = buildWhatsAppUrl(message);
      const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
      if (!opened) {
        window.location.href = waUrl;
      }
    });
  }

  // Tombol pesan desain ini dari topbar demo
  function initOrderThisTemplate() {
    const el = document.getElementById("orderDemoBtn");
    if (!el) return;
    const templateName = el.getAttribute("data-template") || "Undangan Digital";
    const msg = `Halo ${config.brandName}, saya tertarik memesan template ${templateName}. Boleh minta informasi lebih lanjut?`;
    const waUrl = buildWhatsAppUrl(msg);

    if (el.tagName === "A") {
      el.setAttribute("href", waUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.addEventListener("click", () => {
        const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
        if (!opened) {
          window.location.href = waUrl;
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initGuestAndPreset();
    initCoverAndMusic();
    initCountdown();
    initRsvpForm();
    initOrderThisTemplate();
  });
})();
