const input = document.getElementById("messageInput");
const button = document.getElementById("sendBtn");
const messages = document.getElementById("messages");

// 1. Отслеживаем ввод текста
input.addEventListener("input", () => {
  if (input.value.trim() !== "") {
    button.disabled = false;
    button.classList.add("active");
  } else {
    button.disabled = true;
    button.classList.remove("active");
  }
});

// 2. Отправка сообщения
button.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  addMessage(text, "user");

  input.value = "";
  button.disabled = true;
  button.classList.remove("active");
});

// 3. Функция добавления сообщения
function addMessage(text, sender) {
  const message = document.createElement("div");
  message.classList.add("message", sender);
  message.textContent = text;

  messages.prepend(message); // потому что чат снизу вверх
}