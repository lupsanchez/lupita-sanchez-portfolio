# Lupita Sanchez Portfolio - Replit.md

## Overview

This is a full-stack web application built as a portfolio showcase for Lupita Sanchez, a Computer Science student at CSUMB. The application displays academic coursework, projects, and contact information in a professional portfolio format. It features both a public-facing portfolio and an admin panel for content management.

## User Preferences

Preferred communication style: Simple, everyday language.

## Email / Contact Form

- Contact form uses **nodemailer** with **Gmail SMTP** for email delivery
- Requires two secrets to be set: `GMAIL_USER` (e.g. lupitaaimee@gmail.com) and `GMAIL_APP_PASSWORD` (Gmail App Password, not regular password)
- Without these secrets, form submissions are logged to console only
- Do NOT use SendGrid or Resend — user dismissed those integrations
- Gmail App Password instructions: Google Account → Security → 2-Step Verification → App passwords

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI components with shadcn/ui styling
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API with JSON responses
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Session Management**: Connect-pg-simple for PostgreSQL session store

### Database Architecture
- **Primary Database**: PostgreSQL via Neon (serverless)
- **Schema Management**: Drizzle Kit for migrations and schema generation
- **Backup Strategy**: JSON backup files with automatic recovery system
- **Connection Pooling**: Neon serverless connection pool with retry logic

## Key Components

### Database Schema
- **Users Table**: Authentication and admin access
- **Courses Table**: Academic course information with learning outcomes and skills
- **Projects Table**: Course-related projects with multimedia links and documentation

### API Endpoints
- **GET /api/courses**: Retrieve all courses
- **GET /api/courses/:id**: Get specific course details
- **POST /api/courses**: Create new course (admin only)
- **PUT /api/courses/:id**: Update course (admin only)
- **GET /api/courses/:id/projects**: Get projects for a course
- **POST/PUT/DELETE /api/projects**: Project CRUD operations (admin only)

### Frontend Components
- **Portfolio Component**: Main public-facing interface with tabbed navigation
- **CourseDetail Component**: Individual course pages with project listings
- **AdminPanel Component**: Content management interface for courses and projects
- **DataRecovery Component**: Backup and restore functionality

## Data Flow

1. **Public Portfolio Flow**:
   - User visits portfolio → Hero section displayed
   - Navigation through tabs (About, Courses, Contact)
   - Course selection → CourseDetail page with associated projects
   - All data fetched via TanStack Query from REST API

2. **Admin Management Flow**:
   - Admin accesses /admin → AdminPanel interface
   - Form submissions → API endpoints → Database updates
   - Real-time UI updates via query invalidation
   - Bulk import/export functionality for data recovery

3. **Database Connection Flow**:
   - Application starts → Database connection attempt
   - If connection fails → Fallback to recovery mode
   - Automatic retry logic with exponential backoff
   - Database health checks and reconnection attempts

## External Dependencies

### Database Services
- **Neon PostgreSQL**: Primary database hosting with serverless architecture
- **Connection Pooling**: @neondatabase/serverless for optimized connections

### UI Framework
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first styling framework
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Fast build tool with HMR and optimized bundling
- **TypeScript**: Type safety across frontend and backend
- **ESLint/Prettier**: Code quality and formatting

### Authentication & Security
- **Session Storage**: PostgreSQL-based session management
- **Environment Variables**: Secure configuration management
- **CORS**: Cross-origin resource sharing configuration

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with Express backend
- **Hot Module Replacement**: Real-time code updates
- **Database**: Direct connection to Neon PostgreSQL

### Production Build
- **Frontend**: Vite build to static assets in dist/public
- **Backend**: ESBuild compilation to dist/index.js
- **Database**: Production Neon PostgreSQL with connection pooling

### Database Management
- **Migrations**: Drizzle Kit for schema changes
- **Backup System**: JSON export/import functionality
- **Recovery**: Automatic fallback and manual restoration tools
- **Health Monitoring**: Connection retry logic and error handling

### Key Architectural Decisions

1. **Monorepo Structure**: Shared TypeScript types between frontend and backend for consistency
2. **Database Resilience**: Multiple recovery mechanisms including JSON backups and automatic retry
3. **Type Safety**: End-to-end TypeScript with Zod validation for runtime safety
4. **Performance**: TanStack Query for efficient data fetching and caching
5. **Accessibility**: Radix UI components for WCAG compliance
6. **Developer Experience**: Vite for fast development with comprehensive TypeScript support

The application prioritizes reliability, type safety, and user experience while maintaining a clean separation of concerns between the portfolio presentation layer and content management system.