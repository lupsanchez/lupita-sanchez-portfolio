import { storage } from "./storage";
import { sql } from "drizzle-orm";
import { db } from "./db";

export async function attemptDatabaseRecovery() {
  console.log("Attempting database recovery...");
  
  try {
    // First, try to create tables if they don't exist
    await createTablesIfNotExists();
    
    // Then try to check existing data
    const courses = await storage.getAllCourses();
    console.log(`Successfully connected! Found ${courses.length} courses in database.`);
    
    if (courses.length > 0) {
      console.log("Your existing course data:");
      courses.forEach(course => {
        console.log(`- ${course.title} (${course.status})`);
      });
    }
    
    return true;
  } catch (error) {
    console.error("Database recovery failed:", error);
    console.log("Database is temporarily unavailable. Using fallback storage.");
    console.log("You can restore your data by:");
    console.log("1. Visiting /admin for the data recovery tools");
    console.log("2. Manually entering your course information");
    console.log("3. Using the bulk import feature if you have a backup");
    return false;
  }
}

async function createTablesIfNotExists() {
  // Create tables using raw SQL to bypass connection issues
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    )
  `);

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

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS projects (
      id SERIAL PRIMARY KEY,
      course_id TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      technologies TEXT[],
      video_url TEXT,
      github_url TEXT,
      demo_url TEXT,
      document_url TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW(),
      FOREIGN KEY (course_id) REFERENCES courses(id)
    )
  `);

  console.log("Database tables created/verified successfully");
}