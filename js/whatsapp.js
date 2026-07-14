/**
 * whatsapp.js — WhatsApp message generation and opening
 * All WhatsApp-related logic lives here.
 */

const NexiaWhatsApp = {
  /**
   * Get human-readable category label
   * @param {string} category - "profile" or "application"
   * @returns {string}
   */
  getCategoryLabel(category) {
    return category === "profile"
      ? "CREATE PROFILE SEGMENT"
      : "ONLINE APPLICATION SUPPORT";
  },

  /**
   * Build formatted WhatsApp message from customer data
   * @param {Object} data - Customer form data
   * @returns {string}
   */
  buildMessage(data) {
    const submissionTime = data.submittedAt
      ? new Date(data.submittedAt).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short"
        })
      : new Date().toLocaleString("en-IN");

    const lines = [
      "--------------------------------",
      NEXIA_CONFIG.companyName.toUpperCase(),
      "",
      "New Service Request",
      "",
      `Category: ${this.getCategoryLabel(data.category)}`,
      `Selected Service: ${data.preferredService}`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Gender: ${data.gender}`,
      `DOB: ${data.dob}`,
      `Location: ${data.location}`,
      `Submission Time: ${submissionTime}`,
      "--------------------------------"
    ];

    return lines.join("\n");
  },

  /**
   * Open WhatsApp with pre-filled message
   * @param {Object} data - Customer form data
   */
  open(data) {
    const message = this.buildMessage(data);
    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${NEXIA_CONFIG.whatsappNumber}?text=${encoded}`;
    window.open(url, "_blank");
  }
};
