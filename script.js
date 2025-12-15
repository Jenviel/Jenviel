const input = document.querySelector("input");
const button = document.querySelector("button");
const chatBox = document.getElementById("chatBox");

button.addEventListener("click", sendMessage);

function addMessage(text, className) {
  const div = document.createElement("div");
  div.className = className;
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  addMessage("Jenviel sedang mengetik...", "bot");

  try {
    const response = await fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    // hapus pesan "mengetik..."
    chatBox.removeChild(chatBox.lastChild);

    addMessage(data.reply, "bot");

  } catch (err) {
    chatBox.removeChild(chatBox.lastChild);
    addMessage("Server error 😢", "bot");
  }
}
