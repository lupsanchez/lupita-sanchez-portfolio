-- Migration: Add summary column to portfolio_projects table
-- Creates table if it doesn't exist, adds summary column if missing

-- Create portfolio_projects table if it doesn't exist
CREATE TABLE IF NOT EXISTS portfolio_projects (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  technologies TEXT[],
  github_url TEXT,
  demo_url TEXT,
  image_url TEXT,
  featured BOOLEAN DEFAULT false,
  category TEXT,
  status TEXT DEFAULT 'completed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add summary column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'portfolio_projects' 
    AND column_name = 'summary'
  ) THEN
    ALTER TABLE portfolio_projects ADD COLUMN summary TEXT;
  END IF;
END $$;
