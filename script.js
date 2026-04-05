document.addEventListener("DOMContentLoaded",
  function () {

  const chat = document.getElementById("chat");
  let username = "";

  // load old chat
  chat.innerHTML = localStorage.getItem("chat") || "";

  // username set
  document.getElementById("username").addEventListener("change", function () {
    username = this.value;
  });

  // SEND BUTTON CLICK
  document.getElementById("sendBtn").addEventListener("click", sendMessage);
  async function sendMessage() {
    alert("clicked");
  }

  // ENTER KEY
  document.getElementById("userInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sendMessage();
    }
  });

  // SEND MESSAGE FUNCTION
  async function sendMessage() {
    let time = new
    Date().toLocaleTimeString();
    const input = document.getElementById("userInput");
    const message = input.value;

    if (!message) return;

    // USER MESSAGE SHOW
    chat.innerHTML += `<div class="user">${username || "You"}: ${message}
    <span style="font-size:10px;">(${time})</span></div>`;

    try {
      const res = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      });

      const data = await res.json();

      typeEffect(data.reply);

    } catch (err) {
      typeEffect("Server error ❌");
    }

    localStorage.setItem("chat", chat.innerHTML);
    chat.scrollTop = chat.scrollHeight;
    input.value = "";
  }

  // BOT TYPING EFFECT
  function typeEffect(text) {
    let time = new
    Date().toLocaleTimeString();
    let i = 0;

    let div = document.createElement("div");
    div.className = "bot";
    chat.appendChild(div);

    let interval = setInterval(() => {
      div.innerHTML += text[i];
      i++;
      if (i >= text.length) {
      clearInterval(interval);
      div.innerHTML += `<span
       style="font-size:10px;">(${time})</span>`;
    }
  }, 30);
}

});

// VOICE BUTTON
function startVoice() {
  alert("Voice feature coming soon");
}

// DARK MODE
function toggleDark() {
  document.body.classList.toggle("dark");
}

// CLEAR CHAT
function clearChat() {
  localStorage.clear();
  document.getElementById("chat").innerHTML = "";
}