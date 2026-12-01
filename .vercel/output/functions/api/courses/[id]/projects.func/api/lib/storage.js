"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.storage = exports.DatabaseStorage = void 0;
const schema_1 = require("../../shared/schema");
const db_1 = require("./db");
const drizzle_orm_1 = require("drizzle-orm");
class DatabaseStorage {
    async getUser(id) {
        try {
            const [user] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.id, id));
            return user || undefined;
        }
        catch (error) {
            console.error("Database error in getUser:", error);
            throw error;
        }
    }
    async getUserByUsername(username) {
        try {
            const [user] = await db_1.db.select().from(schema_1.users).where((0, drizzle_orm_1.eq)(schema_1.users.username, username));
            return user || undefined;
        }
        catch (error) {
            console.error("Database error in getUserByUsername:", error);
            throw error;
        }
    }
    async createUser(insertUser) {
        try {
            const [user] = await db_1.db
                .insert(schema_1.users)
                .values(insertUser)
                .returning();
            return user;
        }
        catch (error) {
            console.error("Database error in createUser:", error);
            throw error;
        }
    }
    async getAllCourses() {
        try {
            return await db_1.db.select().from(schema_1.courses);
        }
        catch (error) {
            console.error("Database error in getAllCourses:", error);
            throw error;
        }
    }
    async getCourse(id) {
        try {
            const [course] = await db_1.db.select().from(schema_1.courses).where((0, drizzle_orm_1.eq)(schema_1.courses.id, id));
            return course || undefined;
        }
        catch (error) {
            console.error("Database error in getCourse:", error);
            throw error;
        }
    }
    async createCourse(course) {
        try {
            const [newCourse] = await db_1.db
                .insert(schema_1.courses)
                .values(course)
                .returning();
            return newCourse;
        }
        catch (error) {
            console.error("Database error in createCourse:", error);
            throw error;
        }
    }
    async updateCourse(id, course) {
        try {
            const [updatedCourse] = await db_1.db
                .update(schema_1.courses)
                .set({ ...course, updatedAt: new Date() })
                .where((0, drizzle_orm_1.eq)(schema_1.courses.id, id))
                .returning();
            return updatedCourse || undefined;
        }
        catch (error) {
            console.error("Database error in updateCourse:", error);
            throw error;
        }
    }
    async getProjectsByCourse(courseId) {
        try {
            return await db_1.db.select().from(schema_1.projects).where((0, drizzle_orm_1.eq)(schema_1.projects.courseId, courseId));
        }
        catch (error) {
            console.error("Database error in getProjectsByCourse:", error);
            throw error;
        }
    }
    async getProject(id) {
        try {
            const [project] = await db_1.db.select().from(schema_1.projects).where((0, drizzle_orm_1.eq)(schema_1.projects.id, id));
            return project || undefined;
        }
        catch (error) {
            console.error("Database error in getProject:", error);
            throw error;
        }
    }
    async createProject(project) {
        try {
            const [newProject] = await db_1.db
                .insert(schema_1.projects)
                .values(project)
                .returning();
            return newProject;
        }
        catch (error) {
            console.error("Database error in createProject:", error);
            throw error;
        }
    }
    async updateProject(id, project) {
        try {
            const [updatedProject] = await db_1.db
                .update(schema_1.projects)
                .set({ ...project, updatedAt: new Date() })
                .where((0, drizzle_orm_1.eq)(schema_1.projects.id, id))
                .returning();
            return updatedProject || undefined;
        }
        catch (error) {
            console.error("Database error in updateProject:", error);
            throw error;
        }
    }
    async deleteProject(id) {
        try {
            const result = await db_1.db.delete(schema_1.projects).where((0, drizzle_orm_1.eq)(schema_1.projects.id, id));
            return (result.rowCount || 0) > 0;
        }
        catch (error) {
            console.error("Database error in deleteProject:", error);
            throw error;
        }
    }
    async getAllPortfolioProjects() {
        try {
            return await db_1.db.select().from(schema_1.portfolioProjects).orderBy((0, drizzle_orm_1.desc)(schema_1.portfolioProjects.createdAt));
        }
        catch (error) {
            console.error("Database error in getAllPortfolioProjects:", error);
            throw error;
        }
    }
    async getPortfolioProject(id) {
        try {
            const [project] = await db_1.db.select().from(schema_1.portfolioProjects).where((0, drizzle_orm_1.eq)(schema_1.portfolioProjects.id, id));
            return project || undefined;
        }
        catch (error) {
            console.error("Database error in getPortfolioProject:", error);
            throw error;
        }
    }
    async createPortfolioProject(project) {
        try {
            const [newProject] = await db_1.db
                .insert(schema_1.portfolioProjects)
                .values(project)
                .returning();
            return newProject;
        }
        catch (error) {
            console.error("Database error in createPortfolioProject:", error);
            throw error;
        }
    }
    async updatePortfolioProject(id, project) {
        try {
            const [updatedProject] = await db_1.db
                .update(schema_1.portfolioProjects)
                .set({ ...project, updatedAt: new Date() })
                .where((0, drizzle_orm_1.eq)(schema_1.portfolioProjects.id, id))
                .returning();
            return updatedProject || undefined;
        }
        catch (error) {
            console.error("Database error in updatePortfolioProject:", error);
            throw error;
        }
    }
    async deletePortfolioProject(id) {
        try {
            const result = await db_1.db.delete(schema_1.portfolioProjects).where((0, drizzle_orm_1.eq)(schema_1.portfolioProjects.id, id));
            return (result.rowCount || 0) > 0;
        }
        catch (error) {
            console.error("Database error in deletePortfolioProject:", error);
            throw error;
        }
    }
}
exports.DatabaseStorage = DatabaseStorage;
exports.storage = db_1.db ? new DatabaseStorage() : null;
//# sourceMappingURL=storage.js.map