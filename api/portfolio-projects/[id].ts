import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../lib/storage';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query;
  const projectId = parseInt(id as string);

  if (isNaN(projectId)) {
    return res.status(400).json({ error: 'Invalid project ID' });
  }

  if (req.method === 'GET') {
    try {
      const project = await storage.getPortfolioProject(projectId);
      if (!project) {
        return res.status(404).json({ error: "Portfolio project not found" });
      }
      return res.status(200).json(project);
    } catch (error) {
      console.error(`Error fetching portfolio project: ${error}`);
      return res.status(500).json({ error: "Failed to fetch portfolio project" });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
