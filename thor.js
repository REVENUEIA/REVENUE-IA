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
  thorPanel.hidden = !open;
  thorLauncher.setAttribute("aria-expanded", String(open));
  thorLauncher.querySelector("span:last-child").textContent = open ? "Cerrar Thor" : "Habla con Thor";
  if (open) thorInput.focus();
  else thorLauncher.focus();
}

function addThorMessage(content, type) {
  const message = document.createElement("div");
  message.className = `thor-message thor-message-${type}`;
  message.textContent = content;
  thorMessages.append(message);
  thorMessages.scrollTop = thorMessages.scrollHeight;
  return message;
}

function setThorBusy(busy) {
  thorSend.disabled = busy;
  thorInput.disabled = busy;
  thorForm.setAttribute("aria-busy", String(busy));
  thorThinking.hidden = !busy;
  thorStatus.textContent = busy ? "Thor está preparando una respuesta." : "";
  if (busy) thorMessages.scrollTop = thorMessages.scrollHeight;
}

function growThorInput() {
  thorInput.style.height = "auto";
  thorInput.style.height = `${Math.min(thorInput.scrollHeight, 84)}px`;
  thorInput.style.overflowY = thorInput.scrollHeight > 84 ? "auto" : "hidden";
}

async function askThor(text) {
  const content = text.trim();
  if (!content || content.length > 1000 || thorForm.getAttribute("aria-busy") === "true") return;

  thorSuggestions.hidden = true;
  addThorMessage(content, "user");
  thorHistory.push({ role: "user", content });
  thorInput.value = "";
  setThorBusy(true);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: thorHistory.slice(-12) }),
    });
    const result = await response.json();

    if (!response.ok) throw new Error(result.error || "Thor no pudo responder ahora.");
    if (typeof result.reply !== "string" || !result.reply.trim()) {
      throw new Error("Thor devolvió una respuesta vacía. Inténtalo de nuevo.");
    }

    thorHistory.push({ role: "assistant", content: result.reply });
    if (thorHistory.length > 12) thorHistory.splice(0, thorHistory.length - 12);
    addThorMessage(result.reply, "assistant");
  } catch (error) {
    thorHistory.pop();
    const message = error instanceof TypeError
      ? "No pude conectar con Thor. Comprueba que el sitio esté publicado en Vercel y vuelve a intentarlo."
      : error.message;
    addThorMessage(message, "error");
  } finally {
    setThorBusy(false);
    growThorInput();
    thorInput.focus();
  }
}

thorLauncher.addEventListener("click", () => {
  setThorOpen(thorPanel.hidden);
});

thorClose.addEventListener("click", () => setThorOpen(false));

thorSuggestions.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) askThor(button.textContent);
});

thorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  askThor(thorInput.value);
});

thorInput.addEventListener("input", growThorInput);
thorInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
  event.preventDefault();
  thorForm.requestSubmit();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !thorPanel.hidden) setThorOpen(false);
});
