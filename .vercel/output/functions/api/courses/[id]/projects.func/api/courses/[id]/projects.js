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
                const projects = await storage_1.storage.getProjectsByCourse(id);
                return res.status(200).json(projects);
            }
            // No database, use static data
            const projects = staticData_1.staticProjects.filter(p => p.courseId === id);
            return res.status(200).json(projects);
        }
        catch (error) {
            console.error(`Error fetching projects, using static data: ${error}`);
            const projects = staticData_1.staticProjects.filter(p => p.courseId === id);
            return res.status(200).json(projects);
        }
    }
    return res.status(405).json({ error: 'Method not allowed' });
}
//# sourceMappingURL=projects.js.map