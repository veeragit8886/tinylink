import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT || 5000;

// --- CORS ---
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));

// Express 5 fix — replace '*' with '/*'
app.use(cors());

app.use(express.json());

// --- Logger ---
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// --- MongoDB ---
const MONGO_URI =
  "mongodb+srv://veeranarayanavra:Veera8886@cluster0.cbmad.mongodb.net/FlightBooking?retryWrites=true&w=majority&appName=Cluster0";

console.log("Attempting to connect to MongoDB...");

mongoose
  .connect(MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    family: 4,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    console.error("ip not whitelisted.");
  });

// --- Schema ---
const linkSchema = new mongoose.Schema(
  {
    shortCode: { type: String, required: true, unique: true },
    originalUrl: { type: String, required: true },
    totalClicks: { type: Number, default: 0 },
    lastClickedAt: { type: Date, default: null },
    createdAt: { type: Date, default: Date.now },
  },
  { bufferCommands: false }
);

const Link = mongoose.model("Link", linkSchema);

// DB Status Helper
const isDbConnected = () => mongoose.connection.readyState === 1;

// --- Routes ---

// Health Check
app.get("/healthz", (req, res) => {
  const dbStatus = isDbConnected() ? "connected" : "disconnected";
  res.json({ ok: true, version: "1.0", dbStatus });
});

// Get All Links
app.get("/api/links", async (req, res) => {
  if (!isDbConnected())
    return res
      .status(503)
      .json({ success: false, error: "Database not connected." });

  try {
    const links = await Link.find().sort({ createdAt: -1 });
    res.json({ success: true, data: links });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get Single Link
app.get("/api/links/:code", async (req, res) => {
  if (!isDbConnected())
    return res
      .status(503)
      .json({ success: false, error: "Database not connected." });

  try {
    const link = await Link.findOne({ shortCode: req.params.code });
    if (!link)
      return res.status(404).json({ success: false, error: "Link not found" });

    res.json({ success: true, data: link });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create Link
app.post("/api/links", async (req, res) => {
  if (!isDbConnected())
    return res
      .status(503)
      .json({ success: false, error: "Database not connected." });

  try {
    const { originalUrl, customCode } = req.body;

    if (!originalUrl)
      return res
        .status(400)
        .json({ success: false, error: "Original URL is required" });

    let shortCode = customCode;

    if (shortCode) {
      const exists = await Link.findOne({ shortCode });
      if (exists)
        return res
          .status(409)
          .json({ success: false, error: "Code already in use" });
    } else {
      const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

      let attempts = 0;
      do {
        shortCode = Array.from({ length: 6 })
          .map(() => chars[Math.floor(Math.random() * chars.length)])
          .join("");

        const exists = await Link.findOne({ shortCode });
        if (!exists) break;
        attempts++;
      } while (attempts < 10);

      if (attempts >= 10)
        return res
          .status(500)
          .json({ success: false, error: "Unable to generate unique code" });
    }

    const newLink = await Link.create({
      shortCode,
      originalUrl,
    });

    res.status(201).json({ success: true, data: newLink });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete Link
app.delete("/api/links/:code", async (req, res) => {
  if (!isDbConnected())
    return res
      .status(503)
      .json({ success: false, error: "Database not connected." });

  try {
    const result = await Link.deleteOne({ shortCode: req.params.code });

    if (result.deletedCount === 0)
      return res
        .status(404)
        .json({ success: false, error: "Link not found" });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Redirect Route
app.get("/:code", async (req, res) => {
  if (!isDbConnected())
    return res.status(503).send("Service Unavailable: Database not connected");

  try {
    const link = await Link.findOne({ shortCode: req.params.code });

    if (!link) return res.status(404).send("Link not found");

    link.totalClicks += 1;
    link.lastClickedAt = new Date();
    link.save().catch((err) => console.log(err));

    return res.redirect(link.originalUrl);
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

// --- Start Server ---
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

server.on("error", (e) => {
  if (e.code === "EADDRINUSE") {
    console.error(`❌ Port ${PORT} already in use`);
    process.exit(1);
  } else {
    console.error("Server error:", e);
  }
});
