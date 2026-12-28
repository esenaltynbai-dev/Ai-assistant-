import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(client) });
});

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body?.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Please send a message." });
    }

    if (!client) {
      return res.status(503).json({
        error: "AI is not configured yet. Add OPENAI_API_KEY to your .env file and restart the server."
      });
    }

    const safeMessages = messages
      .filter((item) =>
        item &&
        ["user", "assistant"].includes(item.role) &&
        typeof item.content === "string"
      )
      .slice(-20)
      .map(({ role, content }) => ({
        role,
        content: content.slice(0, 6000)
      }));

    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
      return res.status(400).json({ error: "The last message must be from the user." });
    }

    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are AI Assistant, a helpful, clear, and friendly assistant. Reply in the language used by the user."
        },
        ...safeMessages
      ],
      temperature: 0.7
    });

    const answer = response.choices[0]?.message?.content;
    res.json({ answer: answer || "I couldn't create a response. Please try again." });
  } catch (error) {
    console.error("Chat API error:", error.message);
    res.status(500).json({
      error: "Something went wrong while contacting the AI service. Please try again."
    });
  }
});

app.listen(port, () => {
  console.log(`AI Assistant is running at http://localhost:${port}`);
});