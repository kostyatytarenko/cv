const languageButtons = document.querySelectorAll("[data-language]");
const description = document.querySelector('meta[name="description"]');
const pdfDownload = document.querySelector("[data-pdf-download]");

// Project names in the resume text that link to a public website.
const projectLinks = {
  "Doctors Without Borders": "https://hilfsgut.aerzte-ohne-grenzen.at/",
  "UN Women": "https://unwomen.de/",
  "CBM": "https://www.cbm.de/geschenkspende/",
  "Superga": "https://www.superga.com/",
  "Magirus": "https://www.magirus.com/",
  "Licht für die Welt": "https://spenden.licht-fuer-die-welt.at/",
  "foodwatch": "https://www.foodwatch.org/de/unterstuetzen/spenden",
  "FundraisingBox": "https://fundraisingbox.com/adventskalender/",
  "Diakonie": "https://spenden.diakonie.at/",
  "freii": "https://freii.de/",
  "ZÄPFLE Weg": "https://zaepfleweg.rothaus.de/",
  "Avantgarde Acoustic": "https://avantgarde-acoustic.de/",
  "IAA Mobility": "https://thecookielabs.com/cases/from-foot-traffic-to-story-flow",
  "Raffall": "https://raffall.com/",
  "SHS100": "https://shs100.com/",
  "Pension Fund of Ukraine": "https://portal.pfu.gov.ua/",
  "Пенсійного фонду України": "https://portal.pfu.gov.ua/",
};
const projectNames = new RegExp(`(${Object.keys(projectLinks).join("|")})`);

function setText(element, text) {
  if (element.matches("a")) {
    element.textContent = text;
    return;
  }
  // Splitting on a captured group keeps the matched names in the result.
  element.replaceChildren(...text.split(projectNames).map((part) => {
    if (!Object.hasOwn(projectLinks, part)) return part;
    const link = document.createElement("a");
    link.className = "project-link";
    link.href = projectLinks[part];
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = part;
    return link;
  }));
}

function setLanguage(language, updateUrl = true) {
  const selectedLanguage = language === "uk" ? "uk" : "en";
  const copy = translations[selectedLanguage];

  document.documentElement.lang = selectedLanguage;
  document.title = copy.title;
  description.content = copy.description;
  pdfDownload.href = copy.pdfFilename;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    setText(element, copy[element.dataset.i18n]);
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
