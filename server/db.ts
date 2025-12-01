import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

// For development without database, use a dummy connection string
// The storage layer will handle mock data when database is not available
const databaseUrl = process.env.DATABASE_URL || 'postgresql://dummy:dummy@localhost:5432/dummy';

// Only initialize database if DATABASE_URL is provided and not dummy
const isDatabaseEnabled = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes('dummy');

let pool: Pool | null = null;
let db: ReturnType<typeof drizzle> | null = null;

if (isDatabaseEnabled) {
  try {
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
    db = drizzle({ client: pool, schema });
  } catch (error) {
    console.warn('Database connection failed, using mock storage');
  }
}

export { pool, db };
export const isDbEnabled = isDatabaseEnabled;
