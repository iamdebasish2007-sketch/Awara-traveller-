
(() => {
  const KEY = "awara_language";

  function getLanguage() {
    try {
      return localStorage.getItem(KEY) || "bn";
    } catch {
      return "bn";
    }
  }

  function applyLanguage(lang) {
    lang = lang === "en" ? "en" : "bn";

    document.documentElement.lang = lang;

    // Translate all marked text elements
    document.querySelectorAll("[data-bn][data-en]").forEach((el) => {
      const value = el.dataset[lang];
      if (value !== undefined) {
        el.textContent = value;
      }
    });

    // Translate placeholders, alt text and titles
    document.querySelectorAll("[data-bn-placeholder][data-en-placeholder]")
      .forEach((el) => {
        el.placeholder = el.dataset[lang + "Placeholder"];
      });

    document.querySelectorAll("[data-bn-alt][data-en-alt]")
      .forEach((el) => {
        el.alt = el.dataset[lang + "Alt"];
      });

    document.querySelectorAll("[data-bn-title][data-en-title]")
      .forEach((el) => {
        el.title = el.dataset[lang + "Title"];
      });

    const button = document.getElementById("awara-language-toggle");

    if (button) {
      button.textContent = lang === "bn" ? "EN" : "বাংলা";
      button.setAttribute("aria-label",
        lang === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"
      );
    }

    try {
      localStorage.setItem(KEY, lang);
    } catch (error) {
      console.warn("Language preference could not be saved.");
    }
  }

  function createLanguageButton() {
    if (document.getElementById("awara-language-toggle")) return;

    const button = document.createElement("button");
    button.id = "awara-language-toggle";
    button.type = "button";

    Object.assign(button.style, {
      position: "fixed",
      top: "16px",
      right: "16px",
      zIndex: "99999",
      padding: "10px 18px",
      borderRadius: "30px",
      border: "1px solid #38bdf8",
      background: "#0f172a",
      color: "#ffffff",
      fontWeight: "700",
      cursor: "pointer",
      boxShadow: "0 4px 15px rgba(0,0,0,.25)"
    });

    button.addEventListener("click", () => {
      const next = getLanguage() === "bn" ? "en" : "bn";
      applyLanguage(next);
    });

    document.body.appendChild(button);
  }

  document.addEventListener("DOMContentLoaded", () => {
    createLanguageButton();
    applyLanguage(getLanguage());

    // Also translate dynamically added elements
    const observer = new MutationObserver(() => {
      applyLanguage(getLanguage());
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  });
})();
