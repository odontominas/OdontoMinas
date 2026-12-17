// Telefone informado pela clínica: 38 9916-1678.
const WHATSAPP_NUMBER = "553899161678";
// Informe o endereço completo do perfil, por exemplo: "https://www.instagram.com/seuperfil/".
const INSTAGRAM_URL = "https://www.instagram.com/clinicas.odontominas/";

const appointmentMessage = "Olá! Gostaria de agendar uma avaliação gratuita na Odonto Minas.";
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
