const express = require("express");
const cors = require("cors");


const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Memory storage
let chatHistory = [];

// Chat API
app.post("/chat", (req, res) => {
  try {
    let msg = req.body.message.toLowerCase();

    chatHistory.push(msg);

    let reply = "Sorry, I didn't understand that 😅";

    if (msg.includes("hello") || msg.includes("hi")) {
      reply = "Hello! 😊 How can I help you?";
    }
    else if (msg.includes("name")) {
      reply = "I am a smart AI chatbot 🤖";
    }
    else if (msg.includes("mca")) {
      reply = "MCA is a professional course focused on IT and coding skills 👍";
    }
    else if (msg.includes("time")) {
      reply = "Current time: " + new Date().toLocaleTimeString();
    }
    else if (msg.includes("history")) {
      reply = "You said: " + chatHistory.join(", ");
    }
    else if (msg.includes("bye")) {
      reply = "Goodbye 👋 Have a nice day!";
    }
    else if (msg.includes("how are you")) {
      reply = "I am doing great 😊 How about you?";
    }
    else if (msg.includes("help")) {
      reply = "I am here to help you 👍 Ask me anything!";
    }

    // Always send response
    res.json({ reply });

  } catch (error) {
    console.log("Server error:", error);

    // Never break UI
    res.json({ reply: "Something went wrong. Please try again." });
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});