"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
const storage_1 = require("../lib/storage");
const staticData_1 = require("../../shared/staticData");
async function handler(req, res) {
    if (req.method === 'GET') {
        try {
            if (storage_1.storage) {
                const projects = await storage_1.storage.getAllPortfolioProjects();
                return res.status(200).json(projects);
            }
            // No database, use static data
            return res.status(200).json(staticData_1.staticPortfolioProjects);
        }
        catch (error) {
            console.error(`Error fetching portfolio projects, using static data: ${error}`);
            return res.status(200).json(staticData_1.staticPortfolioProjects);
        }
    }
    return res.status(405).json({ error: 'Method not allowed' });
}
//# sourceMappingURL=index.js.map