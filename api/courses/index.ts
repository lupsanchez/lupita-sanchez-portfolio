import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../lib/storage';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    try {
      const courses = await storage.getAllCourses();
      return res.status(200).json(courses);
    } catch (error) {
      console.error(`Error fetching courses: ${error}`);
      return res.status(500).json({ error: "Failed to fetch courses" });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
