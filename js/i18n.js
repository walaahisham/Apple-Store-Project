
// ================= STORE STATE =================

window.StoreState = {
  // Get the saved language
  getLang() {
    const lang = localStorage.getItem("appleStoreLang");
    return lang === "en" ? "en" : "ar";
  },

  // Save the selected language and refresh the page
  setLang(lang) {
    localStorage.setItem(
      "appleStoreLang",
      lang === "en" ? "en" : "ar"
    );

    this.applyAll();
  },

  // Get the saved currency
  getCurrency() {
    const curr = localStorage.getItem("appleStoreCurrency");
    return curr === "USD" ? "USD" : "EGP";
  },

  // Save the selected currency and refresh the page
  setCurrency(curr) {
    localStorage.setItem(
      "appleStoreCurrency",
      curr === "USD" ? "USD" : "EGP"
    );

    this.applyAll();
  },

  // Get the saved theme
  getTheme() {
    const theme = localStorage.getItem("appleStoreTheme");
    return theme === "light" ? "light" : "dark";
  },

  // Save the selected theme
  setTheme(theme) {
    localStorage.setItem(
      "appleStoreTheme",
      theme === "light" ? "light" : "dark"
    );

    this.applyTheme();
  },

  // Get translated text
  t(key) {
    const lang = this.getLang();
    const dict = lang === "ar" ? window.LANG_AR : window.LANG_EN;

    return dict?.[key] || key;
  },

  // Format product prices based on selected currency
  formatPrice(product) {
    if (!product) return "";

    const curr = this.getCurrency();
    const lang = this.getLang();

    if (curr === "USD") {
      return "$" + Number(product.priceUSD || 0).toLocaleString("en-US");
    }

    const formatted = Number(product.priceEGP || 0).toLocaleString("en-US");

    return lang === "ar"
      ? `${formatted} ج.م`
      : `${formatted} EGP`;
  },

  // Format regular amounts based on selected currency
  formatRawAmount(egpAmount, usdAmount) {
    const curr = this.getCurrency();
    const lang = this.getLang();

    if (curr === "USD") {
      return "$" + Number(usdAmount || 0).toLocaleString("en-US");
    }

    const formatted = Number(egpAmount || 0).toLocaleString("en-US");

    return lang === "ar"
      ? `${formatted} ج.م`
      : `${formatted} EGP`;
  },

  // Apply the selected theme
  applyTheme() {
    const theme = this.getTheme();

    document.documentElement.setAttribute("data-theme", theme);

    document.querySelectorAll(".js-theme").forEach((button) => {
      button.textContent = theme === "light" ? "🌙" : "☀️";
    });
  },

  // Apply language, currency, theme, and page translations
  applyAll() {
    const lang = this.getLang();
    const curr = this.getCurrency();

    // Update document language and direction
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    // Apply theme
    this.applyTheme();

    // Update language buttons
    document.querySelectorAll(".js-lang").forEach((button) => {
      button.textContent = lang === "ar" ? "EN" : "عربي";
    });

    // Update currency buttons
    document.querySelectorAll(".js-currency").forEach((button) => {
      button.textContent = curr;
    });

    // Translate static HTML elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = this.t(el.dataset.i18n);
    });

    // Translate input placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = this.t(el.dataset.i18nPlaceholder);
    });

    // Refresh dynamically generated page content
    if (typeof window.refreshPageUI === "function") {
      window.refreshPageUI();
    }

    // Show the page after translations are applied
    document.documentElement.setAttribute("data-lang-ready", "true");
  }
};


// ================= TOAST NOTIFICATIONS =================

function showToast(message) {
  const container = document.getElementById("toastContainer");

  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.textContent = message;

  container.appendChild(toast);

  // Remove the toast after 2.6 seconds
  setTimeout(() => {
    toast.remove();
  }, 2600);
}


// ================= INITIALIZE STORE SETTINGS =================

document.addEventListener("DOMContentLoaded", () => {
  window.StoreState.applyAll();
});
