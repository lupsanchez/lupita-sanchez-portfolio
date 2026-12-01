import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../lib/storage';
import { staticCourses } from '../../shared/staticData';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query;

  if (typeof id !== 'string') {
    return res.status(400).json({ error: 'Invalid course ID' });
  }

  if (req.method === 'GET') {
    try {
      if (process.env.DATABASE_URL) {
        const course = await storage.getCourse(id);
        if (!course) {
          // Try static data
          const staticCourse = staticCourses.find(c => c.id === id);
          if (!staticCourse) {
            return res.status(404).json({ error: "Course not found" });
          }
          return res.status(200).json(staticCourse);
        }
        return res.status(200).json(course);
      }
      // No database, use static data
      const course = staticCourses.find(c => c.id === id);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      return res.status(200).json(course);
    } catch (error) {
      console.error(`Error fetching course, using static data: ${error}`);
      const course = staticCourses.find(c => c.id === id);
      if (!course) {
        return res.status(404).json({ error: "Course not found" });
      }
      return res.status(200).json(course);
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
