/**
 * ui.js — UI rendering, screen transitions, DOM updates
 * Separated from business logic in app.js
 */

const NexiaUI = {
  screens: {
    welcome: null,
    form: null,
    verify: null
  },

  categoryMeta: {
    profile: {
      title: "CREATE PROFILE SEGMENT",
      ml: "പ്രൊഫൈൽ തയ്യാറാക്കുക"
    },
    application: {
      title: "ONLINE APPLICATION SUPPORT",
      ml: "ഓൺലൈൻ അപേക്ഷാ സേവനങ്ങൾ"
    }
  },

  /**
   * Initialize UI — cache elements and populate static content
   */
  init() {
    this.screens.welcome = document.getElementById("screen-welcome");
    this.screens.form = document.getElementById("screen-form");
    this.screens.verify = document.getElementById("screen-verify");

    this.populateHeader();
    this.populateFooter();
    this.initParticles();
    this.initRipple();
  },

  /**
   * Populate header from config
   */
  populateHeader() {
    document.getElementById("company-name").textContent = NEXIA_CONFIG.companyName;
    document.getElementById("company-tagline").textContent = NEXIA_CONFIG.tagline;
    document.getElementById("trust-badge").textContent = NEXIA_CONFIG.badgeText;
  },

  /**
   * Populate footer from config
   */
  populateFooter() {
    document.getElementById("footer-created").textContent = NEXIA_CONFIG.footer.createdBy;
    document.getElementById("footer-location").textContent = NEXIA_CONFIG.footer.location;
    document.getElementById("footer-copyright").textContent = NEXIA_CONFIG.footer.copyright;
    document.getElementById("footer-brand").textContent = NEXIA_CONFIG.footer.brandLine;
  },

  /**
   * Switch visible screen with animation
   * @param {string} screenName - "welcome" | "form" | "verify"
   */
  showScreen(screenName) {
    Object.keys(this.screens).forEach((key) => {
      const screen = this.screens[key];
      if (!screen) return;

      if (key === screenName) {
        screen.hidden = false;
        screen.classList.add("active", "screen-enter");
        screen.classList.remove("screen-exit");
      } else {
        screen.classList.remove("active", "screen-enter");
        screen.hidden = true;
      }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  /**
   * Populate service dropdown based on selected category
   * @param {string} category - "profile" or "application"
   */
  populateServices(category) {
    const select = document.getElementById("field-service");
    const services = NEXIA_CONFIG.services[category] || [];

    select.innerHTML = '<option value="">Select a service</option>';
    services.forEach((service) => {
      const option = document.createElement("option");
      option.value = service;
      option.textContent = service;
      select.appendChild(option);
    });

    const meta = this.categoryMeta[category];
    if (meta) {
      document.getElementById("form-category-title").textContent = meta.title;
      document.getElementById("form-category-ml").textContent = meta.ml;
    }
  },

  /**
   * Read form field values
   * @param {string} category
   * @returns {Object}
   */
  getFormData(category) {
    return {
      name: document.getElementById("field-name").value.trim(),
      phone: document.getElementById("field-phone").value.trim(),
      gender: document.getElementById("field-gender").value,
      dob: document.getElementById("field-dob").value.trim(),
      location: document.getElementById("field-location").value.trim(),
      preferredService: document.getElementById("field-service").value,
      category
    };
  },

  /**
   * Restore form from localStorage if data exists
   */
  restoreFormData() {
    const data = NexiaStorage.get();
    if (!data.name) return;

    const fields = ["name", "phone", "gender", "dob", "location"];
    fields.forEach((field) => {
      const el = document.getElementById(`field-${field}`);
      if (el && data[field]) el.value = data[field];
    });
  },

  /**
   * Display validation errors with animation
   * @param {Object} errors - Field name to error message map
   */
  showErrors(errors) {
    const fieldMap = {
      name: "field-name",
      phone: "field-phone",
      gender: "field-gender",
      dob: "field-dob",
      location: "field-location",
      preferredService: "field-service"
    };

    Object.keys(fieldMap).forEach((key) => {
      const input = document.getElementById(fieldMap[key]);
      const errorEl = document.getElementById(`error-${key}`);

      if (errors[key]) {
        input.classList.add("error");
        input.classList.remove("success");
        errorEl.textContent = errors[key];
        errorEl.classList.add("visible");
        input.classList.add("error-shake");
        setTimeout(() => input.classList.remove("error-shake"), 500);
      } else {
        input.classList.remove("error");
        errorEl.textContent = "";
        errorEl.classList.remove("visible");
      }
    });

    const firstError = document.querySelector(".form-group input.error, .form-group select.error");
    if (firstError) firstError.focus();
  },

  /**
   * Clear all form errors
   */
  clearErrors() {
    document.querySelectorAll(".error-msg").forEach((el) => {
      el.textContent = "";
      el.classList.remove("visible");
    });
    document.querySelectorAll(".form-group input, .form-group select").forEach((el) => {
      el.classList.remove("error", "error-shake");
    });
  },

  /**
   * Show loading state on submit button
   * @param {boolean} loading
   */
  setSubmitLoading(loading) {
    const btn = document.getElementById("btn-submit");
    btn.classList.toggle("loading", loading);
    btn.disabled = loading;
  },

  /**
   * Update countdown display
   * @param {string} timeStr - Formatted time "MM:SS"
   */
  updateCountdown(timeStr) {
    const el = document.getElementById("countdown");
    el.textContent = timeStr;
    el.classList.add("countdown-active");
  },

  /**
   * Show timeout message after countdown ends
   */
  showTimeoutMessage() {
    const el = document.getElementById("timeout-msg");
    el.textContent = NexiaVerification.getTimeoutMessage();
    el.classList.remove("hidden");
  },

  /**
   * Show verification error
   * @param {string} message
   */
  showVerifyError(message) {
    const errorEl = document.getElementById("error-verify");
    const input = document.getElementById("verify-code");
    errorEl.textContent = message;
    errorEl.classList.add("visible");
    input.classList.add("error", "error-shake");
    setTimeout(() => input.classList.remove("error-shake"), 500);
  },

  /**
   * Clear verification error
   */
  clearVerifyError() {
    document.getElementById("error-verify").textContent = "";
    document.getElementById("error-verify").classList.remove("visible");
    document.getElementById("verify-code").classList.remove("error");
  },

  /**
   * Reveal unlock link after successful verification
   * @param {string} url
   */
  unlockServiceLink(url) {
    const link = document.getElementById("unlock-link");
    link.href = url;
    link.classList.remove("hidden");
    link.classList.add("reveal");

    document.getElementById("btn-verify").classList.add("hidden");

    const success = document.getElementById("success-animation");
    success.classList.remove("hidden");
    success.classList.add("success-pop");
  },

  /**
   * Reset verification screen state
   */
  resetVerificationScreen() {
    document.getElementById("verify-code").value = "";
    document.getElementById("timeout-msg").classList.add("hidden");
    document.getElementById("unlock-link").classList.add("hidden");
    document.getElementById("btn-verify").classList.remove("hidden");
    document.getElementById("success-animation").classList.add("hidden");
    this.clearVerifyError();

    const countdown = document.getElementById("countdown");
    countdown.textContent = NexiaVerification.formatTime(
      NEXIA_CONFIG.verification.countdownMinutes * 60
    );
  },

  /**
   * Create floating particle background
   */
  initParticles() {
    const container = document.getElementById("particles");
    const count = 25;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement("div");
      particle.className = "particle particle-float";
      particle.style.left = Math.random() * 100 + "%";
      particle.style.top = Math.random() * 100 + "%";
      particle.style.animationDelay = Math.random() * 8 + "s";
      particle.style.animationDuration = 6 + Math.random() * 6 + "s";
      particle.style.opacity = 0.1 + Math.random() * 0.3;
      container.appendChild(particle);
    }
  },

  /**
   * Initialize ripple effect on buttons
   */
  initRipple() {
    document.querySelectorAll(".ripple").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        const circle = document.createElement("span");
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);

        circle.className = "ripple-circle";
        circle.style.width = circle.style.height = size + "px";
        circle.style.left = e.clientX - rect.left - size / 2 + "px";
        circle.style.top = e.clientY - rect.top - size / 2 + "px";

        this.appendChild(circle);
        setTimeout(() => circle.remove(), 600);
      });
    });
  }
};
