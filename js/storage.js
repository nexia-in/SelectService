/**
 * storage.js — Local Storage operations
 * All customer data persistence lives here.
 */

const NexiaStorage = {
  /**
   * Get the storage key from config
   * @returns {string}
   */
  getKey() {
    return NEXIA_CONFIG.storageKey;
  },

  /**
   * Retrieve all stored customer data
   * @returns {Object}
   */
  get() {
    try {
      const raw = localStorage.getItem(this.getKey());
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      console.warn("NexiaStorage.get failed:", err);
      return {};
    }
  },

  /**
   * Save customer data (merges with existing)
   * @param {Object} payload - Data to store
   * @returns {Object} Merged data
   */
  save(payload) {
    const existing = this.get();
    const merged = { ...existing, ...payload };
    localStorage.setItem(this.getKey(), JSON.stringify(merged));
    return merged;
  },

  /**
   * Check if customer data exists
   * @returns {boolean}
   */
  hasData() {
    const data = this.get();
    return Object.keys(data).length > 0;
  }
};
