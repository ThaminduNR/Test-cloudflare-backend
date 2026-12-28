import pg from "pg";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  connectionTimeoutMillis: 10000,
});

// Without this, a dropped idle connection would crash the server.
pool.on("error", (error) => console.error("Database connection lost:", error.message));
