import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set.");
}

// Create connection with retry logic
class DatabaseConnection {
  private pool!: Pool;
  private db!: ReturnType<typeof drizzle>;
  private retryCount = 0;
  private maxRetries = 3;

  constructor() {
    this.initializeConnection();
  }

  private initializeConnection() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 1, // Single connection to avoid overload
      min: 0,
      idleTimeoutMillis: 5000,
      connectionTimeoutMillis: 3000,
    });

    this.db = drizzle({ client: this.pool, schema });
  }

  async executeQuery<T>(queryFn: (db: typeof this.db) => Promise<T>): Promise<T> {
    try {
      return await queryFn(this.db);
    } catch (error: any) {
      console.error(`Database query failed (attempt ${this.retryCount + 1}):`, error.message);
      
      if (this.retryCount < this.maxRetries && 
          (error.message?.includes('Control plane request failed') || 
           error.message?.includes('Too many database connection attempts'))) {
        
        this.retryCount++;
        console.log(`Retrying database connection in ${this.retryCount * 2} seconds...`);
        
        // Wait before retry
        await new Promise(resolve => setTimeout(resolve, this.retryCount * 2000));
        
        // Recreate connection
        await this.pool.end();
        this.initializeConnection();
        
        return this.executeQuery(queryFn);
      }
      
      throw error;
    }
  }

  getDb() {
    return this.db;
  }

  async close() {
    await this.pool.end();
  }
}

export const dbConnection = new DatabaseConnection();
export const db = dbConnection.getDb();