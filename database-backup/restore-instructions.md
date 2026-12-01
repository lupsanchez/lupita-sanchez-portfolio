# Database Restoration Instructions

## Quick Restore Process

If your database becomes inaccessible again, follow these steps:

### Option 1: Admin Panel Bulk Import
1. Visit `/admin` in your application
2. Go to the "Data Recovery" tab
3. Use the bulk import feature with these files:
   - `courses-backup.json` - Import all courses
   - `projects-backup.json` - Import all projects

### Option 2: Direct Database Restore
If you have database access through DBeaver or another SQL client:

```sql
-- First ensure tables exist
-- Then insert data using the JSON files as reference

-- For courses table:
INSERT INTO courses (id, title, credits, term, description, status, learning_outcomes, skills)
VALUES (...);  -- Use data from courses-backup.json

-- For projects table:
INSERT INTO projects (course_id, name, description, technologies, video_url, github_url, demo_url, document_url)
VALUES (...);  -- Use data from projects-backup.json
```

### Option 3: Automatic Recovery
The application includes automatic database recovery that will attempt to:
1. Reconnect to your PostgreSQL database
2. Create missing tables if needed
3. Fall back to memory storage if database is unavailable

## Backup Details
- **Courses**: 14 total courses spanning from Spring 2021 to Summer 2025
- **Projects**: 14 projects across multiple courses with links to demos, GitHub repos, and documentation
- **Last Updated**: June 20, 2025

## Data Integrity
All backup files contain your authentic course and project data with:
- Complete course descriptions and learning outcomes
- All project links (GitHub, Google Drive, Figma, etc.)
- Technology stacks and skills gained
- Academic timeline and course status

Your data is now permanently secured in this project repository.