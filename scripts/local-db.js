// Runs a small Postgres (PGlite) on your computer. Data is kept in .local-db
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

const port = Number(process.env.LOCAL_DB_PORT || 5433);
const db = await PGlite.create(process.env.LOCAL_DB_DIR || "./.local-db");
await db.exec(await readFile("schema.sql", "utf8"));

const server = new PGLiteSocketServer({
  db,
  host: "127.0.0.1",
  port,
  maxConnections: 10,
});
await server.start();
console.log(`Local Postgres ready on 127.0.0.1:${port}`);

async function stop() {
  await server.stop();
  await db.close();
  process.exit(0);
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
