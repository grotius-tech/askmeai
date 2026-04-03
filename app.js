async function askAI() {
  const userMessage = document.getElementById("userInput").value;
  const responseBox = document.getElementById("responseBox");

  responseBox.innerHTML = "Thinking...";

  // ✅ Put your real API key here (do NOT upload to GitHub)
  const API_KEY = "YOUR_OPENAI_KEY";

  const url = "https://api.openai.com/v1/chat/completions";

  const payload = {
    model: "gpt-4o-mini",
    messages: [
      { role: "user", content: userMessage }
    ],
    temperature: 0.7
  };

  try {
    const request = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    const result = await request.json();
    const aiReply = result.choices[0].message.content;

    responseBox.innerHTML = aiReply;

  } catch (err) {
    responseBox.innerHTML = "Error: " + err.message;
  }
}
