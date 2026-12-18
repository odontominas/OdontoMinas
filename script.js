// Telefone informado pela clínica: 38 99916-1678.
const WHATSAPP_NUMBER = "5538999161678";
// Informe o endereço completo do perfil, por exemplo: "https://www.instagram.com/seuperfil/".
const INSTAGRAM_URL = "https://www.instagram.com/clinicas.odontominas/";

const appointmentMessage = "Olá! Gostaria de agendar uma avaliação na Odonto Minas.";
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(appointmentMessage)}`;

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.href = whatsappUrl;
});

document.querySelectorAll(".instagram-link").forEach((link) => {
  if (INSTAGRAM_URL) {
    link.href = INSTAGRAM_URL;
  } else {
    link.href = "https://instagram.com/";
  }
});

document.querySelectorAll("[data-image-slot] img").forEach((image) => {
  const slot = image.closest("[data-image-slot]");
  const showImage = () => slot.classList.add("has-image");
  const showPlaceholder = () => slot.classList.remove("has-image");

  image.addEventListener("load", showImage);
  image.addEventListener("error", showPlaceholder);
  if (image.complete && image.naturalWidth > 0) showImage();
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  navLinks.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
  navLinks.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

// Menu de procedimentos: abrir/fechar no toque (celular)
document.querySelectorAll('.nav-dropdown-toggle').forEach(function (toggle) {
  toggle.addEventListener('click', function () {
    var dropdown = toggle.closest('.nav-dropdown');
    var isOpen = dropdown.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
});
document.querySelectorAll('.nav-dropdown-menu a').forEach(function (link) {
  link.addEventListener('click', function () {
    var dropdown = link.closest('.nav-dropdown');
    if (dropdown) {
      dropdown.classList.remove('open');
      var toggle = dropdown.querySelector('.nav-dropdown-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
  });
});
