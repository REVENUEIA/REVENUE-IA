const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Abrir menú" : "Cerrar menú");
  primaryNav?.classList.toggle("is-open", !expanded);
});
primaryNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Abrir menú");
  primaryNav?.classList.remove("is-open");
}));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && primaryNav?.classList.contains("is-open")) {
    primaryNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.focus();
  }
});

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const demoChat = document.querySelector("#demo-chat");
const demoForm = document.querySelector("#demo-form");
const demoInput = document.querySelector("#demo-input");
const demoPrompts = document.querySelector(".demo-prompts");
const demoReplies = [
  { match: /whatsapp|consulta|atenci|responder|mensaje/i, reply: "Podemos implementar un agente que responda consultas frecuentes, solicite los datos necesarios y derive cada oportunidad al equipo. Para definir el flujo, primero necesitamos conocer qué tipo de consultas recibís y cómo las gestionás hoy." },
  { match: /web|página|pagina|sitio|landing/i, reply: "Una web efectiva debe explicar tu propuesta, transmitir confianza y facilitar el contacto. Podemos trabajar la estructura, el diseño, la experiencia móvil, la velocidad y la conexión con tus canales comerciales." },
  { match: /venta|prospect|crm|seguimiento|cliente/i, reply: "Podemos centralizar los prospectos en un CRM, registrar cada interacción y automatizar recordatorios de seguimiento. Así el equipo tiene visibilidad de cada oportunidad y de su próximo paso." },
  { match: /precio|presupuesto|costo|cuánto|cuanto/i, reply: "El presupuesto depende del alcance, las integraciones y la complejidad. Para orientarte correctamente, contame qué proceso querés mejorar y qué herramientas utiliza hoy tu empresa." }
];
function addDemoMessage(content, role) {
  const message = document.createElement("div");
  message.className = `demo-message ${role === "user" ? "user-message" : "bot-message"}`;
  const label = document.createElement("span");
  label.className = "message-label";
  label.textContent = role === "user" ? "VOS" : "ASISTENTE";
  message.append(label, document.createTextNode(content));
  demoChat.append(message);
  demoChat.scrollTop = demoChat.scrollHeight;
}
function replyToDemo(input) {
  const answer = demoReplies.find((item) => item.match.test(input))?.reply
    || "Entiendo. Para recomendarte una solución útil, primero necesitamos conocer cómo funciona hoy ese proceso, qué resultado querés conseguir y dónde aparece la principal dificultad. ¿Me contás un poco más?";
  window.setTimeout(() => addDemoMessage(answer, "assistant"), 320);
}
function sendDemoMessage(value) {
  const content = value.trim();
  if (!content || content.length > 240) return;
  addDemoMessage(content, "user");
  replyToDemo(content);
  if (demoInput) demoInput.value = "";
}
demoForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  sendDemoMessage(demoInput.value);
});
demoPrompts?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-demo]");
  if (button) sendDemoMessage(button.dataset.demo);
});

const form = document.querySelector("#diagnostic-form");
const formStatus = document.querySelector("#form-status");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity() || !formStatus) return;
  const contactEmail = document.querySelector('meta[name="contact-email"]')?.content.trim();
  if (!contactEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    formStatus.textContent = "El correo de contacto no está configurado correctamente. Escribinos a solucionesrevenue@gmail.com.";
    return;
  }
  const data = new FormData(form);
  const params = new URLSearchParams();
  params.set("subject", `Consulta REVENUE IA — ${data.get("name")}`);
  params.set("body", [
    `Nombre: ${data.get("name")}`,
    `Correo: ${data.get("email")}`,
    `Empresa o web: ${data.get("website") || "No informado"}`,
    `Necesidad: ${data.get("service")}`,
    `Página de origen: ${window.location.href}`,
    ...["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid"]
      .map((key) => [key, new URLSearchParams(window.location.search).get(key)])
      .filter(([, value]) => value)
      .map(([key, value]) => `${key}: ${value}`),
    "",
    "Objetivo y contexto:",
    data.get("message")
  ].join("\n"));
  formStatus.textContent = "Se abrirá tu correo para revisar y enviar la consulta. El envío se completa desde tu aplicación de email.";
  window.location.href = `mailto:${contactEmail}?${params.toString()}`;
});


// Interactive operational cost estimator. Estimates labor time only; it does not promise savings.
const calculator = document.querySelector(".calculator-card");
if (calculator) {
  const fields = {
    volume: calculator.querySelector("#calc-volume"),
    minutes: calculator.querySelector("#calc-minutes"),
    hourly: calculator.querySelector("#calc-hourly"),
    days: calculator.querySelector("#calc-days")
  };
  const hoursOutput = calculator.querySelector("#calc-hours");
  const costOutput = calculator.querySelector("#calc-cost");
  const summaryOutput = calculator.querySelector("#calc-summary");
  const currency = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const number = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 1 });
  const updateCalculator = () => {
    const volume = Math.max(0, Number(fields.volume.value) || 0);
    const minutes = Math.max(0, Number(fields.minutes.value) || 0);
    const hourly = Math.max(0, Number(fields.hourly.value) || 0);
    const days = Math.max(1, Number(fields.days.value) || 1);
    const hours = volume * minutes * days / 60;
    const cost = hours * hourly;
    hoursOutput.textContent = number.format(hours) + " h";
    costOutput.textContent = currency.format(cost);
    summaryOutput.textContent = hours > 0
      ? "Ese es el valor estimado del tiempo invertido. Una automatización puede liberar parte de esa capacidad, según el proceso y su viabilidad."
      : "Ingresá tus datos para estimar el tiempo y costo operativo.";
  };
  Object.values(fields).forEach((field) => field.addEventListener("input", updateCalculator));
  updateCalculator();
}
