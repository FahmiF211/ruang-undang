/**
 * ============================================================================
 * RUANG UNDANG - MAIN SCRIPT
 * Menangani konfigurasi terpusat, link WhatsApp dinamis, filter katalog,
 * menu mobile, akordion FAQ, dan animasi ringan.
 * ============================================================================
 */

(function () {
  "use strict";

  const config = window.RUANG_UNDANG_CONFIG || {
    brandName: "Ruang Undang",
    whatsappNumber: "6281770024655",
    instagramHandle: "@ruangundang.id",
    instagramUrl: "https://instagram.com/ruangundang.id",
    email: "halo@ruangundang.id",
    operatingHours: "Senin – Sabtu, 09.00 – 20.00 WIB",
    packages: {},
    messages: {
      general: "Halo {brand}, saya tertarik membuat undangan digital. Boleh minta informasi lebih lanjut?",
      template: "Halo {brand}, saya tertarik memesan template {templateName}. Boleh minta informasi lebih lanjut?",
      package: "Halo {brand}, saya ingin memesan undangan digital Paket {packageName} ({packagePrice}). Bagaimana cara memulainya?"
    }
  };

  /**
   * Normalisasi nomor WhatsApp ke format internasional Indonesia (62...)
   */
  function normalizePhone(rawPhone) {
    let digits = String(rawPhone || "").replace(/[^0-9]/g, "");
    if (digits.startsWith("0")) {
      digits = "62" + digits.slice(1);
    } else if (digits.startsWith("8")) {
      digits = "62" + digits;
    }
    return digits;
  }

  /**
   * Membuat URL WhatsApp resmi dengan encodeURIComponent
   */
  function buildWhatsAppUrl(message) {
    const cleanPhone = normalizePhone(config.whatsappNumber);
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  /**
   * Sinkronisasi data dari config.js ke elemen HTML
   */
  function hydrateFromConfig() {
    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = config.brandName;
    });

    const hoursEl = document.querySelector("[data-operating-hours]");
    if (hoursEl && config.operatingHours) {
      hoursEl.textContent = config.operatingHours;
    }

    const igLink = document.querySelector("[data-instagram-link]");
    const igHandle = document.querySelector("[data-instagram-handle]");
    if (igLink && config.instagramUrl) {
      igLink.setAttribute("href", config.instagramUrl);
    }
    if (igHandle && config.instagramHandle) {
      igHandle.textContent = config.instagramHandle;
    }

    const emailLink = document.querySelector("[data-email-link]");
    const emailText = document.querySelector("[data-email-text]");
    if (emailLink && config.email) {
      emailLink.setAttribute("href", `mailto:${config.email}`);
    }
    if (emailText && config.email) {
      emailText.textContent = config.email;
    }

    // Sinkronisasi paket harga
    if (config.packages) {
      document.querySelectorAll(".pricing-card[data-package]").forEach((card) => {
        const key = card.getAttribute("data-package");
        const pkg = config.packages[key];
        if (!pkg) return;

        const nameEl = card.querySelector("[data-pkg-name]");
        const priceEl = card.querySelector("[data-pkg-price]");
        const descEl = card.querySelector("[data-pkg-desc]");
        const listEl = card.querySelector("[data-pkg-features]");

        if (nameEl) nameEl.textContent = pkg.name;
        if (priceEl) priceEl.textContent = pkg.price;
        if (descEl) descEl.textContent = pkg.description;
        if (listEl && Array.isArray(pkg.features)) {
          listEl.innerHTML = pkg.features.map((item) => `<li>${item}</li>`).join("");
        }
      });
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /**
   * Perbarui atribut href pada semua tombol/link WhatsApp sesuai config.js
   */
  function initWhatsAppButtons() {
    document.querySelectorAll("[data-wa-action]").forEach((el) => {
      const action = el.getAttribute("data-wa-action");
      let message = config.messages.general.replace("{brand}", config.brandName);

      if (action === "template") {
        const templateName = el.getAttribute("data-template") || "Undangan Digital";
        message = config.messages.template
          .replace("{brand}", config.brandName)
          .replace("{templateName}", templateName);
      } else if (action === "package") {
        const pkgKey = el.getAttribute("data-package");
        const pkg = (config.packages && config.packages[pkgKey]) || {
          name: (pkgKey || "Pilihan").toUpperCase(),
          price: ""
        };
        message = config.messages.package
          .replace("{brand}", config.brandName)
          .replace("{packageName}", pkg.name)
          .replace("{packagePrice}", pkg.price);
      }

      const waUrl = buildWhatsAppUrl(message);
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
    });
  }

  /**
   * Navigasi responsif (Hamburger menu)
   */
  function initMobileNav() {
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("mainNav");
    if (!toggle || !nav) return;

    const closeNav = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
  }

  /**
   * Filter kategori katalog
   */
  function initCatalogFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
    const cards = document.querySelectorAll(".catalog-card[data-category]");
    if (!filterButtons.length || !cards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        cards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const shouldShow = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  /**
   * Akordion FAQ
   */
  function initFaqAccordion() {
    const items = document.querySelectorAll(".faq-item");
    items.forEach((item) => {
      const btn = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");
      if (!btn || !answer) return;

      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");

        items.forEach((other) => {
          other.classList.remove("open");
          const otherBtn = other.querySelector(".faq-question");
          const otherAns = other.querySelector(".faq-answer");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          if (otherAns) otherAns.style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          answer.style.maxHeight = `${answer.scrollHeight}px`;
        }
      });
    });

    window.addEventListener("resize", () => {
      const openItem = document.querySelector(".faq-item.open .faq-answer");
      if (openItem) {
        openItem.style.maxHeight = `${openItem.scrollHeight}px`;
      }
    });
  }

  /**
   * Animasi reveal ringan saat scroll
   */
  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateFromConfig();
    initWhatsAppButtons();
    initMobileNav();
    initCatalogFilter();
    initFaqAccordion();
    initScrollReveal();
  });
})();
