import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import mongoose from "mongoose";
import productsRouter from "./routes/products.js";
import inquiriesRouter from "./routes/inquiries.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;
const isProd = process.env.NODE_ENV === "production";

app.set("trust proxy", 1);
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        "font-src": ["'self'", "https://fonts.gstatic.com"],
        "connect-src": ["'self'"],
        "img-src": ["'self'", "data:"],
      },
    },
  })
);
app.use(compression());
app.use(
  cors({
    origin: (process.env.CLIENT_ORIGIN || "http://localhost:5173").split(",").map((s) => s.trim()),
  })
);
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true, db: globalThis.__dbConnected === true }));
app.use("/api/products", productsRouter);
app.use("/api/inquiries", inquiriesRouter);

// Serve the built React app in production
const clientDist = path.resolve(__dirname, "../client/dist");
if (isProd && fs.existsSync(clientDist)) {
  app.use(express.static(clientDist, { maxAge: "7d", index: false }));
  app.get("*", (_req, res) => res.sendFile(path.join(clientDist, "index.html")));
}

app.use((_req, res) => res.status(404).json({ error: "Not found" }));
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});

async function start() {
  const uri = process.env.MONGODB_URI;
  if (uri) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      globalThis.__dbConnected = true;
      console.log("MongoDB connected");
    } catch (err) {
      console.warn("MongoDB connection failed, running without DB:", err.message);
    }
  } else {
    console.warn("MONGODB_URI not set, running without DB (seed data only).");
  }
  app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
}

start();
