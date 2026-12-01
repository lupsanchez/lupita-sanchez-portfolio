import { users, courses, projects, portfolioProjects, type User, type InsertUser, type Course, type InsertCourse, type Project, type InsertProject, type PortfolioProject, type InsertPortfolioProject } from "../../shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllCourses(): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  updateCourse(id: string, course: Partial<InsertCourse>): Promise<Course | undefined>;
  
  getProjectsByCourse(courseId: string): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: number, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: number): Promise<boolean>;
  
  getAllPortfolioProjects(): Promise<PortfolioProject[]>;
  getPortfolioProject(id: number): Promise<PortfolioProject | undefined>;
  createPortfolioProject(project: InsertPortfolioProject): Promise<PortfolioProject>;
  updatePortfolioProject(id: number, project: Partial<InsertPortfolioProject>): Promise<PortfolioProject | undefined>;
  deletePortfolioProject(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    try {
      const [user] = await db.select().from(users).where(eq(users.id, id));
      return user || undefined;
    } catch (error) {
      console.error("Database error in getUser:", error);
      throw error;
    }
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    try {
      const [user] = await db.select().from(users).where(eq(users.username, username));
      return user || undefined;
    } catch (error) {
      console.error("Database error in getUserByUsername:", error);
      throw error;
    }
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    try {
      const [user] = await db
        .insert(users)
        .values(insertUser)
        .returning();
      return user;
    } catch (error) {
      console.error("Database error in createUser:", error);
      throw error;
    }
  }

  async getAllCourses(): Promise<Course[]> {
    try {
      return await db.select().from(courses);
    } catch (error) {
      console.error("Database error in getAllCourses:", error);
      throw error;
    }
  }

  async getCourse(id: string): Promise<Course | undefined> {
    try {
      const [course] = await db.select().from(courses).where(eq(courses.id, id));
      return course || undefined;
    } catch (error) {
      console.error("Database error in getCourse:", error);
      throw error;
    }
  }

  async createCourse(course: InsertCourse): Promise<Course> {
    try {
      const [newCourse] = await db
        .insert(courses)
        .values(course)
        .returning();
      return newCourse;
    } catch (error) {
      console.error("Database error in createCourse:", error);
      throw error;
    }
  }

  async updateCourse(id: string, course: Partial<InsertCourse>): Promise<Course | undefined> {
    try {
      const [updatedCourse] = await db
        .update(courses)
        .set({ ...course, updatedAt: new Date() })
        .where(eq(courses.id, id))
        .returning();
      return updatedCourse || undefined;
    } catch (error) {
      console.error("Database error in updateCourse:", error);
      throw error;
    }
  }

  async getProjectsByCourse(courseId: string): Promise<Project[]> {
    try {
      return await db.select().from(projects).where(eq(projects.courseId, courseId));
    } catch (error) {
      console.error("Database error in getProjectsByCourse:", error);
      throw error;
    }
  }

  async getProject(id: number): Promise<Project | undefined> {
    try {
      const [project] = await db.select().from(projects).where(eq(projects.id, id));
      return project || undefined;
    } catch (error) {
      console.error("Database error in getProject:", error);
      throw error;
    }
  }

  async createProject(project: InsertProject): Promise<Project> {
    try {
      const [newProject] = await db
        .insert(projects)
        .values(project)
        .returning();
      return newProject;
    } catch (error) {
      console.error("Database error in createProject:", error);
      throw error;
    }
  }

  async updateProject(id: number, project: Partial<InsertProject>): Promise<Project | undefined> {
    try {
      const [updatedProject] = await db
        .update(projects)
        .set({ ...project, updatedAt: new Date() })
        .where(eq(projects.id, id))
        .returning();
      return updatedProject || undefined;
    } catch (error) {
      console.error("Database error in updateProject:", error);
      throw error;
    }
  }

  async deleteProject(id: number): Promise<boolean> {
    try {
      const result = await db.delete(projects).where(eq(projects.id, id));
      return (result.rowCount || 0) > 0;
    } catch (error) {
      console.error("Database error in deleteProject:", error);
      throw error;
    }
  }

  async getAllPortfolioProjects(): Promise<PortfolioProject[]> {
    try {
      return await db.select().from(portfolioProjects).orderBy(desc(portfolioProjects.createdAt));
    } catch (error) {
      console.error("Database error in getAllPortfolioProjects:", error);
      throw error;
    }
  }

  async getPortfolioProject(id: number): Promise<PortfolioProject | undefined> {
    try {
      const [project] = await db.select().from(portfolioProjects).where(eq(portfolioProjects.id, id));
      return project || undefined;
    } catch (error) {
      console.error("Database error in getPortfolioProject:", error);
      throw error;
    }
  }

  async createPortfolioProject(project: InsertPortfolioProject): Promise<PortfolioProject> {
    try {
      const [newProject] = await db
        .insert(portfolioProjects)
        .values(project)
        .returning();
      return newProject;
    } catch (error) {
      console.error("Database error in createPortfolioProject:", error);
      throw error;
    }
  }

  async updatePortfolioProject(id: number, project: Partial<InsertPortfolioProject>): Promise<PortfolioProject | undefined> {
    try {
      const [updatedProject] = await db
        .update(portfolioProjects)
        .set({ ...project, updatedAt: new Date() })
        .where(eq(portfolioProjects.id, id))
        .returning();
      return updatedProject || undefined;
    } catch (error) {
      console.error("Database error in updatePortfolioProject:", error);
      throw error;
    }
  }

  async deletePortfolioProject(id: number): Promise<boolean> {
    try {
      const result = await db.delete(portfolioProjects).where(eq(portfolioProjects.id, id));
      return (result.rowCount || 0) > 0;
    } catch (error) {
      console.error("Database error in deletePortfolioProject:", error);
      throw error;
    }
  }
}

// Only use DatabaseStorage if we have a database connection
import { db } from './db';
export const storage = db ? new DatabaseStorage() : null;
