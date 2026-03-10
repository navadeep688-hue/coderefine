import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Modality } from "@google/genai";
import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

function getAI() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

function getGroq() {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not set");
  }
  return new Groq({ apiKey: process.env.GROQ_API_KEY });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/generate/text", async (req, res) => {
    try {
      const { topic, complexity } = req.body;
      const prompt = `Explain the machine learning concept "${topic}" at a ${complexity} level. Provide a structured explanation with clear learning objectives. Use markdown formatting.`;
      
      const groq = getGroq();
      const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "llama-3.3-70b-versatile",
      });
      
      res.json({ text: chatCompletion.choices[0]?.message?.content || "" });
    } catch (error: any) {
      console.error("Text generation error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/generate/code", async (req, res) => {
    try {
      const { topic, complexity } = req.body;
      const prompt = `Generate Python code to demonstrate the machine learning concept "${topic}" at a ${complexity} level. Include comments and explain the dependencies. Output the code in markdown blocks.`;
      
      const groq = getGroq();
      const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "llama-3.3-70b-versatile",
      });
      
      res.json({ text: chatCompletion.choices[0]?.message?.content || "" });
    } catch (error: any) {
      console.error("Code generation error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/generate/audio", async (req, res) => {
    try {
      const { topic, complexity } = req.body;
      const prompt = `Explain the machine learning concept "${topic}" at a ${complexity} level in a conversational, engaging audio lesson format. Keep it concise, around 1-2 minutes.`;
      
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Puck' },
            },
          },
        },
      });
      
      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      res.json({ audio: base64Audio, text: response.text });
    } catch (error: any) {
      console.error("Audio generation error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/generate/image", async (req, res) => {
    try {
      const { topic } = req.body;
      const prompt = `A clear, educational, and professional visual diagram explaining the machine learning concept: ${topic}. Clean background, easy to understand, infographic style.`;
      
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: prompt,
      });
      
      let base64Image = null;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          base64Image = part.inlineData.data;
          break;
        }
      }
      
      res.json({ image: base64Image });
    } catch (error: any) {
      console.error("Image generation error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
