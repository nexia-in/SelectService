/**

 * verification.js — Verification code calculation and countdown

 *

 * Code formula:

 *   DOB day+month (DDMM) + today's day+month (DDMM)

 *

 * Example:

 *   DOB  = 10/10/1974  →  1010

 *   Date = 12/07/2026  →  1207

 *   Code = 1010 + 1207 = 2217

 */



const NexiaVerification = {

  timerId: null,



  /**

   * Extract DDMM as a number from a DD/MM/YYYY date string

   * @param {string} dateStr - Date in DD/MM/YYYY format

   * @returns {number}

   */

  extractDayMonth(dateStr) {

    const parts = (dateStr || "").trim().split("/");

    if (parts.length < 2) return 0;



    const day = parts[0].padStart(2, "0");

    const month = parts[1].padStart(2, "0");

    return parseInt(day + month, 10);

  },



  /**

   * Get today's day+month as DDMM number

   * @returns {number}

   */

  getPresentDayMonth() {

    const now = new Date();

    const day = String(now.getDate()).padStart(2, "0");

    const month = String(now.getMonth() + 1).padStart(2, "0");

    return parseInt(day + month, 10);

  },



  /**

   * Calculate verification code from customer DOB and today's date

   * @param {string} dob - Date of birth in DD/MM/YYYY format

   * @returns {string}

   */

  calculateCode(dob) {

    const dobPart = this.extractDayMonth(dob);

    const datePart = this.getPresentDayMonth();

    return String(dobPart + datePart);

  },



  /**

   * Check if entered code matches calculated code

   * @param {string} input - User-entered code

   * @param {string} dob - Customer date of birth (DD/MM/YYYY)

   * @returns {boolean}

   */

  verify(input, dob) {

    const expected = this.calculateCode(dob);

    return (input || "").trim() === expected;

  },



  /**

   * Start countdown timer

   * @param {Function} onTick - Called each second with remaining seconds

   * @param {Function} onComplete - Called when timer reaches zero

   */

  startCountdown(onTick, onComplete) {

    this.stopCountdown();



    const totalSeconds = NEXIA_CONFIG.verification.countdownMinutes * 60;

    let remaining = totalSeconds;



    onTick(remaining);



    this.timerId = setInterval(() => {

      remaining--;

      onTick(remaining);



      if (remaining <= 0) {

        this.stopCountdown();

        onComplete();

      }

    }, 1000);

  },



  /**

   * Stop the countdown timer

   */

  stopCountdown() {

    if (this.timerId) {

      clearInterval(this.timerId);

      this.timerId = null;

    }

  },



  /**

   * Format seconds as MM:SS

   * @param {number} seconds

   * @returns {string}

   */

  formatTime(seconds) {

    const m = String(Math.floor(seconds / 60)).padStart(2, "0");

    const s = String(seconds % 60).padStart(2, "0");

    return `${m}:${s}`;

  },



  /**

   * Get timeout message from config

   * @returns {string}

   */

  getTimeoutMessage() {

    return NEXIA_CONFIG.verification.timeoutMessage;

  }

};


