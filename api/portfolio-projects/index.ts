import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../lib/storage';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    try {
      const projects = await storage.getAllPortfolioProjects();
      return res.status(200).json(projects);
    } catch (error) {
      console.error(`Error fetching portfolio projects: ${error}`);
      return res.status(500).json({ error: "Failed to fetch portfolio projects" });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
