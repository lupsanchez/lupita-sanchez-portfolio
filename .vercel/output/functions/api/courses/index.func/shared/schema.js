"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertPortfolioProjectSchema = exports.insertProjectSchema = exports.insertCourseSchema = exports.insertUserSchema = exports.portfolioProjects = exports.projects = exports.courses = exports.users = void 0;
const pg_core_1 = require("drizzle-orm/pg-core");
const drizzle_zod_1 = require("drizzle-zod");
exports.users = (0, pg_core_1.pgTable)("users", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    username: (0, pg_core_1.text)("username").notNull().unique(),
    password: (0, pg_core_1.text)("password").notNull(),
});
exports.courses = (0, pg_core_1.pgTable)("courses", {
    id: (0, pg_core_1.text)("id").primaryKey(), // e.g., "cst-300", "cst-338"
    title: (0, pg_core_1.text)("title").notNull(),
    credits: (0, pg_core_1.integer)("credits").notNull(),
    term: (0, pg_core_1.text)("term").notNull(),
    description: (0, pg_core_1.text)("description").notNull(),
    status: (0, pg_core_1.text)("status").notNull(), // "completed", "current", "upcoming"
    learningOutcomes: (0, pg_core_1.text)("learning_outcomes").array(),
    skills: (0, pg_core_1.text)("skills").array(),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)("updated_at").defaultNow(),
});
exports.projects = (0, pg_core_1.pgTable)("projects", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    courseId: (0, pg_core_1.text)("course_id").references(() => exports.courses.id).notNull(),
    name: (0, pg_core_1.text)("name").notNull(),
    description: (0, pg_core_1.text)("description").notNull(),
    technologies: (0, pg_core_1.text)("technologies").array(),
    videoUrl: (0, pg_core_1.text)("video_url"),
    githubUrl: (0, pg_core_1.text)("github_url"),
    demoUrl: (0, pg_core_1.text)("demo_url"),
    documentUrl: (0, pg_core_1.text)("document_url"),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)("updated_at").defaultNow(),
});
exports.portfolioProjects = (0, pg_core_1.pgTable)("portfolio_projects", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    title: (0, pg_core_1.text)("title").notNull(),
    description: (0, pg_core_1.text)("description").notNull(),
    technologies: (0, pg_core_1.text)("technologies").array(),
    githubUrl: (0, pg_core_1.text)("github_url"),
    demoUrl: (0, pg_core_1.text)("demo_url"),
    imageUrl: (0, pg_core_1.text)("image_url"),
    featured: (0, pg_core_1.boolean)("featured").default(false),
    category: (0, pg_core_1.text)("category"),
    status: (0, pg_core_1.text)("status").default("completed"),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)("updated_at").defaultNow(),
});
exports.insertUserSchema = (0, drizzle_zod_1.createInsertSchema)(exports.users).pick({
    username: true,
    password: true,
});
exports.insertCourseSchema = (0, drizzle_zod_1.createInsertSchema)(exports.courses).omit({
    createdAt: true,
    updatedAt: true,
});
exports.insertProjectSchema = (0, drizzle_zod_1.createInsertSchema)(exports.projects).omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
exports.insertPortfolioProjectSchema = (0, drizzle_zod_1.createInsertSchema)(exports.portfolioProjects).omit({
    id: true,
    createdAt: true,
    updatedAt: true,
});
//# sourceMappingURL=schema.js.map