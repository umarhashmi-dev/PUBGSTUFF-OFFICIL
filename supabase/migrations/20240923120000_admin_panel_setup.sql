-- Create profiles table to store public user data
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  billing_address TEXT,
  billing_phone TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function when a new user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create reports table
CREATE TABLE IF NOT EXISTS public.reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    subject TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT DEFAULT 'New' CHECK (status IN ('New', 'In Progress', 'Resolved')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create suggestions table
CREATE TABLE IF NOT EXISTS public.suggestions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    details TEXT NOT NULL,
    status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Under Review', 'Implemented')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- RLS for reports
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated users to insert reports" ON public.reports FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Allow service_role to manage all reports" ON public.reports FOR ALL USING (true);

-- RLS for suggestions
ALTER TABLE public.suggestions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow authenticated users to insert suggestions" ON public.suggestions FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Allow service_role to manage all suggestions" ON public.suggestions FOR ALL USING (true);


-- Function to get reports with user details
CREATE OR REPLACE FUNCTION get_reports_with_user_details()
RETURNS TABLE (
    id UUID,
    subject TEXT,
    description TEXT,
    created_at TIMESTAMPTZ,
    status TEXT,
    user_id UUID,
    user_full_name TEXT,
    user_email TEXT,
    user_avatar_url TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        r.id,
        r.subject,
        r.description,
        r.created_at,
        r.status,
        r.user_id,
        p.full_name,
        u.email,
        p.avatar_url
    FROM
        public.reports AS r
    JOIN
        auth.users AS u ON r.user_id = u.id
    LEFT JOIN
        public.profiles AS p ON r.user_id = p.id
    ORDER BY
        r.created_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get suggestions with user details
CREATE OR REPLACE FUNCTION get_suggestions_with_user_details()
RETURNS TABLE (
    id UUID,
    title TEXT,
    details TEXT,
    created_at TIMESTAMPTZ,
    status TEXT,
    user_id UUID,
    user_full_name TEXT,
    user_email TEXT,
    user_avatar_url TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        s.id,
        s.title,
        s.details,
        s.created_at,
        s.status,
        s.user_id,
        p.full_name,
        u.email,
        p.avatar_url
    FROM
        public.suggestions AS s
    JOIN
        auth.users AS u ON s.user_id = u.id
    LEFT JOIN
        public.profiles AS p ON s.user_id = p.id
    ORDER BY
        s.created_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permissions on functions
GRANT EXECUTE ON FUNCTION get_reports_with_user_details() TO authenticated;
GRANT EXECUTE ON FUNCTION get_suggestions_with_user_details() TO authenticated;
GRANT EXECUTE ON FUNCTION get_reports_with_user_details() TO service_role;
GRANT EXECUTE ON FUNCTION get_suggestions_with_user_details() TO service_role;
