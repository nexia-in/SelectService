/**
 * validation.js — Form field validation
 * Returns validation results with error messages.
 */

const NexiaValidation = {
  phoneRegex: /^\d{10}$/,
  dobRegex: /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/,

  /**
   * Validate a single phone number (numbers only, 10 digits)
   * @param {string} phone
   * @returns {boolean}
   */
  isValidPhone(phone) {
    return this.phoneRegex.test((phone || "").trim());
  },

  /**
   * Validate date of birth in DD/MM/YYYY format
   * @param {string} dob
   * @returns {boolean}
   */
  isValidDob(dob) {
    if (!this.dobRegex.test((dob || "").trim())) return false;

    const parts = dob.split("/");
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);

    const date = new Date(year, month - 1, day);
    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day &&
      year >= 1900 &&
      year <= new Date().getFullYear()
    );
  },

  /**
   * Validate all form fields
   * @param {Object} data - Form data object
   * @returns {{ valid: boolean, errors: Object }}
   */
  validate(data) {
    const errors = {};

    if (!data.name || !data.name.trim()) {
      errors.name = "Please enter your name";
    }

    if (!this.isValidPhone(data.phone)) {
      errors.phone = "Enter a valid 10-digit mobile number (numbers only)";
    }

    if (!data.gender) {
      errors.gender = "Please select your gender";
    }

    if (!this.isValidDob(data.dob)) {
      errors.dob = "Enter date of birth as DD/MM/YYYY";
    }

    if (!data.location || !data.location.trim()) {
      errors.location = "Please enter your location";
    }

    if (!data.preferredService) {
      errors.preferredService = "Please select a preferred service";
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  },

  /**
   * Auto-format DOB input as user types (DD/MM/YYYY)
   * @param {string} value - Raw input value
   * @returns {string} Formatted value
   */
  formatDobInput(value) {
    const digits = value.replace(/\D/g, "").slice(0, 8);
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits.slice(0, 2) + "/" + digits.slice(2, 4) + "/" + digits.slice(4);
  },

  /**
   * Restrict phone input to numbers only
   * @param {string} value
   * @returns {string}
   */
  sanitizePhone(value) {
    return value.replace(/\D/g, "").slice(0, 10);
  }
};
