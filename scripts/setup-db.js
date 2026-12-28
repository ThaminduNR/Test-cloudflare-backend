// Creates the tables in the database named by DATABASE_URL
import { readFile } from "node:fs/promises";
import pg from "pg";

if (!process.env.DATABASE_URL) {
  console.error("Set DATABASE_URL first.");
  process.exit(1);
}
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  await client.query(await readFile("schema.sql", "utf8"));
  console.log("Tables are ready.");
} finally {
  await client.end();
}
