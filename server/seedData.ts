import { storage } from "./storage";

export async function seedDatabase() {
  console.log("Database ready for your course and project data");
  
  try {
    const existingCourses = await storage.getAllCourses();
    console.log(`Currently ${existingCourses.length} courses in storage`);
  } catch (error) {
    console.error("Error checking storage:", error);
  }
}