import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../lib/storage';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query;

  if (typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid course ID' });
  }

  if (req.method === 'GET') {
    try {
      const course = await storage.getCourse(id);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      return res.status(200).json(course);
    } catch (error) {
      console.error(`Error fetching course: ${error}`);
      return res.status(500).json({ error: "Failed to fetch course" });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
