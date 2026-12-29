const languageButtons = document.querySelectorAll("[data-language]");
const description = document.querySelector('meta[name="description"]');
const pdfDownload = document.querySelector("[data-pdf-download]");

function setLanguage(language, updateUrl = true) {
  const selectedLanguage = language === "uk" ? "uk" : "en";
  const copy = translations[selectedLanguage];

  document.documentElement.lang = selectedLanguage;
  document.title = copy.title;
  description.content = copy.description;
  pdfDownload.href = copy.pdfFilename;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[element.dataset.i18n];
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", copy[element.dataset.i18nAriaLabel]);
  });

  document.querySelectorAll("[data-portfolio-link]").forEach((link) => {
    link.search = selectedLanguage === "uk" ? "?lang=uk" : "";
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === selectedLanguage));
  });

  if (updateUrl) {
    const url = new URL(window.location.href);
    if (selectedLanguage === "uk") {
      url.searchParams.set("lang", "uk");
    } else {
      url.searchParams.delete("lang");
    }
    try {
      window.history.replaceState({}, "", url);
    } catch {
      // The selected language still works when a local file cannot update its URL.
    }
  }
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
try {
  setLanguage(requestedLanguage, false);
} finally {
  document.documentElement.classList.remove("pending-translation");
}
