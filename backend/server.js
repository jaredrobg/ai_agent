import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";
import { RunnableSequence } from "@langchain/core/runnables";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8000;
const SECRET = process.env.JWT_SECRET;
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

const users = {};

// --- Registro de usuario ---
app.post("/register", (req, res) => {
  const { email, password } = req.body;
  if (users[email]) {
    return res.status(400).json({ error: "User already registered." });
  }
  users[email] = { password };
  res.json({ message: "User successfully registered." });
});

// --- Login ---
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users[email];
  if (!user) return res.status(401).json({ error: "User not found." });
  if (user.password !== password)
    return res.status(401).json({ error: "Invalid password." });

  const token = jwt.sign({ email }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

// --- Middleware de autenticación JWT ---
function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.sendStatus(401);

  const token = authHeader.split(" ")[1];
  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// --- Endpoint principal con LangChain + DeepSeek ---
app.post("/ask", authenticateToken, async (req, res) => {
  const { text } = req.body;
  
    console.log("BODY:", req.body);

  try {
    const llm = new ChatOpenAI({
        apiKey: process.env.OPENROUTER_API_KEY,
        model: "mistralai/mixtral-8x7b-instruct", // puedes probar otros
        temperature: 0.3,
        configuration: {
            baseURL: "https://openrouter.ai/api/v1",
        },
    });


    const prompt = new PromptTemplate({
      inputVariables: ["question"],
      template: "Summarize this question briefly:\n\n{question}",
    });

    // Usamos un RunnableSequence como antes
    const chain = RunnableSequence.from([prompt, llm]);
    const result = await chain.invoke({ question: text });

    const summary =
      result?.content?.[0]?.text ||
      result?.text ||
      "No summary found.";

    console.log(`Simulated email sent to: ${req.user.email}\nSummary: ${summary}`);

    res.json({ summary });
  } catch (error) {
    console.error("LangChain error:", error);
    res.status(500).json({ error: "Error processing question" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on: http://localhost:${PORT}`);
});

