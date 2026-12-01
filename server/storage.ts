import { users, courses, projects, portfolioProjects, type User, type InsertUser, type Course, type InsertCourse, type Project, type InsertProject, type PortfolioProject, type InsertPortfolioProject } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Course methods
  getAllCourses(): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  updateCourse(id: string, course: Partial<InsertCourse>): Promise<Course | undefined>;
  
  // Project methods
  getProjectsByCourse(courseId: string): Promise<Project[]>;
  getProject(id: number): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: number, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: number): Promise<boolean>;
  
  // Portfolio Project methods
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

  // Portfolio Project methods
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

// In-memory storage implementation
export class MemoryStorage implements IStorage {
  private users: User[] = [];
  private courses: Course[] = [];
  private projects: Project[] = [];
  private nextUserId = 1;
  private nextProjectId = 1;

  async getUser(id: number): Promise<User | undefined> {
    return this.users.find(user => user.id === id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return this.users.find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      id: this.nextUserId++,
      ...insertUser,
    };
    this.users.push(user);
    return user;
  }

  async getAllCourses(): Promise<Course[]> {
    return [...this.courses];
  }

  async getCourse(id: string): Promise<Course | undefined> {
    return this.courses.find(course => course.id === id);
  }

  async createCourse(course: InsertCourse): Promise<Course> {
    const newCourse: Course = {
      id: course.id,
      title: course.title,
      credits: course.credits,
      term: course.term,
      description: course.description,
      status: course.status,
      learningOutcomes: course.learningOutcomes || null,
      skills: course.skills || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.courses.push(newCourse);
    return newCourse;
  }

  async updateCourse(id: string, course: Partial<InsertCourse>): Promise<Course | undefined> {
    const index = this.courses.findIndex(c => c.id === id);
    if (index === -1) return undefined;
    
    this.courses[index] = {
      ...this.courses[index],
      ...course,
      updatedAt: new Date(),
    };
    return this.courses[index];
  }

  async getProjectsByCourse(courseId: string): Promise<Project[]> {
    return this.projects.filter(project => project.courseId === courseId);
  }

  async getProject(id: number): Promise<Project | undefined> {
    return this.projects.find(project => project.id === id);
  }

  async createProject(project: InsertProject): Promise<Project> {
    const newProject: Project = {
      id: this.nextProjectId++,
      courseId: project.courseId,
      name: project.name,
      description: project.description,
      technologies: project.technologies || null,
      videoUrl: project.videoUrl || null,
      githubUrl: project.githubUrl || null,
      demoUrl: project.demoUrl || null,
      documentUrl: project.documentUrl || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.projects.push(newProject);
    return newProject;
  }

  async updateProject(id: number, project: Partial<InsertProject>): Promise<Project | undefined> {
    const index = this.projects.findIndex(p => p.id === id);
    if (index === -1) return undefined;
    
    this.projects[index] = {
      ...this.projects[index],
      ...project,
      updatedAt: new Date(),
    };
    return this.projects[index];
  }

  async deleteProject(id: number): Promise<boolean> {
    const index = this.projects.findIndex(p => p.id === id);
    if (index === -1) return false;
    
    this.projects.splice(index, 1);
    return true;
  }

  // Portfolio Project methods
  private portfolioProjects: PortfolioProject[] = [];
  private nextPortfolioProjectId = 1;

  async getAllPortfolioProjects(): Promise<PortfolioProject[]> {
    return [...this.portfolioProjects].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getPortfolioProject(id: number): Promise<PortfolioProject | undefined> {
    return this.portfolioProjects.find(project => project.id === id);
  }

  async createPortfolioProject(project: InsertPortfolioProject): Promise<PortfolioProject> {
    const newProject: PortfolioProject = {
      id: this.nextPortfolioProjectId++,
      title: project.title,
      description: project.description,
      technologies: project.technologies || null,
      githubUrl: project.githubUrl || null,
      demoUrl: project.demoUrl || null,
      imageUrl: project.imageUrl || null,
      featured: project.featured || false,
      category: project.category || null,
      status: project.status || "completed",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.portfolioProjects.push(newProject);
    return newProject;
  }

  async updatePortfolioProject(id: number, project: Partial<InsertPortfolioProject>): Promise<PortfolioProject | undefined> {
    const index = this.portfolioProjects.findIndex(p => p.id === id);
    if (index === -1) return undefined;
    
    this.portfolioProjects[index] = {
      ...this.portfolioProjects[index],
      ...project,
      updatedAt: new Date(),
    };
    return this.portfolioProjects[index];
  }

  async deletePortfolioProject(id: number): Promise<boolean> {
    const index = this.portfolioProjects.findIndex(p => p.id === id);
    if (index === -1) return false;
    
    this.portfolioProjects.splice(index, 1);
    return true;
  }
}

// Database connectivity restored - using your actual data
export const storage = new DatabaseStorage();
