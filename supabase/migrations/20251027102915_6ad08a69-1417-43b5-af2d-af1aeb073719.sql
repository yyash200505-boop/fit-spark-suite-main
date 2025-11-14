-- Create profiles table for user information
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  membership_id UUID,
  joined_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trainers table
CREATE TABLE public.trainers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  specialty TEXT NOT NULL,
  bio TEXT NOT NULL,
  photo_url TEXT,
  certifications TEXT,
  experience_years INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create membership plans table
CREATE TABLE public.memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  duration TEXT NOT NULL,
  features TEXT[] NOT NULL,
  is_popular BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create classes table
CREATE TABLE public.classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  trainer_id UUID REFERENCES public.trainers(id) ON DELETE SET NULL,
  day TEXT NOT NULL,
  time TEXT NOT NULL,
  description TEXT NOT NULL,
  capacity INTEGER NOT NULL,
  category TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create gallery table
CREATE TABLE public.gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create contacts table
CREATE TABLE public.contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user roles enum and table
CREATE TYPE public.app_role AS ENUM ('admin', 'member', 'trainer');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE(user_id, role)
);

-- Create function to check user role
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trainers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- RLS Policies for trainers (public read, admin write)
CREATE POLICY "Anyone can view trainers"
  ON public.trainers FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage trainers"
  ON public.trainers FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for memberships (public read, admin write)
CREATE POLICY "Anyone can view memberships"
  ON public.memberships FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage memberships"
  ON public.memberships FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for classes (public read, admin write)
CREATE POLICY "Anyone can view classes"
  ON public.classes FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage classes"
  ON public.classes FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for gallery (public read, admin write)
CREATE POLICY "Anyone can view gallery"
  ON public.gallery FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage gallery"
  ON public.gallery FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for contacts (anyone can insert, admin can view)
CREATE POLICY "Anyone can submit contact form"
  ON public.contacts FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view contacts"
  ON public.contacts FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for user_roles
CREATE POLICY "Admins can view all roles"
  ON public.user_roles FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage roles"
  ON public.user_roles FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- Create trigger function for updating timestamps
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for profiles
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Insert sample data for trainers
INSERT INTO public.trainers (name, specialty, bio, certifications, experience_years) VALUES
('Mike Johnson', 'Strength & Conditioning', 'Certified personal trainer with 8+ years helping clients build strength and confidence.', 'NASM-CPT, CSCS', 8),
('Sarah Chen', 'Yoga & Flexibility', 'RYT-500 yoga instructor specializing in power yoga and mindful movement practices.', 'RYT-500, YogaWorks', 6),
('Carlos Martinez', 'CrossFit & HIIT', 'Former athlete turned coach, passionate about high-intensity functional training.', 'CrossFit Level 2, USAW', 10);

-- Insert sample membership plans
INSERT INTO public.memberships (name, price, duration, features, is_popular) VALUES
('Basic', 29.99, '1 Month', ARRAY['Access to gym equipment', 'Locker room access', 'Free fitness assessment'], false),
('Standard', 49.99, '1 Month', ARRAY['All Basic features', '2 group classes per week', 'Nutrition consultation', 'Guest passes (2/month)'], true),
('Premium', 79.99, '1 Month', ARRAY['All Standard features', 'Unlimited group classes', 'Personal training (4 sessions/month)', 'Sauna & spa access', 'Priority booking'], false);

-- Insert sample classes
INSERT INTO public.classes (name, trainer_id, day, time, description, capacity, category)
SELECT 
  'Strength Training', id, 'Monday', '06:00 AM', 'Build muscle and increase strength with compound movements.', 15, 'Strength'
FROM public.trainers WHERE name = 'Mike Johnson'
UNION ALL
SELECT 
  'Yoga Flow', id, 'Monday', '08:00 AM', 'Start your week with energizing vinyasa flow sequences.', 20, 'Yoga'
FROM public.trainers WHERE name = 'Sarah Chen'
UNION ALL
SELECT 
  'CrossFit WOD', id, 'Monday', '06:00 PM', 'High-intensity workout of the day for all fitness levels.', 12, 'CrossFit'
FROM public.trainers WHERE name = 'Carlos Martinez';