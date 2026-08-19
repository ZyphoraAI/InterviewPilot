-- ============================================================================
-- InterviewPilot AI - Production Supabase Database Schema
-- Compatible with PostgreSQL & Supabase Auth
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ----------------------------------------------------------------------------
-- 1. PROFILES TABLE (Extends Supabase auth.users)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    full_name TEXT DEFAULT '',
    avatar_url TEXT DEFAULT '',
    headline TEXT DEFAULT '',
    career_goal TEXT DEFAULT '',
    target_role TEXT DEFAULT '',
    target_companies TEXT[] DEFAULT '{}',
    experience_level TEXT DEFAULT 'Mid-Level',
    education TEXT DEFAULT '',
    skills TEXT[] DEFAULT '{}',
    bio TEXT DEFAULT '',
    location TEXT DEFAULT '',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. INTERVIEW SESSIONS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.interview_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    role TEXT NOT NULL,
    company TEXT DEFAULT 'General Tech',
    type TEXT NOT NULL DEFAULT 'Behavioral', -- Behavioral, Technical, System Design, HR, Case Study
    difficulty TEXT NOT NULL DEFAULT 'Intermediate', -- Beginner, Intermediate, Advanced, FAANG
    duration_minutes INTEGER DEFAULT 0,
    overall_score NUMERIC(5,2) DEFAULT 0.00,
    category_scores JSONB DEFAULT '[]'::jsonb, -- Array of { category, score, feedback }
    key_strengths TEXT[] DEFAULT '{}',
    areas_for_improvement TEXT[] DEFAULT '{}',
    summary_feedback TEXT DEFAULT '',
    question_count INTEGER DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'completed', -- completed, in_progress, scheduled
    completed_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 3. RESUME METADATA TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.resume_metadata (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    file_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_size_bytes BIGINT DEFAULT 0,
    extracted_skills TEXT[] DEFAULT '{}',
    experience_years NUMERIC(4,1) DEFAULT 0.0,
    ats_score NUMERIC(5,2) DEFAULT 0.00,
    summary TEXT DEFAULT '',
    recommended_roles TEXT[] DEFAULT '{}',
    missing_keywords TEXT[] DEFAULT '{}',
    uploaded_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 4. PRACTICE STATISTICS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.practice_statistics (
    user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    sessions_completed INTEGER DEFAULT 0,
    hours_practiced NUMERIC(6,2) DEFAULT 0.00,
    average_score NUMERIC(5,2) DEFAULT 0.00,
    current_streak_days INTEGER DEFAULT 0,
    best_streak_days INTEGER DEFAULT 0,
    total_questions_answered INTEGER DEFAULT 0,
    top_skills JSONB DEFAULT '[]'::jsonb, -- Array of { skill, mastery }
    weekly_activity JSONB DEFAULT '[]'::jsonb, -- Array of { day, minutes, score }
    last_practiced_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 5. ACHIEVEMENTS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.achievements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    achievement_key TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon_name TEXT DEFAULT 'Award',
    category TEXT DEFAULT 'Milestone', -- Milestone, Performance, Consistency
    progress INTEGER DEFAULT 0, -- 0 to 100
    unlocked_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, achievement_key)
);

-- ----------------------------------------------------------------------------
-- 6. USER SETTINGS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_settings (
    user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    theme TEXT DEFAULT 'dark',
    language TEXT DEFAULT 'en',
    email_digest BOOLEAN DEFAULT TRUE,
    session_reminders BOOLEAN DEFAULT TRUE,
    ai_feedback_alerts BOOLEAN DEFAULT TRUE,
    product_updates BOOLEAN DEFAULT FALSE,
    share_anonymous_data BOOLEAN DEFAULT FALSE,
    public_profile BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 7. PROGRESS LOGS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.progress_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    event_type TEXT NOT NULL, -- session_completed, milestone_reached, skill_improved
    metric_changed TEXT DEFAULT '',
    value_change NUMERIC(10,2) DEFAULT 0.00,
    details JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- INDEXES FOR PERFORMANCE
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_sessions_user_completed ON public.interview_sessions (user_id, completed_at DESC);
CREATE INDEX IF NOT EXISTS idx_resume_user ON public.resume_metadata (user_id);
CREATE INDEX IF NOT EXISTS idx_achievements_user ON public.achievements (user_id);
CREATE INDEX IF NOT EXISTS idx_progress_user_created ON public.progress_logs (user_id, created_at DESC);

-- ----------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.interview_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resume_metadata ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practice_statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress_logs ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Interview Sessions Policies
CREATE POLICY "Users can view own sessions" ON public.interview_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own sessions" ON public.interview_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own sessions" ON public.interview_sessions FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own sessions" ON public.interview_sessions FOR DELETE USING (auth.uid() = user_id);

-- Resume Metadata Policies
CREATE POLICY "Users can view own resume" ON public.resume_metadata FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own resume" ON public.resume_metadata FOR ALL USING (auth.uid() = user_id);

-- Practice Statistics Policies
CREATE POLICY "Users can view own stats" ON public.practice_statistics FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own stats" ON public.practice_statistics FOR ALL USING (auth.uid() = user_id);

-- Achievements Policies
CREATE POLICY "Users can view own achievements" ON public.achievements FOR SELECT USING (auth.uid() = user_id);

-- User Settings Policies
CREATE POLICY "Users can view own settings" ON public.user_settings FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own settings" ON public.user_settings FOR ALL USING (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- AUTOMATIC PROFILE CREATION TRIGGER
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', 'New Pilot'),
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', '')
  );

  INSERT INTO public.practice_statistics (user_id) VALUES (NEW.id);
  INSERT INTO public.user_settings (user_id) VALUES (NEW.id);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger execution on auth.users insert
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
