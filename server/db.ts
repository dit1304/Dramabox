// Since we are proxying an external API, we don't strictly need a DB connection,
// but we keep this file for consistency with the project structure.
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

// Dummy pool if no DATABASE_URL is set (since we might not need it for this proxy app)
export const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL || "postgres://user:password@localhost:5432/db" 
});

export const db = drizzle(pool, { schema });
