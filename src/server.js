import cors from "cors";
import express from "express";
import { pool } from "./db.js";
import { notes } from "./notes.js";

const app = express();
const port = Number(process.env.PORT || 3000);
const origins = (process.env.FRONTEND_ORIGIN || "").split(",").map((o) => o.trim()).filter(Boolean);

app.use(cors({ origin: origins }));
app.use(express.json({ limit: "10kb" }));

app.get("/health", (req, res) => res.json({ ok: true }));
app.use("/api/notes", notes);
app.use((req, res) => res.status(404).json({ error: "Not found" }));

// Turns errors into a safe JSON reply. Server error details go to the logs only.
app.use((error, req, res, next) => {
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ error: "Invalid request" });
  }
  console.error(error);
  res.status(500).json({ error: "Server error" });
});

const server = app.listen(port, (error) => {
  if (error) throw error;
  console.log(`API ready on http://localhost:${port}`);
});

function stop() {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
