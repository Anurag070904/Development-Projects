import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { createServer } from "http";
import { Server } from "socket.io";

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  const PORT = 3000;

  app.use(express.json());

  // WebSocket logic
  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("join-room", (roomId) => {
      socket.join(roomId);
      console.log(`User ${socket.id} joined room ${roomId}`);
    });

    socket.on("send-message", (data) => {
      // data: { roomId, text, senderId, timestamp }
      io.to(data.roomId).emit("receive-message", data);
      console.log(`Message in ${data.roomId}:`, data.text);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });

  // Gemini API Proxy
  app.post("/api/ai/recommend", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "Gemini API key not configured" });
      }

      const genAI = new GoogleGenAI({ 
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });
      
      const result = await genAI.models.generateContent({
        model: "gemini-2.0-flash",
        contents: [{ parts: [{ text: `
          You are a helpful assistant for StayNest, a premium rental marketplace for PGs and Flats.
          Context: The user is looking for a home in New Delhi.
          User request: ${prompt}
          Respond with a friendly, helpful suggestion in 2-3 sentences. Incorporate a technical, premium tone.
        ` }] }]
      });

      res.json({ text: result.text || "" });
    } catch (error: any) {
      console.error("AI Error:", error);
      res.status(500).json({ error: "Instruction failed" });
    }
  });

  app.post("/api/ai/personalized-recommendations", async (req, res) => {
    try {
      const { userContext, properties } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "Gemini API key not configured" });
      }

      const genAI = new GoogleGenAI({ 
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });

      const prompt = `
        You are a premium real estate consultant for StayNest.
        Based on the user's data, select the top 2 property recommendations from the provided list.
        
        User Profile:
        - Favorites: ${JSON.stringify(userContext.favorites)}
        - Saved Searches: ${JSON.stringify(userContext.savedSearches)}
        
        Available Properties:
        ${JSON.stringify(properties, null, 2)}
        
        Return a JSON object with:
        1. "explanation": A 2-sentence explanation of why these were chosen.
        2. "recommendedIds": Array of property IDs.
      `;

      const result = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
        }
      });

      res.json(JSON.parse(result.text || "{}"));
    } catch (error: any) {
      console.error("AI Personalized Recommendations Error:", error);
      res.status(500).json({ error: "Failed to generate recommendations" });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
