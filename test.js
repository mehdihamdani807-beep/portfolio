// 1. Lien actif f menu
const links = document.querySelectorAll("nav a");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.hash === "#" + entry.target.id);
      });
    });
  },
  { rootMargin: "-40% 0px -55% 0px" },
);
document.querySelectorAll("main section").forEach((s) => observer.observe(s));

// 2. Formulaire
const form = document.querySelector("form");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.elements.full_name.value.trim();
  status.textContent = `Merci ${name} ! Le formulaire n’est pas encore relié, votre message n’a pas été envoyé.`;
});
