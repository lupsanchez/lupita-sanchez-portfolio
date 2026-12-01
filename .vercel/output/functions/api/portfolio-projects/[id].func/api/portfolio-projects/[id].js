"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
const storage_1 = require("../lib/storage");
const staticData_1 = require("../../shared/staticData");
async function handler(req, res) {
    const { id } = req.query;
    const projectId = parseInt(id);
    if (isNaN(projectId)) {
        return res.status(400).json({ error: 'Invalid project ID' });
    }
    if (req.method === 'GET') {
        try {
            if (storage_1.storage) {
                const project = await storage_1.storage.getPortfolioProject(projectId);
                if (!project) {
                    // Try static data
                    const staticProject = staticData_1.staticPortfolioProjects.find(p => p.id === projectId);
                    if (!staticProject) {
                        return res.status(404).json({ error: "Portfolio project not found" });
                    }
                    return res.status(200).json(staticProject);
                }
                return res.status(200).json(project);
            }
            // No database, use static data
            const project = staticData_1.staticPortfolioProjects.find(p => p.id === projectId);
            if (!project) {
                return res.status(404).json({ error: "Portfolio project not found" });
            }
            return res.status(200).json(project);
        }
        catch (error) {
            console.error(`Error fetching portfolio project, using static data: ${error}`);
            const project = staticData_1.staticPortfolioProjects.find(p => p.id === projectId);
            if (!project) {
                return res.status(404).json({ error: "Portfolio project not found" });
            }
            return res.status(200).json(project);
        }
    }
    return res.status(405).json({ error: 'Method not allowed' });
}
//# sourceMappingURL=%5Bid%5D.js.map