import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../lib/storage';
import { staticCourses } from '../../shared/staticData';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    try {
      // Try database first if available
      if (storage) {
        const courses = await storage.getAllCourses();
        return res.status(200).json(courses);
      }
      // No database, use static data
      return res.status(200).json(staticCourses);
    } catch (error) {
      console.error(`Error fetching courses, using static data: ${error}`);
      // On error, return static data instead of 500
      return res.status(200).json(staticCourses);
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
