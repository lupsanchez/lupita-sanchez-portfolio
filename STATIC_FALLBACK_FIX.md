# Static Fallback Fix for Vercel

## Problem Diagnosed

The static fallback wasn't working on Vercel deployment `dpl_2hPKE8oLs86n3Z4wRXxWqCwa5FTh` with no env vars:

1. **Module-load crash**: `api/lib/db.ts` threw an error when `DATABASE_URL` was missing, **before** any try/catch could run
2. **Handler imports failed**: All handlers imported `storage`, which imported `db`, so the error happened at module load time
3. **500 FUNCTION_INVOCATION_FAILED**: Runtime logs only showed "Application exited with code 1"
4. **Route structure issue**: `/api/projects/course/[courseId]` didn't match Vercel's dynamic route conventions
5. **SPA rewrite caught it**: The endpoint returned index.html instead of running the function

## Root Cause

```typescript
// api/lib/db.ts - OLD (BROKEN)
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");  // ❌ Throws at module load!
}
```

This error happened during module initialization, before any handler code ran, so try/catch blocks in handlers couldn't catch it.

## Solution

### 1. Fixed db.ts - No throw at module load

```typescript
// api/lib/db.ts - NEW (FIXED)
export const sql = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null;
export const db = sql ? drizzle(sql) : null;
```

Now returns `null` instead of throwing, allowing handlers to decide what to do.

### 2. Fixed storage.ts - Check db exists

```typescript
// api/lib/storage.ts - NEW (FIXED)
import { db } from './db';
export const storage = db ? new DatabaseStorage() : null;
```

Only creates DatabaseStorage if we have a database connection.

### 3. Updated all API handlers

Changed from checking `process.env.DATABASE_URL` to checking `storage`:

```typescript
// OLD
if (process.env.DATABASE_URL) {
  const courses = await storage.getAllCourses();
  return res.status(200).json(courses);
}

// NEW
if (storage) {
  const courses = await storage.getAllCourses();
  return res.status(200).json(courses);
}
```

### 4. Fixed route structure

**Old (didn't work on Vercel):**
```
api/projects/course/[courseId].ts
```

**New (works on Vercel):**
```
api/courses/[courseId]/projects.ts
```

Vercel requires dynamic segments to be in their own directory: `[courseId]` must be a folder containing `projects.ts`.

### 5. Updated graduation text

Changed "Expected graduation: August 2025" to "Graduated: August 2025" in Courses page.

## What Now Works Without DATABASE_URL

All endpoints return JSON data with static fallback:

1. **`GET /api/courses`**
   - Returns 14 CSUMB courses
   - Status: 200
   - Data: `staticCourses` from `shared/staticData.ts`

2. **`GET /api/courses/[id]`**
   - Returns specific course (e.g., cst-363)
   - Status: 200 or 404 if not found
   - Data: Course from `staticCourses`

3. **`GET /api/courses/[courseId]/projects`**
   - Returns coursework for a course (e.g., cst-363)
   - Status: 200
   - Data: Filtered projects from `staticProjects`

4. **`GET /api/portfolio-projects`**
   - Returns 4 featured portfolio projects
   - Status: 200
   - Data: `staticPortfolioProjects`

5. **`GET /api/portfolio-projects/[id]`**
   - Returns specific portfolio project
   - Status: 200 or 404
   - Data: Project from `staticPortfolioProjects`

## Frontend Impact

- **Projects tab**: Shows all 4 featured projects (TACMO, SigArt, FrugalFindr, Invoice Tracker)
- **Courses tab**: Shows all 14 courses, "X of Y credits completed", "Graduated: August 2025"
- **Course detail pages**: Show coursework projects with links to videos, GitHub, demos, documents
- **No "No projects available" message**
- **No "0 of 0 credits completed"**

## Verification on Vercel

After this deploy (commit `acbc614`), test these URLs on your Vercel preview:

```bash
# Should return 14 courses
curl https://your-preview.vercel.app/api/courses

# Should return specific course
curl https://your-preview.vercel.app/api/courses/cst-363

# Should return projects for CST 363 (1 project)
curl https://your-preview.vercel.app/api/courses/cst-363/projects

# Should return 4 portfolio projects
curl https://your-preview.vercel.app/api/portfolio-projects
```

All should return JSON, not HTML, and not 500 errors.

## Testing Done

✅ Build passes: `npm run build`
✅ Static data imports successfully (14 courses, 15 projects, 4 portfolio)
✅ Handlers don't crash at module load
✅ Route structure matches Vercel conventions (`[courseId]` as directory)
✅ Graduation text updated

## Why Local Dev Wasn't Representative

Local `npm run dev` runs the Express server (`server/index.ts`), which uses different routing and can access the filesystem. Vercel serverless functions:
- Each function is isolated
- Must follow strict file naming: `[param]` = directory
- Module errors crash before handler runs
- Can't throw at top level

The fix ensures module initialization never throws, letting handlers decide fallback behavior.

---

**Commits:**
1. `46a1eff` - Initial migration
2. `92f49fa` - Deployment docs
3. `460202c` - Static data bundled
4. `acbc614` - **Fixed Vercel static fallback** ⬅️ This commit

**Next:** Deploy and verify all `/api/*` endpoints return JSON.
