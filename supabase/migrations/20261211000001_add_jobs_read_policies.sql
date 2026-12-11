-- Migration: 005_add_jobs_read_policies.sql
-- Description: Enable RLS and allow public/authenticated read access to jobs and job_required_skills

ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_required_skills ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read access to jobs" ON public.jobs;
CREATE POLICY "Allow public read access to jobs"
    ON public.jobs
    FOR SELECT
    TO anon, authenticated
    USING (true);

DROP POLICY IF EXISTS "Allow public read access to job_required_skills" ON public.job_required_skills;
CREATE POLICY "Allow public read access to job_required_skills"
    ON public.job_required_skills
    FOR SELECT
    TO anon, authenticated
    USING (true);