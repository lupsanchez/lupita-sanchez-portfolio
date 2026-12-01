import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../lib/storage';
import { staticPortfolioProjects } from '../../shared/staticData';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    try {
      if (process.env.DATABASE_URL) {
        const projects = await storage.getAllPortfolioProjects();
        return res.status(200).json(projects);
      }
      // No database, use static data
      return res.status(200).json(staticPortfolioProjects);
    } catch (error) {
      console.error(`Error fetching portfolio projects, using static data: ${error}`);
      return res.status(200).json(staticPortfolioProjects);
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
