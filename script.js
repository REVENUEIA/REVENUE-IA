const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
  primaryNav?.classList.toggle("is-open", !isExpanded);
});

primaryNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Abrir menú");
    primaryNav.classList.remove("is-open");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !primaryNav?.classList.contains("is-open")) return;
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Abrir menú");
  primaryNav.classList.remove("is-open");
  menuToggle?.focus();
});

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const form = document.querySelector("#diagnostic-form");
const formStatus = document.querySelector("#form-status");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity() || !formStatus) return;

  const contactEmail = document.querySelector('meta[name="contact-email"]')?.content.trim();
  if (!contactEmail) {
    formStatus.textContent =
      "El formulario todavía no está conectado: agrega tu correo en la etiqueta contact-email del index.html.";
    return;
  }

  const data = new FormData(form);
  const subject = `Consulta de diagnóstico — ${data.get("name")}`;
  const body = [
    `Nombre: ${data.get("name")}`,
    `Correo: ${data.get("email")}`,
    `Web o redes: ${data.get("website") || "No informado"}`,
    `Necesidad: ${data.get("service")}`,
    `Página de origen: ${window.location.href}`,
    ...["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"]
      .map((key) => [key, new URLSearchParams(window.location.search).get(key)])
      .filter(([, value]) => value)
      .map(([key, value]) => `${key}: ${value}`),
    "",
    "Contexto y objetivo:",
    data.get("message"),
  ].join("\n");

  window.location.href = `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formStatus.textContent =
    "La consulta está preparada. Revisa tu aplicación de correo y envía el mensaje para completar el contacto.";
});
