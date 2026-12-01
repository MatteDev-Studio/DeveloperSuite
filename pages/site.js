document.documentElement.classList.add("js");

const menuButton = document.querySelector("[data-menu-button]");
const navigation = document.querySelector("[data-navigation]");
const languageButton = document.querySelector("[data-language-toggle]");
const languageParam = new URLSearchParams(window.location.search).get("lang");
let language = languageParam === "en" ? "en" : "it";

const updateInternalLinks = () => {
  document.querySelectorAll("a[href]").forEach((link) => {
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || !url.pathname.endsWith(".html")) return;
    url.searchParams.set("lang", language);
    link.href = `${url.pathname}${url.search}${url.hash}`;
  });
};

const setLanguage = (nextLanguage) => {
  language = nextLanguage;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-it]").forEach((element) => {
    element.textContent = element.dataset[language];
  });

  document.querySelectorAll("[data-en-label][data-it-label]").forEach((element) => {
    element.setAttribute("aria-label", element.dataset[`${language}Label`]);
  });

  const description = document.querySelector("meta[name='description']");
  if (description) {
    const content = description.dataset[`${language}Content`];
    if (content) description.setAttribute("content", content);
  }

  if (menuButton) {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute(
      "aria-label",
      language === "it"
        ? isOpen ? "Chiudi il menu" : "Apri il menu"
        : isOpen ? "Close menu" : "Open menu"
    );
  }

  if (languageButton) {
    languageButton.textContent = language === "it" ? "EN" : "IT";
    languageButton.setAttribute(
      "aria-label",
      language === "it" ? "Switch to English" : "Passa all’italiano"
    );
  }

  const url = new URL(window.location.href);
  url.searchParams.set("lang", language);
  window.history.replaceState(null, "", url);
  updateInternalLinks();
};

if (menuButton && navigation) {
  const setNavigationOpen = (isOpen) => {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      language === "it"
        ? isOpen ? "Chiudi il menu" : "Apri il menu"
        : isOpen ? "Close menu" : "Open menu"
    );
    navigation.classList.toggle("is-open", isOpen);
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setNavigationOpen(!isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setNavigationOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      setNavigationOpen(false);
      menuButton.focus();
    }
  });
}

if (languageButton) {
  languageButton.addEventListener("click", () => {
    setLanguage(language === "it" ? "en" : "it");
  });
}

setLanguage(language);
