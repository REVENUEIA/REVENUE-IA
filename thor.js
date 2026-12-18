const thorPanel = document.querySelector("#thor-panel");
const thorLauncher = document.querySelector("#thor-launcher");
const thorClose = document.querySelector("#thor-close");
const thorMessages = document.querySelector("#thor-messages");
const thorSuggestions = document.querySelector("#thor-suggestions");
const thorThinking = document.querySelector("#thor-thinking");
const thorForm = document.querySelector("#thor-form");
const thorInput = document.querySelector("#thor-input");
const thorSend = document.querySelector("#thor-send");
const thorStatus = document.querySelector("#thor-status");
const thorHistory = [];

function setThorOpen(open) {
  if (!thorPanel || !thorLauncher) return;
  thorPanel.hidden = !open;
  thorLauncher.setAttribute("aria-expanded", String(open));
  const label = thorLauncher.querySelector("span:last-child");
  if (label) label.textContent = open ? "Cerrar chat" : "Hablar con Thor";
  if (open) thorInput?.focus();
  else thorLauncher.focus();
}
function addThorMessage(content, type) {
  const message = document.createElement("div");
  message.className = `thor-message thor-message-${type}`;
  message.textContent = content;
  thorMessages?.append(message);
  if (thorMessages) thorMessages.scrollTop = thorMessages.scrollHeight;
}
function setThorBusy(busy) {
  if (thorSend) thorSend.disabled = busy;
  if (thorInput) thorInput.disabled = busy;
  thorForm?.setAttribute("aria-busy", String(busy));
  if (thorThinking) thorThinking.hidden = !busy;
  if (busy && thorMessages) thorMessages.scrollTop = thorMessages.scrollHeight;
}
function growThorInput() {
  if (!thorInput) return;
  thorInput.style.height = "auto";
  thorInput.style.height = `${Math.min(thorInput.scrollHeight, 84)}px`;
  thorInput.style.overflowY = thorInput.scrollHeight > 84 ? "auto" : "hidden";
}
async function askThor(value) {
  const content = value.trim();
  if (!content || content.length > 1000 || thorForm?.getAttribute("aria-busy") === "true") return;
  if (thorSuggestions) thorSuggestions.hidden = true;
  addThorMessage(content, "user");
  thorHistory.push({ role: "user", content });
  if (thorInput) thorInput.value = "";
  if (thorStatus) thorStatus.textContent = "";
  setThorBusy(true);
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: thorHistory.slice(-12) })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Thor no pudo responder ahora. Intentá nuevamente.");
    if (typeof result.reply !== "string" || !result.reply.trim()) throw new Error("Thor no devolvió una respuesta. Intentá nuevamente.");
    thorHistory.push({ role: "assistant", content: result.reply });
    if (thorHistory.length > 12) thorHistory.splice(0, thorHistory.length - 12);
    addThorMessage(result.reply, "assistant");
    if (result.isDemo && thorStatus) thorStatus.textContent = "Modo demostración: respuestas de ejemplo. Configurá OPENAI_API_KEY en Vercel para activar IA en vivo.";
  } catch (error) {
    thorHistory.pop();
    addThorMessage(error.message || "No pudimos conectar con Thor. Intentá nuevamente.", "error");
  } finally {
    setThorBusy(false);
    growThorInput();
    thorInput?.focus();
  }
}
thorLauncher?.addEventListener("click", () => setThorOpen(Boolean(thorPanel?.hidden)));
thorClose?.addEventListener("click", () => setThorOpen(false));
thorSuggestions?.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) askThor(button.textContent);
});
thorForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  askThor(thorInput?.value || "");
});
thorInput?.addEventListener("input", growThorInput);
thorInput?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
  event.preventDefault();
  thorForm?.requestSubmit();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && thorPanel && !thorPanel.hidden) setThorOpen(false);
});
