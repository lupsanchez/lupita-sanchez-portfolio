import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../../lib/storage';
import { staticProjects } from '../../../shared/staticData';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { courseId } = req.query;

  if (typeof courseId !== 'string') {
    return res.status(400).json({ error: 'Invalid course ID' });
  }

  if (req.method === 'GET') {
    try {
      if (process.env.DATABASE_URL) {
        const projects = await storage.getProjectsByCourse(courseId);
        return res.status(200).json(projects);
      }
      // No database, use static data
      const projects = staticProjects.filter(p => p.courseId === courseId);
      return res.status(200).json(projects);
    } catch (error) {
      console.error(`Error fetching projects, using static data: ${error}`);
      const projects = staticProjects.filter(p => p.courseId === courseId);
      return res.status(200).json(projects);
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
