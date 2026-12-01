"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
const storage_1 = require("../../lib/storage");
const staticData_1 = require("../../../shared/staticData");
async function handler(req, res) {
    const { id } = req.query;
    if (typeof id !== 'string') {
        return res.status(400).json({ error: 'Invalid course ID' });
    }
    if (req.method === 'GET') {
        try {
            if (storage_1.storage) {
                const course = await storage_1.storage.getCourse(id);
                if (!course) {
                    // Try static data
                    const staticCourse = staticData_1.staticCourses.find(c => c.id === id);
                    if (!staticCourse) {
                        return res.status(404).json({ error: "Course not found" });
                    }
                    return res.status(200).json(staticCourse);
                }
                return res.status(200).json(course);
            }
            // No database, use static data
            const course = staticData_1.staticCourses.find(c => c.id === id);
            if (!course) {
                return res.status(404).json({ error: "Course not found" });
            }
            return res.status(200).json(course);
        }
        catch (error) {
            console.error(`Error fetching course, using static data: ${error}`);
            const course = staticData_1.staticCourses.find(c => c.id === id);
            if (!course) {
                return res.status(404).json({ error: "Course not found" });
            }
            return res.status(200).json(course);
        }
    }
    return res.status(405).json({ error: 'Method not allowed' });
}
//# sourceMappingURL=index.js.map