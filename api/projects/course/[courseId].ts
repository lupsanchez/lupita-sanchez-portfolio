import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../../lib/storage';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { courseId } = req.query;

  if (typeof courseId !== 'string') {
    return res.status(400).json({ error: 'Invalid course ID' });
  }

  if (req.method === 'GET') {
    try {
      const projects = await storage.getProjectsByCourse(courseId);
      return res.status(200).json(projects);
    } catch (error) {
      console.error(`Error fetching projects: ${error}`);
      return res.status(500).json({ error: "Failed to fetch projects" });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
