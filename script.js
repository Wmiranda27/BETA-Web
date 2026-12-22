const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("whatsapp-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const error = document.getElementById("form-error");
  error.textContent = "";

  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = String(data.get("name")).trim();
  const phone = String(data.get("phone")).trim();
  const email = String(data.get("email")).trim();
  const service = String(data.get("service")).trim();
  const details = String(data.get("details")).trim();

  const message = [
    "Hola, Multi Instalaciones. Quisiera solicitar información o una cotización.",
    "",
    `Nombre: ${name}`,
    `Teléfono: ${phone}`,
    email ? `Correo: ${email}` : null,
    `Servicio: ${service}`,
    "",
    "Requerimiento:",
    details
  ].filter(Boolean).join("\n");

  const whatsappUrl = `https://wa.me/50660589645?text=${encodeURIComponent(message)}`;
  const newWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

  if (!newWindow) {
    error.textContent = "El navegador bloqueó la ventana. Puedes escribirnos directamente al 6058-9645.";
  }
});
