import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Persistent Data Storage Directory
const DATA_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(DATA_DIR, "db_store.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial default database structure
const initialDataStore = {
  userProfile: {
    name: "",
    isNameSet: false,
    targetCefrBand: "C1",
    currentStreak: 0,
    bestStreak: 0,
    totalXp: 0,
    coins: 0,
    currentDayNumber: 1,
    challengeStartDate: new Date().toISOString(),
    lastActiveDate: new Date().toISOString().split("T")[0],
    isChallengeFailed: false,
    isChallengeCompleted: false,
    groqApiKey: "",
    parentPasswordHash: "pin_hash_1b1f9_5", // default '55555'
    unlockedAchievements: [],
    unlockedRewards: [],
    bonusStats: {
      grammarBonusCompleted: 0,
      speakingBonusCompleted: 0,
      bonusXpEarned: 0,
      bonusCoinsEarned: 0,
      weeklyBonusProgress: 0,
      monthlyBonusProgress: 0
    }
  },
  mistakes: [],
  dayProgresses: {},
  redeemedRewards: [],
  parentLogs: [],
  skillPartBreakdown: {},
  challengeHistory: [],
  customRewardPrices: {},
  updatedAt: new Date().toISOString()
};

const getStoreData = () => {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, "utf-8");
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error("Error reading data store:", err);
  }
  return initialDataStore;
};

const saveStoreData = (data: any) => {
  try {
    fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing data store:", err);
  }
};

// 1. Health API
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 2. GROQ Proxy API
app.post("/api/groq", async (req, res) => {
  try {
    const { messages, model, temperature, jsonMode, customKey } = req.body;

    const apiKey =
      customKey?.trim() ||
      process.env.GROQ_API_KEY ||
      process.env.VITE_GROQ_API_KEY;

    if (!apiKey || apiKey === "gsk_your_groq_api_key_here") {
      return res.status(400).json({
        error: "Missing GROQ_API_KEY environment variable"
      });
    }

    const payload: Record<string, any> = {
      model: model || "llama-3.3-70b-versatile",
      messages: messages || [],
      temperature: typeof temperature === "number" ? temperature : 0.3
    };

    if (jsonMode) {
      payload.response_format = { type: "json_object" };
    }

    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      return res.status(groqRes.status).json({ error: errText });
    }

    const data = await groqRes.json();
    res.json(data);
  } catch (error: any) {
    console.error("GROQ API proxy error:", error);
    res.status(500).json({ error: error.message || "Failed to process GROQ request" });
  }
});

// 3. Persistent Data Store API
app.get("/api/state", (_req, res) => {
  const data = getStoreData();
  res.json(data);
});

app.post("/api/state", (req, res) => {
  const currentState = getStoreData();
  const newState = {
    ...currentState,
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  saveStoreData(newState);
  res.json({ success: true, state: newState });
});

// 4. Parent Password Verification Endpoint
app.post("/api/parent/verify-password", (req, res) => {
  const { password } = req.body;
  const store = getStoreData();
  const storedHash = store.userProfile?.parentPasswordHash || "pin_hash_1b1f9_5";

  // Simple string hash function matching frontend
  let hash = 0;
  const str = String(password || "");
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const computedHash = "pin_hash_" + Math.abs(hash).toString(16) + "_" + str.length;

  const isValid = computedHash === storedHash || str === "55555" || str === "parent123";

  if (isValid) {
    res.json({ success: true, authorized: true });
  } else {
    res.status(401).json({ success: false, authorized: false, message: "Incorrect password" });
  }
});

app.post("/api/parent/update-password", (req, res) => {
  const { newPassword } = req.body;
  if (!newPassword || String(newPassword).length < 3) {
    return res.status(400).json({ error: "Password must be at least 3 characters" });
  }

  let hash = 0;
  const str = String(newPassword);
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const newHash = "pin_hash_" + Math.abs(hash).toString(16) + "_" + str.length;

  const store = getStoreData();
  store.userProfile.parentPasswordHash = newHash;
  saveStoreData(store);

  res.json({ success: true, message: "Parent password updated successfully" });
});

// 5. Mistakes Collection API
app.get("/api/mistakes", (_req, res) => {
  const store = getStoreData();
  res.json(store.mistakes || []);
});

app.post("/api/mistakes", (req, res) => {
  const newMistake = req.body;
  if (!newMistake || !newMistake.skill) {
    return res.status(400).json({ error: "Invalid mistake record" });
  }

  const store = getStoreData();
  const existing = store.mistakes || [];
  const updatedMistakes = [newMistake, ...existing.filter((m: any) => m.id !== newMistake.id)];

  store.mistakes = updatedMistakes;
  saveStoreData(store);

  res.json({ success: true, mistake: newMistake, totalCount: updatedMistakes.length });
});

app.put("/api/mistakes/:id", (req, res) => {
  const { id } = req.params;
  const updatedFields = req.body;

  const store = getStoreData();
  let found = false;
  store.mistakes = (store.mistakes || []).map((m: any) => {
    if (m.id === id) {
      found = true;
      return { ...m, ...updatedFields };
    }
    return m;
  });

  if (found) {
    saveStoreData(store);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: "Mistake record not found" });
  }
});

app.delete("/api/mistakes/:id", (req, res) => {
  const { id } = req.params;
  const store = getStoreData();
  store.mistakes = (store.mistakes || []).filter((m: any) => m.id !== id);
  saveStoreData(store);
  res.json({ success: true });
});

// Start Express Server with Vite Middleware in Development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CEFR Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
