"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
const storage_1 = require("../lib/storage");
const staticData_1 = require("../../shared/staticData");
async function handler(req, res) {
    if (req.method === 'GET') {
        try {
            // Try database first if available
            if (storage_1.storage) {
                const courses = await storage_1.storage.getAllCourses();
                return res.status(200).json(courses);
            }
            // No database, use static data
            return res.status(200).json(staticData_1.staticCourses);
        }
        catch (error) {
            console.error(`Error fetching courses, using static data: ${error}`);
            // On error, return static data instead of 500
            return res.status(200).json(staticData_1.staticCourses);
        }
    }
    return res.status(405).json({ error: 'Method not allowed' });
}
//# sourceMappingURL=index.js.map