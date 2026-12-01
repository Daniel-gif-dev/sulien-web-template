(() => {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config) {
    console.error("SITE_CONFIG is missing. Ensure config.js is loaded before script.js.");
    return;
  }

  /* ------------------------------------------------------------------------
     SVG ICONS (Clean, zero-dependency inline SVGs)
     ------------------------------------------------------------------------ */
  const WHATSAPP_SVG = `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.1-1.33a10 10 0 0 0 4.94 1.3h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.56 2 12.04 2Zm5.82 14.17c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.07.12.07.72-.17 1.4Z"/>
    </svg>
  `;

  const PIN_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  `;

  const BENEFIT_ICONS = {
    shield: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    `,
    map: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>
        <line x1="9" y1="3" x2="9" y2="18"/>
        <line x1="15" y1="6" x2="15" y2="21"/>
      </svg>
    `,
    key: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="7.5" cy="15.5" r="5.5"/>
        <path d="m21 2-9.6 9.6"/>
        <path d="m15.5 7.5 3 3L22 7l-3-3"/>
      </svg>
    `,
    chart: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 3v18h18"/>
        <path d="m19 9-5 5-4-4-3 3"/>
      </svg>
    `,
  };

  /* ------------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------------ */
  function buildWhatsAppUrl(message) {
    const cleanNumber = String(config.whatsapp || "").replace(/\D/g, "");
    const text = encodeURIComponent(message || config.whatsappDefaultMessage || "");
    return `https://wa.me/${cleanNumber}?text=${text}`;
  }

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value == null ? "" : String(value);
    return div.innerHTML;
  }

  function setMetaContent(selector, content) {
    const el = document.querySelector(selector);
    if (el && content) {
      el.setAttribute("content", content);
    }
  }

  /* ------------------------------------------------------------------------
     1. APPLY BRAND THEME & META FROM CONFIG
     ------------------------------------------------------------------------ */
  function applyBrandConfig() {
    const root = document.documentElement;
    const colors = config.colors || {};
    if (colors.primary) root.style.setProperty("--color-primary", colors.primary);
    if (colors.accent) root.style.setProperty("--color-accent", colors.accent);
    if (colors.background) root.style.setProperty("--color-bg", colors.background);
    if (colors.text) root.style.setProperty("--color-text", colors.text);

    const pageTitle = `${config.businessName} | ${config.tagline}`;
    document.title = pageTitle;

    setMetaContent('meta[name="description"]', config.seoDescription || config.tagline);
    setMetaContent('meta[name="theme-color"]', colors.primary || "#0B1B32");
    setMetaContent('meta[property="og:title"]', pageTitle);
    setMetaContent('meta[property="og:description"]', config.seoDescription || config.tagline);
    setMetaContent('meta[property="og:image"]', config.hero?.image || "");

    const faviconEl = document.getElementById("site-favicon");
    if (faviconEl && config.favicon) {
      faviconEl.setAttribute("href", config.favicon);
    }

    // Header & Footer Brand Identity
    const headerLogo = document.getElementById("header-logo");
    const footerLogo = document.getElementById("footer-logo");
    const headerName = document.getElementById("header-brand-name");
    const footerName = document.getElementById("footer-brand-name");
    const footerTagline = document.getElementById("footer-tagline");

    [headerLogo, footerLogo].forEach((img) => {
      if (img) {
        img.src = config.logo || "assets/logo.svg";
        img.alt = `${config.businessName} logo`;
      }
    });

    if (headerName) headerName.textContent = config.businessName;
    if (footerName) footerName.textContent = config.businessName;
    if (footerTagline) footerTagline.textContent = config.tagline;

    // WhatsApp Links & Inline Icons
    const defaultWaUrl = buildWhatsAppUrl(config.whatsappDefaultMessage);
    ["header-whatsapp-btn", "mobile-whatsapp-btn", "hero-whatsapp-btn", "floating-whatsapp-btn", "footer-whatsapp"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) el.href = defaultWaUrl;
      }
    );

    document.querySelectorAll(".wa-icon-wrap, .wa-float-icon").forEach((wrap) => {
      wrap.innerHTML = WHATSAPP_SVG;
    });

    // Contact Details & Footer
    const cleanPhoneHref = `tel:${String(config.phone || "").replace(/\s+/g, "")}`;
    const cleanEmailHref = `mailto:${config.email || ""}`;
    const igHandle = String(config.instagram || "").replace(/^@/, "");
    const igUrl = config.instagramUrl || `https://instagram.com/${igHandle}`;

    const contactPhone = document.getElementById("contact-phone-link");
    const contactEmail = document.getElementById("contact-email-link");
    const contactAddress = document.getElementById("contact-address-text");
    const contactIg = document.getElementById("contact-instagram-link");

    if (contactPhone) {
      contactPhone.textContent = config.phone;
      contactPhone.href = cleanPhoneHref;
    }
    if (contactEmail) {
      contactEmail.textContent = config.email;
      contactEmail.href = cleanEmailHref;
    }
    if (contactAddress) contactAddress.textContent = config.officeAddress;
    if (contactIg) {
      contactIg.textContent = `@${igHandle}`;
      contactIg.href = igUrl;
    }

    const footerPhone = document.getElementById("footer-phone");
    const footerEmail = document.getElementById("footer-email");
    const footerAddress = document.getElementById("footer-address");
    const footerIg = document.getElementById("footer-instagram");
    const footerCopyright = document.getElementById("footer-copyright");

    if (footerPhone) {
      footerPhone.textContent = config.phone;
      footerPhone.href = cleanPhoneHref;
    }
    if (footerEmail) {
      footerEmail.textContent = config.email;
      footerEmail.href = cleanEmailHref;
    }
    if (footerAddress) footerAddress.textContent = config.officeAddress;
    if (footerIg) footerIg.href = igUrl;
    if (footerCopyright) {
      const year = new Date().getFullYear();
      footerCopyright.textContent = `© ${year} ${config.businessName}. All rights reserved.`;
    }
  }

  /* ------------------------------------------------------------------------
     2. HERO & TRUST BAR RENDERING
     ------------------------------------------------------------------------ */
  function renderHeroAndStats() {
    const hero = config.hero || {};
    const heroImg = document.getElementById("hero-image");
    const eyebrow = document.getElementById("hero-eyebrow");
    const headline = document.getElementById("hero-headline");
    const subheadline = document.getElementById("hero-subheadline");
    const primaryCta = document.getElementById("hero-primary-cta-text");
    const secondaryCta = document.getElementById("hero-secondary-btn");

    if (heroImg && hero.image) {
      heroImg.src = hero.image;
      heroImg.alt = hero.imageAlt || `${config.businessName} featured property`;
    }
    if (eyebrow) eyebrow.textContent = hero.eyebrow || "";
    if (headline) headline.textContent = hero.headline || config.businessName;
    if (subheadline) subheadline.textContent = hero.subheadline || config.tagline;
    if (primaryCta && hero.primaryCtaText) primaryCta.textContent = hero.primaryCtaText;
    if (secondaryCta && hero.secondaryCtaText) secondaryCta.textContent = hero.secondaryCtaText;

    const statsGrid = document.getElementById("trust-stats-grid");
    if (statsGrid && Array.isArray(config.stats)) {
      statsGrid.innerHTML = config.stats
        .map(
          (item) => `
          <div class="trust-item">
            <dt class="trust-label">${escapeHtml(item.label)}</dt>
            <dd class="trust-value">${escapeHtml(item.value)}</dd>
          </div>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     3. LISTINGS RENDERING & FILTERING
     ------------------------------------------------------------------------ */
  function renderListings(filterStatus = "All") {
    const grid = document.getElementById("listings-grid");
    if (!grid) return;

    const items = Array.isArray(config.listings) ? config.listings : [];
    const filtered =
      filterStatus === "All"
        ? items
        : items.filter((item) => item.status.toLowerCase() === filterStatus.toLowerCase());

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="listings-empty">No properties currently listed under "${escapeHtml(filterStatus)}".</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((property) => {
        const isRent = String(property.status).toLowerCase() === "for rent";
        const badgeClass = isRent ? "is-rent" : "is-sale";
        const waMessage = `Hello ${config.businessName}, I am interested in "${property.title}" located in ${property.location} (${property.price}). Please share more details and viewing availability.`;
        const waHref = buildWhatsAppUrl(waMessage);

        return `
          <article class="listing-card reveal is-visible">
            <div class="listing-media">
              <img
                class="listing-img"
                src="${escapeHtml(property.image)}"
                alt="${escapeHtml(property.title)} in ${escapeHtml(property.location)}"
                loading="lazy"
                decoding="async"
              />
              <span class="listing-badge ${badgeClass}">${escapeHtml(property.status)}</span>
            </div>

            <div class="listing-body">
              <p class="listing-price">${escapeHtml(property.price)}</p>
              <h3 class="listing-title">${escapeHtml(property.title)}</h3>
              <p class="listing-location">
                ${PIN_SVG}
                <span>${escapeHtml(property.location)}</span>
              </p>

              <div class="listing-specs" aria-label="Property specifications">
                <div class="spec-item">
                  <span class="spec-value">${escapeHtml(property.bedrooms)}</span>
                  <span class="spec-label">Beds</span>
                </div>
                <div class="spec-item">
                  <span class="spec-value">${escapeHtml(property.bathrooms)}</span>
                  <span class="spec-label">Baths</span>
                </div>
                <div class="spec-item">
                  <span class="spec-value">${escapeHtml(property.size)}</span>
                  <span class="spec-label">Area</span>
                </div>
              </div>

              <a
                class="btn btn-primary btn-block"
                href="${waHref}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="wa-icon-wrap" aria-hidden="true">${WHATSAPP_SVG}</span>
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function initListingFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter") || "All";
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderListings(selected);
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. WHY CHOOSE US, HOW IT WORKS, TESTIMONIALS
     ------------------------------------------------------------------------ */
  function renderBenefits() {
    const grid = document.getElementById("benefits-grid");
    if (!grid || !Array.isArray(config.benefits)) return;

    grid.innerHTML = config.benefits
      .map((item) => {
        const iconSvg = BENEFIT_ICONS[item.icon] || BENEFIT_ICONS.shield;
        return `
          <article class="benefit-card reveal">
            <div class="benefit-icon">${iconSvg}</div>
            <h3 class="benefit-title">${escapeHtml(item.title)}</h3>
            <p class="benefit-desc">${escapeHtml(item.description)}</p>
          </article>
        `;
      })
      .join("");
  }

  function renderProcess() {
    const list = document.getElementById("process-steps");
    if (!list || !Array.isArray(config.steps)) return;

    list.innerHTML = config.steps
      .map(
        (step, index) => `
        <li class="process-card reveal">
          <span class="process-step-num" aria-hidden="true">0${index + 1}</span>
          <h3 class="process-title">${escapeHtml(step.title)}</h3>
          <p class="process-desc">${escapeHtml(step.description)}</p>
        </li>
      `
      )
      .join("");
  }

  function renderTestimonials() {
    const grid = document.getElementById("testimonials-grid");
    if (!grid || !Array.isArray(config.testimonials)) return;

    grid.innerHTML = config.testimonials
      .map(
        (review) => `
        <article class="testimonial-card reveal">
          <div>
            <div class="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <blockquote class="testimonial-quote">“${escapeHtml(review.quote)}”</blockquote>
          </div>
          <div class="testimonial-author">
            <p class="testimonial-name">${escapeHtml(review.name)}</p>
            <p class="testimonial-role">${escapeHtml(review.role)}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     5. MOBILE NAVIGATION MENU
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-nav");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      drawer.hidden = !open;
    }

    toggle.addEventListener("click", () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isExpanded);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. INQUIRY FORM (Dropdown Population, Validation & Fetch Submit)
     ------------------------------------------------------------------------ */
  function populatePropertySelect() {
    const select = document.getElementById("inquiry-property");
    if (!select || !Array.isArray(config.listings)) return;

    config.listings.forEach((property) => {
      const option = document.createElement("option");
      const label = `${property.title} — ${property.location} (${property.price})`;
      option.value = label;
      option.textContent = label;
      select.appendChild(option);
    });
  }

  function initInquiryForm() {
    const form = document.getElementById("inquiry-form");
    if (!form) return;

    const nameInput = document.getElementById("inquiry-name");
    const phoneInput = document.getElementById("inquiry-phone");
    const emailInput = document.getElementById("inquiry-email");
    const propertySelect = document.getElementById("inquiry-property");
    const messageInput = document.getElementById("inquiry-message");
    const submitBtn = document.getElementById("inquiry-submit-btn");
    const statusBox = document.getElementById("form-status");

    function setFieldError(input, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (input) input.classList.toggle("is-invalid", Boolean(message));
      if (errorEl) errorEl.textContent = message || "";
    }

    function showStatus(type, message) {
      if (!statusBox) return;
      statusBox.hidden = false;
      statusBox.className = `form-status ${type === "success" ? "is-success" : "is-error"}`;
      statusBox.textContent = message;
    }

    function validateForm() {
      let valid = true;
      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      if (name.length < 2) {
        setFieldError(nameInput, "error-name", "Please enter your full name.");
        valid = false;
      } else {
        setFieldError(nameInput, "error-name", "");
      }

      if (phone.replace(/\D/g, "").length < 7) {
        setFieldError(phoneInput, "error-phone", "Please enter a valid phone or WhatsApp number.");
        valid = false;
      } else {
        setFieldError(phoneInput, "error-phone", "");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setFieldError(emailInput, "error-email", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError(emailInput, "error-email", "");
      }

      if (message.length < 10) {
        setFieldError(messageInput, "error-message", "Please write a brief message (at least 10 characters).");
        valid = false;
      } else {
        setFieldError(messageInput, "error-message", "");
      }

      return valid;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (statusBox) statusBox.hidden = true;

      if (!validateForm()) return;

      const endpoint = config.formEndpoint;
      if (!endpoint) {
        showStatus("error", "Form endpoint is not configured yet. Please chat with us on WhatsApp.");
        return;
      }

      const originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      try {
        const payload = {
          access_key: config.web3formsAccessKey || "",
          subject: `New Property Inquiry — ${config.businessName}`,
          from_name: config.businessName,
          name: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          email: emailInput.value.trim(),
          property: propertySelect.value,
          message: messageInput.value.trim(),
        };

        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        const result = await response.json().catch(() => ({}));

        if (response.ok && result.success !== false) {
          showStatus(
            "success",
            "Thank you! Your inquiry has been received. Our advisor will reach out shortly."
          );
          form.reset();
        } else {
          const detail = result.message || "Unable to send your inquiry right now.";
          showStatus(
            "error",
            `${detail} You can also reach us immediately via the WhatsApp button.`
          );
        }
      } catch (error) {
        showStatus(
          "error",
          "Network error while sending your message. Please try again or chat with us on WhatsApp."
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. SCROLL REVEAL (IntersectionObserver + prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    applyBrandConfig();
    renderHeroAndStats();
    renderListings("All");
    initListingFilters();
    renderBenefits();
    renderProcess();
    renderTestimonials();
    populatePropertySelect();
    initMobileMenu();
    initInquiryForm();
    initScrollReveal();
  });
})();

