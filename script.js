const input = document.getElementById("userInput");
const button = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");

function addMessage(text, className) {
  const div = document.createElement("div");
  div.className = className;
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

button.addEventListener("click", sendMessage);
input.addEventListener("keypress", function(e){
  if(e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";
  addMessage("Jenviel sedang mengetik...", "bot");

  try {
    const response = await fetch("http://127.0.0.1:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await response.json();
    chatBox.removeChild(chatBox.lastChild);
    addMessage(data.reply, "bot");
  } catch (err) {
    chatBox.removeChild(chatBox.lastChild);
    addMessage("Server error 😢", "bot");
    console.error(err);
  }
}
