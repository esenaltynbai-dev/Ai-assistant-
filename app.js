const form = document.querySelector("#chat-form");
const input = document.querySelector("#message-input");
const sendButton = document.querySelector("#send-button");
const conversation = document.querySelector("#conversation");
const welcome = document.querySelector("#welcome");
const newChatButton = document.querySelector("#new-chat");
const connectionLabel = document.querySelector("#connection-label");

let messages = [];
let busy = false;

function addMessage(role, content) {
  welcome?.remove();
  const article = document.createElement("article");
  article.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = role === "user" ? "You" : "✦";

  const body = document.createElement("div");
  body.className = "message-content";
  const name = document.createElement("div");
  name.className = "message-name";
  name.textContent = role === "user" ? "YOU" : "AI ASSISTANT";
  const text = document.createElement("div");
  text.textContent = content;

  body.append(name, text);
  article.append(avatar, body);
  conversation.append(article);
  conversation.scrollTop = conversation.scrollHeight;
  return article;
}

async function checkConnection() {
  try {
    const response = await fetch("/api/health");
    const data = await response.json();
    connectionLabel.textContent = data.aiConfigured ? "AI connected" : "API key required";
    document.querySelector(".status-dot").classList.toggle("online", data.aiConfigured);
  } catch {
    connectionLabel.textContent = "Server unavailable";
  }
}

async function sendMessage(message) {
  if (busy || !message.trim()) return;
  busy = true;
  sendButton.disabled = true;
  addMessage("user", message);
  messages.push({ role: "user", content: message });

  const placeholder = addMessage("assistant", "Thinking…");
  placeholder.querySelector(".message-content div:last-child").className = "typing";

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed.");

    placeholder.querySelector(".message-content div:last-child").textContent = data.answer;
    messages.push({ role: "assistant", content: data.answer });
  } catch (error) {
    placeholder.querySelector(".message-content div:last-child").textContent = error.message;
  } finally {
    busy = false;
    sendButton.disabled = false;
    input.focus();
    conversation.scrollTop = conversation.scrollHeight;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  input.value = "";
  input.style.height = "auto";
  sendMessage(message);
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 180)}px`;
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.prompt;
    form.requestSubmit();
  });
});

newChatButton.addEventListener("click", () => {
  messages = [];
  conversation.innerHTML = "";
  const section = document.createElement("section");
  section.className = "welcome";
  section.innerHTML = `
    <div class="welcome-icon">✦</div>
    <p class="eyebrow">YOUR PERSONAL AI</p>
    <h1>What can I help<br><span>you with today?</span></h1>
    <p class="welcome-copy">Ask a question, explore an idea, or get help with a task.</p>
    <div class="suggestions">
      <button class="suggestion" data-prompt="Explain a difficult topic in simple words."><span>✧</span> Explain something</button>
      <button class="suggestion" data-prompt="Help me brainstorm a creative project."><span>↗</span> Brainstorm ideas</button>
      <button class="suggestion" data-prompt="Help me write a clear and friendly email."><span>✎</span> Help me write</button>
      <button class="suggestion" data-prompt="Give me a short interesting fact and explain it."><span>◎</span> Learn something new</button>
    </div>`;
  conversation.append(section);
  section.querySelectorAll(".suggestion").forEach((button) => {
    button.addEventListener("click", () => {
      input.value = button.dataset.prompt;
      form.requestSubmit();
    });
  });
  input.focus();
});

checkConnection();