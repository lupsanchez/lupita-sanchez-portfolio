import { sql } from 'drizzle-orm';
import { db } from './db';

export async function initializeDatabase() {
  try {
    console.log("Initializing database tables...");
    
    // Create users table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL
      )
    `);

    // Create courses table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS courses (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        credits INTEGER NOT NULL,
        term TEXT NOT NULL,
        description TEXT NOT NULL,
        status TEXT NOT NULL,
        learning_outcomes TEXT[],
        skills TEXT[],
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    // Create projects table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        course_id TEXT NOT NULL REFERENCES courses(id),
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        technologies TEXT[],
        video_url TEXT,
        github_url TEXT,
        demo_url TEXT,
        document_url TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    console.log("Database tables initialized successfully!");
  } catch (error) {
    console.error("Error initializing database:", error);
  }
}