/* Public site keys only. The secret belongs exclusively in Supabase Auth. */
window.CARD_CAPTCHA_CONFIG = Object.freeze({
  main: Object.freeze({ enabled: false, siteKey: "0x4AAAAAAHMyObMUF0XgJNVM" }),
  A: Object.freeze({ enabled: false, siteKey: "0x4AAAAAAHMyRTE0fUO3j0vM" }),
  // Opt-in smoke test only. Normal login stays unchanged until server activation.
  admin: Object.freeze({ enabled: new URLSearchParams(window.location?.search || "").get("captcha-preview") === "1", siteKey: "0x4AAAAAAHMyRnSVDCK_vlx7" }),
});
