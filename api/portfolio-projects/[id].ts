import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../lib/storage';
import { staticPortfolioProjects } from '../../shared/staticData';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query;
  const projectId = parseInt(id as string);

  if (isNaN(projectId)) {
    return res.status(400).json({ error: 'Invalid project ID' });
  }

  if (req.method === 'GET') {
    try {
      if (process.env.DATABASE_URL) {
        const project = await storage.getPortfolioProject(projectId);
        if (!project) {
          // Try static data
          const staticProject = staticPortfolioProjects.find(p => p.id === projectId);
          if (!staticProject) {
            return res.status(404).json({ error: "Portfolio project not found" });
          }
          return res.status(200).json(staticProject);
        }
        return res.status(200).json(project);
      }
      // No database, use static data
      const project = staticPortfolioProjects.find(p => p.id === projectId);
      if (!project) {
        return res.status(404).json({ error: "Portfolio project not found" });
      }
      return res.status(200).json(project);
    } catch (error) {
      console.error(`Error fetching portfolio project, using static data: ${error}`);
      const project = staticPortfolioProjects.find(p => p.id === projectId);
      if (!project) {
        return res.status(404).json({ error: "Portfolio project not found" });
      }
      return res.status(200).json(project);
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
