-- 1. Rename the old meal_plan enum and recreate it with breakfast support
ALTER TYPE public.meal_plan RENAME TO meal_plan_old;
CREATE TYPE public.meal_plan AS ENUM ('breakfast', 'lunch', 'dinner', 'both', 'breakfast_lunch', 'breakfast_dinner', 'all');
ALTER TABLE public.members ALTER COLUMN meal_plan DROP DEFAULT;
ALTER TABLE public.members ALTER COLUMN meal_plan TYPE public.meal_plan USING meal_plan::text::public.meal_plan;
ALTER TABLE public.members ALTER COLUMN meal_plan SET DEFAULT 'both'::public.meal_plan;
DROP TYPE public.meal_plan_old;

-- 2. Add breakfast_status column to the attendance table
ALTER TABLE public.attendance ADD COLUMN IF NOT EXISTS breakfast_status public.attendance_status NOT NULL DEFAULT 'not_marked';

-- 3. Create the bills table to track monthly payments
CREATE TABLE IF NOT EXISTS public.bills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  month VARCHAR(7) NOT NULL, -- Format: YYYY-MM (e.g. "2026-06")
  breakfast_days INT NOT NULL DEFAULT 0,
  lunch_days INT NOT NULL DEFAULT 0,
  dinner_days INT NOT NULL DEFAULT 0,
  breakfast_rate NUMERIC NOT NULL DEFAULT 0,
  lunch_rate NUMERIC NOT NULL DEFAULT 0,
  dinner_rate NUMERIC NOT NULL DEFAULT 0,
  total_amount NUMERIC NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'unpaid', -- 'unpaid', 'paid'
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(member_id, month)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.bills TO anon, authenticated;
GRANT ALL ON public.bills TO service_role;
ALTER TABLE public.bills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public access to bills" ON public.bills FOR ALL USING (true) WITH CHECK (true);
