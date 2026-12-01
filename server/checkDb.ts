import { db } from './db';
import { sql } from 'drizzle-orm';

export async function checkDatabase() {
  try {
    console.log("Checking database connection and existing tables...");
    
    // Check what tables exist
    const tables = await db.execute(sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    
    console.log("Existing tables:", tables.rows);
    
    // If courses table exists, check its data
    if (tables.rows.some((row: any) => row.table_name === 'courses')) {
      const courses = await db.execute(sql`SELECT * FROM courses LIMIT 5`);
      console.log("Sample courses data:", courses.rows);
    }
    
    // If projects table exists, check its data  
    if (tables.rows.some((row: any) => row.table_name === 'projects')) {
      const projects = await db.execute(sql`SELECT * FROM projects LIMIT 5`);
      console.log("Sample projects data:", projects.rows);
    }
    
    return tables.rows;
  } catch (error) {
    console.error("Database check failed:", error);
    return [];
  }
}