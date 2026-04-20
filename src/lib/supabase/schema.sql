-- RUN THIS ENTIRE SCRIPT IN THE SUPABASE SQL EDITOR

-- 1. Create the tables
CREATE TABLE public.profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  tagline TEXT,
  bio TEXT,
  email TEXT,
  linkedin TEXT,
  github TEXT,
  avatar_url TEXT,
  resume_url TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('language', 'framework', 'tool', 'hardware')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  long_description TEXT,
  image_url TEXT,
  live_url TEXT,
  github_url TEXT,
  tech_stack TEXT[] DEFAULT '{}',
  is_featured BOOLEAN DEFAULT false,
  is_coming_soon BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE public.activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Turn ON Row Level Security (RLS) for all tables
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;

-- 3. Create RLS Policies

-- Public Read Access: Anyone on the internet can read these tables (so your portfolio handles visitors)
CREATE POLICY "Public Read Access Profile" ON public.profile FOR SELECT USING (true);
CREATE POLICY "Public Read Access Skills" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Public Read Access Projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public Read Access Activities" ON public.activities FOR SELECT USING (true);

-- Authenticated Write Access: ONLY logged-in Users (you) can insert, update, or delete
CREATE POLICY "Admin Write Access Profile" ON public.profile FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin Write Access Skills" ON public.skills FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin Write Access Projects" ON public.projects FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin Write Access Activities" ON public.activities FOR ALL USING (auth.role() = 'authenticated');

-- 4. Insert starter profile row
INSERT INTO public.profile (name, tagline, bio, email, linkedin, github)
VALUES (
  'Lakshit Choudhary',
  'ECE Undergrad @ NIT Jalandhar | Builder & Explorer',
  'First-year engineering student at NIT Jalandhar. Learning C++ and Data Structures & Algorithms, exploring the basics of AI & Machine Learning, and interested in web development.',
  'lakshitch.15@gmail.com',
  'https://www.linkedin.com/in/lakshit-choudhary-848057376',
  'https://github.com/LakshitCh'
);
