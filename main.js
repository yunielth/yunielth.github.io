// Language: ?lang=en in the URL, then saved choice, then browser language.
const root = document.documentElement;

function setLang(lang) {
  root.dataset.lang = lang;
  root.lang = lang;
  localStorage.setItem("lang", lang);
  document.querySelectorAll("[data-set-lang]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.setLang === lang);
  });
  document.title = lang === "en"
    ? "Moisés Yunier Tirado Hernández · Senior .NET Developer / Full Stack · Barcelona"
    : "Moisés Yunier Tirado Hernández · Senior .NET Developer / Full Stack · Barcelona";
}

const urlLang = new URLSearchParams(location.search).get("lang");
const savedLang = localStorage.getItem("lang");
const browserLang = navigator.language.startsWith("es") ? "es" : "en";
setLang(urlLang || savedLang || browserLang);

document.querySelectorAll("[data-set-lang]").forEach(btn => {
  btn.addEventListener("click", () => setLang(btn.dataset.setLang));
});

// Marquee: a second copy of the list makes the scroll loop seamless.
const group = document.querySelector(".mq-group");
const copy = group.cloneNode(true);
copy.setAttribute("aria-hidden", "true");
group.parentElement.appendChild(copy);
