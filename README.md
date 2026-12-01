# Lupita Sanchez Portfolio

Personal portfolio showcasing software engineering projects, education, and experience.

**Stack:** React + Vite + TypeScript, Tailwind CSS, Vercel Serverless Functions, Drizzle ORM, PostgreSQL (Neon)

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

The site will be available at `http://localhost:5000`.

## Deploy to Vercel

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

### Manual Setup

1. **Connect your repository** to Vercel (GitHub, GitLab, or Bitbucket)

2. **Configure the project**:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build` (or leave default)
   - **Output Directory**: `dist/public` (or leave default - Vercel auto-detects)
   - **Install Command**: `npm install` (default)

3. **Set Environment Variables** in the Vercel dashboard (Settings → Environment Variables):
   ```
   DATABASE_URL=postgresql://user:password@host/database
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=your-gmail-app-password
   SESSION_SECRET=random-secret-string
   ```

   **Important**: 
   - `DATABASE_URL` is **required** for the site to work
   - `GMAIL_USER` and `GMAIL_APP_PASSWORD` are **optional** but needed for the contact form to send emails
   - `SESSION_SECRET` is needed for the admin CMS sessions

4. **Deploy**: Click "Deploy" and Vercel will build and deploy your site

### Database Setup

The site uses PostgreSQL via Neon. If starting with a fresh database:

1. Run migrations: `npm run db:push` (or use Drizzle Kit)
2. Optionally seed portfolio projects from `database-backup/portfolio-projects-seed.json`

### How it Works

- **Frontend**: Vite builds the React app to `dist/public`
- **API**: Serverless functions in `/api` handle backend logic
- **Database**: Neon Postgres with Drizzle ORM
- **Contact Form**: Uses nodemailer with Gmail SMTP (requires env vars)
- **Admin CMS**: Protected routes for managing portfolio content

The site works with an empty database (no projects will be shown), or you can seed it with example data.

## Development

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run check` - Run TypeScript checks
- `npm run db:push` - Push database schema changes

## Features

- Portfolio projects showcase
- Course projects from CSUMB
- Contact form with email notifications
- Admin CMS for content management
- Responsive design
- SEO-friendly

---

Built by Lupita Sanchez | [GitHub](https://github.com/lupsanchez) | [LinkedIn](https://www.linkedin.com/in/lupita-sanchez-590a7256)
