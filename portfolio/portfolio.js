const copy = {
  en: {
    title: "Portfolio — Kostiantyn Tytarenko",
    description: "Websites, shops, apps, and services by Kostiantyn Tytarenko, Senior Full-Stack Engineer.",
    name: "Kostiantyn Tytarenko",
    controls: "Page controls",
    resume: "Resume",
    heroLine1: "Websites, shops, apps,",
    heroLine2: "and services I’ve",
    heroLine3: "worked on since 2017",
    intro: "I’m a full-stack engineer. Some of these projects I helped build from the database up, others are mostly interface work. The four below show the range.",
    selected: "Selected projects",
    paymentsTitle: "Donation checkouts",
    paymentsText: "Nuxt checkouts with the payment logic in Nitro/Node.js endpoints. Repeated webhooks are processed once, and statuses from different providers map to one set of states in PostgreSQL.",
    freiiText: "A media literacy program used in German schools. Web, iOS, and Android share Vue/Nuxt code for business logic, API access, state, and UI. Native plugins sit behind Capacitor adapters.",
    zaepfleText: "An interactive brewery tour for Rothaus. Visitors play it on their phones, so open it on yours.",
    upstaffText: "I started on the Vue frontend of the internal operations platform, then moved to the public product. I also built backend features in Python and PostgreSQL, Chrome extensions, and browser automation tools.",
    allProjects: "All projects",
    filter: "Filter projects",
    all: "All",
    present: "present",
    note: "Screenshots are from December 2026 and January 2027. Some sites have changed since I worked on them.",
    contactTitle: "Write to me",
  },
  uk: {
    title: "Портфоліо — Костянтин Титаренко",
    description: "Сайти, магазини, застосунки й сервіси. Костянтин Титаренко, Senior Full-Stack Engineer.",
    name: "Костянтин Титаренко",
    controls: "Керування сторінкою",
    resume: "Резюме",
    heroLine1: "Сайти, магазини,",
    heroLine2: "застосунки й сервіси",
    heroLine3: "з 2017 року",
    intro: "Я full-stack інженер. Одні проєкти допомагав будувати від бази даних, в інших робив переважно інтерфейс. Чотири нижче показують цей діапазон.",
    selected: "Вибрані проєкти",
    paymentsTitle: "Форми для пожертв",
    paymentsText: "Форми оплати на Nuxt із платіжною логікою в ендпоінтах Nitro/Node.js. Повторні вебхуки обробляються один раз, а статуси різних провайдерів зведені до єдиного набору станів у PostgreSQL.",
    freiiText: "Програма з медіаграмотності для шкіл Німеччини. Веб, iOS та Android мають спільний код на Vue/Nuxt: бізнес-логіку, роботу з API, стан та UI. Нативні плагіни винесені за адаптери Capacitor.",
    zaepfleText: "Інтерактивний тур броварнею Rothaus. Відвідувачі грають на телефонах, тож відкрийте його на своєму.",
    upstaffText: "Почав із фронтенду на Vue для внутрішньої операційної платформи, потім перейшов до публічного продукту. Також розробляв серверні функції на Python і PostgreSQL, розширення Chrome та інструменти браузерної автоматизації.",
    allProjects: "Усі проєкти",
    filter: "Фільтр проєктів",
    all: "Усі",
    present: "дотепер",
    note: "Скриншоти зроблено в грудні 2026 та січні 2027 року. Деякі сайти змінилися відтоді, як я над ними працював.",
    contactTitle: "Напишіть мені",
  },
};

const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
const grid = document.querySelector(".grid");
const filters = document.querySelector(".filters");
let language = new URLSearchParams(window.location.search).get("lang") === "uk" ? "uk" : "en";
let activeCategory = "all";

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function screenshot(id, sizes) {
  const image = element("img");
  image.loading = "lazy";
  image.sizes = sizes;
  image.srcset = `images/${id}-960.webp 960w, images/${id}.webp 1920w`;
  image.width = 1920;
  image.height = 1200;
  image.alt = "";
  image.decoding = "async";
  image.src = `images/${id}.webp`;
  return image;
}

const revealed = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("is-visible");
    revealed.unobserve(entry.target);
  }
}, { rootMargin: "0px 0px -8% 0px" });

const cards = projects.map((project) => {
  const item = element("li", "card");
  const link = element("a", "card__link");
  link.href = project.url;
  link.target = "_blank";
  link.rel = "noreferrer";
  const frame = element("div", "card__frame");
  frame.append(screenshot(project.id, "(max-width: 760px) 92vw, (max-width: 1150px) 46vw, 31vw"));
  const description = element("p", "card__description");
  const meta = element("p", "card__meta");
  link.append(
    frame,
    element("h3", "card__name", project.name),
    description,
    meta,
  );
  item.append(link);
  grid.append(item);
  revealed.observe(item);
  return { project, item, description, meta };
});

const filterButtons = [{ id: "all" }, ...categories].map((category) => {
  const button = element("button", "filters__button");
  const label = element("span");
  const total = category.id === "all"
    ? projects.length
    : projects.filter((project) => project.category === category.id).length;
  button.type = "button";
  button.append(label, element("span", "filters__count", String(total)));
  button.addEventListener("click", () => selectCategory(category.id));
  filters.append(button);
  return { category, button, label };
});

function renderFilter() {
  for (const { project, item } of cards) {
    item.hidden = activeCategory !== "all" && project.category !== activeCategory;
  }
  for (const { category, button } of filterButtons) {
    button.setAttribute("aria-pressed", String(category.id === activeCategory));
  }
}

function selectCategory(id) {
  if (id === activeCategory) return;
  activeCategory = id;
  if (!document.startViewTransition || !motion.matches) {
    renderFilter();
    return;
  }
  // Names are only needed while cards move to their new places.
  for (const { project, item } of cards) item.style.viewTransitionName = `card-${project.id}`;
  const transition = document.startViewTransition(() => {
    renderFilter();
    for (const { item } of cards) if (!item.hidden) item.classList.add("is-visible");
  });
  transition.finished.finally(() => {
    for (const { item } of cards) item.style.viewTransitionName = "";
  });
}

function setLanguage(next, updateUrl = true) {
  language = next;
  const text = copy[language];
  document.documentElement.lang = language;
  document.title = text.title;
  document.querySelector('meta[name="description"]').content = text.description;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = text[node.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
    node.setAttribute("aria-label", text[node.dataset.i18nAriaLabel]);
  });
  document.querySelectorAll("[data-cv-link]").forEach((node) => {
    node.href = language === "uk" ? "../?lang=uk" : "../";
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  for (const { project, description, meta } of cards) {
    const employer = employers[project.employer];
    meta.textContent = employer.years
      ? `${employer.name}, ${employer.years}${employer.current ? text.present : ""}`
      : employer[language];
    description.textContent = project[language];
  }
  for (const { category, label } of filterButtons) label.textContent = category[language] ?? text.all;
  if (!updateUrl) return;
  const url = new URL(window.location.href);
  if (language === "uk") url.searchParams.set("lang", "uk");
  else url.searchParams.delete("lang");
  try {
    window.history.replaceState({}, "", url);
  } catch {
    // Local files cannot update their URL; the language still changes.
  }
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

const driftRows = [...document.querySelectorAll("[data-drift]")];
[
  ["nxta", "cbm", "vivascope", "nowhere", "freii", "fcbb", "sebago"],
  ["avantgarde", "unwomen", "strabag", "fundraisingbox", "progenium", "msf", "lago"],
].forEach((ids, index) => {
  driftRows[index].append(...ids.map((id) => {
    const image = screenshot(id, "(max-width: 860px) 230px, 27vw");
    image.loading = "eager";
    return image;
  }));
});

const features = [...document.querySelectorAll(".feature")];
let frameRequested = false;

function updateScroll() {
  frameRequested = false;
  const offset = Math.min(window.scrollY, window.innerHeight * 1.5) * 0.28;
  for (const row of driftRows) {
    row.style.setProperty("--drift", `${Math.round(offset) * Number(row.dataset.drift)}px`);
  }
  const tops = features.map((feature) => feature.getBoundingClientRect().top);
  features.forEach((feature, index) => {
    const next = tops[index + 1];
    const height = feature.offsetHeight;
    const covered = next === undefined ? 0 : Math.min(Math.max(1 - (next - tops[index]) / height, 0), 1);
    feature.style.setProperty("--covered", covered.toFixed(3));
  });
}

function requestScrollUpdate() {
  if (frameRequested || !motion.matches) return;
  frameRequested = true;
  requestAnimationFrame(updateScroll);
}

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", requestScrollUpdate);

setLanguage(language, false);
renderFilter();
requestScrollUpdate();
