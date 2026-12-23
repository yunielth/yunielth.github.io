// Language: ?lang=en in the URL, then saved choice, then browser language.
const root = document.documentElement;

function setLang(lang) {
  root.dataset.lang = lang;
  root.lang = lang;
  localStorage.setItem("lang", lang);
  document.querySelectorAll("[data-set-lang]").forEach(btn => {
    const on = btn.dataset.setLang === lang;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", on);
  });
}

const urlLang = new URLSearchParams(location.search).get("lang");
const browserLang = navigator.language.startsWith("es") ? "es" : "en";
setLang(urlLang || localStorage.getItem("lang") || browserLang);

document.querySelectorAll("[data-set-lang]").forEach(btn => {
  btn.addEventListener("click", () => setLang(btn.dataset.setLang));
});

// Theme toggle (initial theme is set in <head> to avoid a flash).
document.getElementById("themeBtn").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});

// Highlight the section currently on screen in the sidebar menu.
const navLinks = document.querySelectorAll(".side-nav a");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-30% 0px -60% 0px" });
navLinks.forEach(a => observer.observe(document.querySelector(a.getAttribute("href"))));
