import { Router } from "express";
import { pool } from "./db.js";

export const notes = Router();

// GET /api/notes
notes.get("/", async (req, res) => {
  const { rows } = await pool.query(
    "SELECT id, text, created_at FROM notes ORDER BY id DESC LIMIT 100"
  );
  res.json(rows);
});

// POST /api/notes  { "text": "..." }
notes.post("/", async (req, res) => {
  const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
  if (!text || text.length > 200) {
    return res.status(400).json({ error: "Text must be 1 to 200 characters" });
  }
  const { rows } = await pool.query(
    "INSERT INTO notes (text) VALUES ($1) RETURNING id, text, created_at",
    [text]
  );
  res.status(201).json(rows[0]);
});

// DELETE /api/notes/:id
notes.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const { rowCount } = await pool.query("DELETE FROM notes WHERE id = $1", [id]);
  if (!rowCount) return res.status(404).json({ error: "Not found" });
  res.status(204).end();
});
