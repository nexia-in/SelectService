/**
 * app.js — Application orchestration
 * Coordinates UI, validation, storage, WhatsApp, and verification.
 */

const NexiaApp = {
  selectedCategory: null,

  /**
   * Initialize the application
   */
  init() {
    NexiaUI.init();
    this.bindEvents();
    NexiaUI.restoreFormData();
  },
  

  /**
   * Bind all event listeners
   */
  bindEvents() {
    document.querySelectorAll(".glass-card").forEach((card) => {
      card.addEventListener("click", () => this.onCardSelect(card));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.onCardSelect(card);
        }
      });
    });

    document.getElementById("btn-back").addEventListener("click", () => {
      NexiaUI.showScreen("welcome");
    });

    document.getElementById("service-form").addEventListener("submit", (e) => {
      e.preventDefault();
      this.onFormSubmit();
    });

    document.getElementById("btn-verify").addEventListener("click", () => {
      this.onVerify();
    });

    document.getElementById("field-phone").addEventListener("input", (e) => {
      e.target.value = NexiaValidation.sanitizePhone(e.target.value);
    });

    document.getElementById("field-dob").addEventListener("input", (e) => {
      e.target.value = NexiaValidation.formatDobInput(e.target.value);
    });

    document.querySelectorAll("#service-form input, #service-form select").forEach((el) => {
      el.addEventListener("input", () => NexiaUI.clearErrors());
      el.addEventListener("change", () => NexiaUI.clearErrors());
    });
  },

  /**
   * Handle service card selection
   * @param {HTMLElement} card
   */
  onCardSelect(card) {
    this.selectedCategory = card.dataset.category;
    NexiaUI.populateServices(this.selectedCategory);
    NexiaUI.clearErrors();
    NexiaUI.showScreen("form");
  },

  /**
   * Handle form submission
   */
  onFormSubmit() {
    const data = NexiaUI.getFormData(this.selectedCategory);
    const { valid, errors } = NexiaValidation.validate(data);

    if (!valid) {
      NexiaUI.showErrors(errors);
      return;
    }

    NexiaUI.setSubmitLoading(true);

    data.submittedAt = new Date().toISOString();
    NexiaStorage.save(data);

    setTimeout(() => {
      NexiaWhatsApp.open(data);
      NexiaUI.setSubmitLoading(false);
      NexiaUI.resetVerificationScreen();
      NexiaUI.showScreen("verify");
      this.startVerificationCountdown();
    }, 600);
  },

  /**
   * Start verification countdown timer
   */
  startVerificationCountdown() {
    NexiaVerification.startCountdown(
      (remaining) => NexiaUI.updateCountdown(NexiaVerification.formatTime(remaining)),
      () => NexiaUI.showTimeoutMessage()
    );
  },

  /**
   * Handle verification code submission
   */
  onVerify() {
    NexiaUI.clearVerifyError();

    const code = document.getElementById("verify-code").value;

    if (!code.trim()) {
      NexiaUI.showVerifyError("Please enter the verification code");
      return;
    }

    const customerData = NexiaStorage.get();

    if (!customerData.dob) {
      NexiaUI.showVerifyError("No date of birth found. Please submit the form again.");
      return;
    }

    if (NexiaVerification.verify(code, customerData.dob)) {
      NexiaVerification.stopCountdown();
      NexiaUI.unlockServiceLink(NEXIA_CONFIG.unlockUrl);
    } else {
      NexiaUI.showVerifyError("Invalid verification code. Please try again.");
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  NexiaApp.init();
});
document.getElementById("btn-reset").addEventListener("click", () => {
      if (confirm("Nexia Says: All data will be deleted. Are you sure?")) {
        // ഫോമിലെ വിവരങ്ങൾ മായ്ച്ചു കളയുക
        document.getElementById("service-form").reset();
        
        // ചുവന്ന നിറത്തിലുള്ള എററുകൾ മാറ്റുക
        NexiaUI.clearErrors();
        
        // സേവ് ചെയ്ത ഡാറ്റ ബ്രൗസറിൽ നിന്ന് ഒഴിവാക്കുക
        localStorage.removeItem(NexiaStorage.getKey());
      }
    });