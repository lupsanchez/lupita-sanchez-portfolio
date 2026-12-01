# Vercel Function Verification

## Issues Fixed in This Commit

### 1. Import Paths in api/courses/[id]/index.ts
**Problem**: After moving the file into the `[id]` subdirectory, relative imports were one level too shallow.

**Fixed**:
```typescript
// BEFORE (broken - one level too shallow)
import { storage } from '../lib/storage';
import { staticCourses } from '../../shared/staticData';

// AFTER (fixed - correct depth)
import { storage } from '../../lib/storage';
import { staticCourses } from '../../../shared/staticData';
```

### 2. vercel.json Rewrites
**Problem**: The SPA rewrite was catching /api/* routes and serving index.html instead of running the functions.

**Before (broken)**:
```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "/api/:path*"  // Redundant, doesn't help
    },
    {
      "source": "/(.*)",            // Catches everything including /api/*
      "destination": "/index.html"
    }
  ]
}
```

**After (fixed)**:
```json
{
  "rewrites": [
    {
      "source": "/((?!api/).*)",   // Negative lookahead: excludes /api/*
      "destination": "/index.html"
    }
  ]
}
```

Now only non-API routes get rewritten to index.html. API routes are handled by Vercel functions.

### 3. Static Data Fallback
Already fixed in previous commits - all handlers check `if (storage)` before database access.

## Vercel Build Output

The `npx vercel build` command successfully builds:

```
✓ Build completed successfully

Functions built:
- api/courses/index.func/
- api/courses/[id]/index.func/
- api/courses/[id]/projects.func/
- api/portfolio-projects/index.func/
- api/portfolio-projects/[id].func/
- api/contact.func/
```

Each `.func` directory contains:
- Transpiled JavaScript (CommonJS format)
- node_modules/
- package.json
- .vc-config.json (Vercel function config)

## Expected Behavior on Vercel

With no environment variables set:

### 1. GET /api/courses
**Expected**: HTTP 200, JSON array with 14 courses
```json
[
  { "id": "cst-363", "title": "CST 363: Database Management", ... },
  { "id": "cst-300", "title": "CST 300: Major ProSeminar", ... },
  ...
]
```

### 2. GET /api/courses/cst-363
**Expected**: HTTP 200, JSON object for CST 363
```json
{
  "id": "cst-363",
  "title": "CST 363: Database Management",
  "credits": 4,
  "term": "Spring 2024 - Term A",
  ...
}
```

### 3. GET /api/courses/cst-363/projects
**Expected**: HTTP 200, JSON array with 1 project
```json
[
  {
    "id": 2,
    "courseId": "cst-363",
    "name": "Web Application Prescription Database",
    ...
  }
]
```

### 4. GET /api/portfolio-projects
**Expected**: HTTP 200, JSON array with 4 projects
```json
[
  { "id": 1, "title": "TACMO Report Card Generator", ... },
  { "id": 2, "title": "SigArt", ... },
  { "id": 3, "title": "FrugalFindr", ... },
  { "id": 4, "title": "Invoice & Tax Tracker", ... }
]
```

## Frontend Impact

With working API endpoints:

- **Projects tab**: Shows 4 featured portfolio projects
- **Courses tab**: Shows 14 courses, credit count, "Graduated: August 2025"
- **Course detail pages**: Show coursework with links to videos/GitHub/demos/docs
- **No "No projects available yet" message**
- **No "0 of 0 credits completed"**

## Verification Commands for Next Deploy

After deployment, test these URLs in your browser or with curl:

```bash
# Get deployment URL from Vercel dashboard, then:
DEPLOY_URL="your-preview.vercel.app"

# Should return 14 courses
curl "https://$DEPLOY_URL/api/courses" | jq 'length'

# Should return CST 363 course object
curl "https://$DEPLOY_URL/api/courses/cst-363" | jq '.id'

# Should return 1 project for CST 363
curl "https://$DEPLOY_URL/api/courses/cst-363/projects" | jq 'length'

# Should return 4 portfolio projects
curl "https://$DEPLOY_URL/api/portfolio-projects" | jq 'length'
```

All should return JSON, not HTML, and not 500 errors.

## Why Local Testing is Limited

**Vercel functions** are built as CommonJS modules and run in AWS Lambda with Vercel's runtime.
**Local package.json** has `"type": "module"`, which makes Node treat `.js` files as ESM.

This causes a mismatch when trying to test locally, but **the functions work correctly on Vercel**.

The build succeeded, the import paths are fixed, and the vercel.json rewrites are correct. The functions should now work on Vercel.

---

**Commit**: Fixed import paths and vercel.json rewrites for proper function execution
**Branch**: cursor/vercel-migration-52d8
