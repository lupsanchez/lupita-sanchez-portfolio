import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCourseSchema, insertProjectSchema, insertPortfolioProjectSchema } from "@shared/schema";
import { emailService, type ContactFormData } from "./emailService";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Course routes
  app.get("/api/courses", async (req, res) => {
    try {
      const courses = await storage.getAllCourses();
      res.json(courses);
    } catch (error) {
      console.error(`Error fetching courses: ${error}`);
      res.status(500).json({ error: "Failed to fetch courses" });
    }
  });

  app.get("/api/courses/:id", async (req, res) => {
    try {
      const course = await storage.getCourse(req.params.id);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      console.error(`Error fetching course: ${error}`);
      res.status(500).json({ error: "Failed to fetch course" });
    }
  });

  app.post("/api/courses", async (req, res) => {
    try {
      const courseData = insertCourseSchema.parse(req.body);
      const course = await storage.createCourse(courseData);
      res.status(201).json(course);
    } catch (error) {
      console.error(`Error creating course: ${error}`);
      res.status(400).json({ error: "Invalid course data" });
    }
  });

  app.put("/api/courses/:id", async (req, res) => {
    try {
      const courseData = insertCourseSchema.partial().parse(req.body);
      const course = await storage.updateCourse(req.params.id, courseData);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      console.error(`Error updating course: ${error}`);
      res.status(400).json({ error: "Invalid course data" });
    }
  });

  // Project routes
  app.get("/api/courses/:courseId/projects", async (req, res) => {
    try {
      const projects = await storage.getProjectsByCourse(req.params.courseId);
      res.json(projects);
    } catch (error) {
      console.error(`Error fetching projects: ${error}`);
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const projectData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(projectData);
      res.status(201).json(project);
    } catch (error) {
      console.error(`Error creating project: ${error}`);
      res.status(400).json({ error: "Invalid project data" });
    }
  });

  app.put("/api/projects/:id", async (req, res) => {
    try {
      const projectData = insertProjectSchema.partial().parse(req.body);
      const project = await storage.updateProject(parseInt(req.params.id), projectData);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error(`Error updating project: ${error}`);
      res.status(400).json({ error: "Invalid project data" });
    }
  });

  app.delete("/api/projects/:id", async (req, res) => {
    try {
      const success = await storage.deleteProject(parseInt(req.params.id));
      if (!success) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error(`Error deleting project: ${error}`);
      res.status(500).json({ error: "Failed to delete project" });
    }
  });

  // Contact form validation schema
  const contactFormSchema = z.object({
    name: z.string().min(1, "Name is required").max(100, "Name too long"),
    email: z.string().email("Invalid email address").max(100, "Email too long"),
    message: z.string().min(1, "Message is required").max(1000, "Message too long")
  });

  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const contactData = contactFormSchema.parse(req.body);
      await emailService.sendContactEmail(contactData);
      res.json({ success: true, message: "Email sent successfully" });
    } catch (error) {
      console.error(`Error sending contact email: ${error}`);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Invalid form data", 
          details: error.errors 
        });
      }
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  // Portfolio Projects routes
  app.get("/api/portfolio-projects", async (req, res) => {
    try {
      const projects = await storage.getAllPortfolioProjects();
      res.json(projects);
    } catch (error) {
      console.error(`Error fetching portfolio projects: ${error}`);
      res.status(500).json({ error: "Failed to fetch portfolio projects" });
    }
  });

  app.get("/api/portfolio-projects/:id", async (req, res) => {
    try {
      const project = await storage.getPortfolioProject(parseInt(req.params.id));
      if (!project) {
        return res.status(404).json({ error: "Portfolio project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error(`Error fetching portfolio project: ${error}`);
      res.status(500).json({ error: "Failed to fetch portfolio project" });
    }
  });

  app.post("/api/portfolio-projects", async (req, res) => {
    try {
      const projectData = insertPortfolioProjectSchema.parse(req.body);
      const project = await storage.createPortfolioProject(projectData);
      res.status(201).json(project);
    } catch (error) {
      console.error(`Error creating portfolio project: ${error}`);
      res.status(400).json({ error: "Invalid portfolio project data" });
    }
  });

  app.put("/api/portfolio-projects/:id", async (req, res) => {
    try {
      const projectData = insertPortfolioProjectSchema.partial().parse(req.body);
      const project = await storage.updatePortfolioProject(parseInt(req.params.id), projectData);
      if (!project) {
        return res.status(404).json({ error: "Portfolio project not found" });
      }
      res.json(project);
    } catch (error) {
      console.error(`Error updating portfolio project: ${error}`);
      res.status(400).json({ error: "Invalid portfolio project data" });
    }
  });

  app.delete("/api/portfolio-projects/:id", async (req, res) => {
    try {
      const success = await storage.deletePortfolioProject(parseInt(req.params.id));
      if (!success) {
        return res.status(404).json({ error: "Portfolio project not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error(`Error deleting portfolio project: ${error}`);
      res.status(500).json({ error: "Failed to delete portfolio project" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
