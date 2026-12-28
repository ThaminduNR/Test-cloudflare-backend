import pg from "pg";

// Opens a connection, runs one query, then closes the connection.
// Cloudflare Workers cannot share a connection between requests.
export async function query(sql, params = []) {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  const client = new pg.Client({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 10000,
  });
  // Without this, a dropped connection would crash the server.
  client.on("error", (error) => console.error("Database connection lost:", error.message));
  try {
    await client.connect();
    return await client.query(sql, params);
  } finally {
    await client.end().catch(() => {});
  }
}
