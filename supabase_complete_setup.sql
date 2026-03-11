-- =====================================================
-- SKILL SWAP PLATFORM - COMPLETE DATABASE SCHEMA
-- Run this entire script in Supabase SQL Editor
-- =====================================================

-- Step 1: Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Step 2: Drop existing tables if they exist
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS connection_requests CASCADE;
DROP TABLE IF EXISTS skills CASCADE;
DROP TABLE IF EXISTS skill_categories CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- =====================================================
-- SKILL CATEGORIES TABLE
-- =====================================================
CREATE TABLE skill_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  icon_emoji VARCHAR(10),
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert all skill categories
INSERT INTO skill_categories (name, description, icon_emoji, display_order) VALUES
('Frontend Development', 'Web technologies for user interfaces', '🎨', 1),
('Backend Development', 'Server-side and database technologies', '⚙️', 2),
('Full Stack Development', 'Complete web application development', '🌐', 3),
('UI / UX Design', 'User interface and experience design', '✏️', 4),
('Mobile App Development', 'iOS and Android app development', '📱', 5),
('Database & SQL', 'Database management and SQL', '🗄️', 6),
('DevOps & Cloud', 'Deployment and cloud services', '☁️', 7),
('Cybersecurity', 'Security and ethical hacking', '🔒', 8),
('Data Science & Analytics', 'Data analysis and visualization', '📊', 9),
('Artificial Intelligence & ML', 'Machine learning and AI', '🤖', 10),
('Programming Languages', 'Core programming languages', '💻', 11),
('Competitive Programming', 'Problem solving and algorithms', '🏆', 12),
('Game Development', 'Video game development', '🎮', 13),
('Video Editing & Media', 'Video and media production', '🎬', 14),
('Graphic Design', 'Digital design and graphics', '🖼️', 15),
('Digital Marketing', 'Online marketing strategies', '📢', 16),
('Content Creation & Writing', 'Writing and content production', '✍️', 17),
('Music & Audio', 'Music and audio production', '🎵', 18),
('Photography', 'Photography and photo editing', '📸', 19),
('Soft Skills & Communication', 'Communication and professional skills', '💬', 20),
('Other Fun Skills', 'All other skills', '⭐', 999);

-- =====================================================
-- PROFILES TABLE
-- =====================================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  bio TEXT,
  profile_picture TEXT,
  email_visible BOOLEAN DEFAULT FALSE,
  last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- SKILLS TABLE (Updated with category reference)
-- =====================================================
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  category_id UUID REFERENCES skill_categories(id),
  type VARCHAR(20) NOT NULL CHECK (type IN ('offering', 'learning')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- CONNECTION REQUESTS TABLE (Updated with email fields)
-- =====================================================
CREATE TABLE connection_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  to_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  offer_skill VARCHAR(255) NOT NULL,
  want_skill VARCHAR(255) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  from_user_email VARCHAR(255),
  to_user_email VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- MESSAGES TABLE (New - For chat feature)
-- =====================================================
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  connection_request_id UUID NOT NULL REFERENCES connection_requests(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  receiver_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  message_text TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- CREATE INDEXES FOR PERFORMANCE
-- =====================================================
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_skills_user_id ON skills(user_id);
CREATE INDEX idx_skills_category_id ON skills(category_id);
CREATE INDEX idx_skills_type ON skills(type);
CREATE INDEX idx_skills_name ON skills(name);
CREATE INDEX idx_skills_user_type ON skills(user_id, type);
CREATE INDEX idx_requests_from_user ON connection_requests(from_user_id);
CREATE INDEX idx_requests_to_user ON connection_requests(to_user_id);
CREATE INDEX idx_requests_status ON connection_requests(status);
CREATE INDEX idx_requests_composite ON connection_requests(from_user_id, to_user_id, status);
CREATE INDEX idx_messages_connection ON messages(connection_request_id);
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id);
CREATE INDEX idx_messages_read ON messages(is_read);

-- =====================================================
-- ENABLE ROW LEVEL SECURITY
-- =====================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE connection_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE skill_categories DISABLE ROW LEVEL SECURITY; -- Public read-only

-- =====================================================
-- RLS POLICIES FOR PROFILES
-- =====================================================
CREATE POLICY "Users can view all profiles" 
  ON profiles FOR SELECT 
  USING (true);

CREATE POLICY "Users can insert their own profile" 
  ON profiles FOR INSERT 
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile" 
  ON profiles FOR UPDATE 
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- =====================================================
-- RLS POLICIES FOR SKILLS
-- =====================================================
CREATE POLICY "Anyone can view skills" 
  ON skills FOR SELECT 
  USING (true);

CREATE POLICY "Users can insert their own skills" 
  ON skills FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own skills" 
  ON skills FOR DELETE 
  USING (auth.uid() = user_id);

-- =====================================================
-- RLS POLICIES FOR CONNECTION REQUESTS
-- =====================================================
CREATE POLICY "Users can view relevant requests" 
  ON connection_requests FOR SELECT 
  USING (auth.uid() = from_user_id OR auth.uid() = to_user_id);

CREATE POLICY "Users can create requests" 
  ON connection_requests FOR INSERT 
  WITH CHECK (auth.uid() = from_user_id);

CREATE POLICY "Users can update received requests" 
  ON connection_requests FOR UPDATE 
  USING (auth.uid() = to_user_id)
  WITH CHECK (auth.uid() = to_user_id);

-- =====================================================
-- RLS POLICIES FOR MESSAGES
-- =====================================================
CREATE POLICY "Users can view messages in their conversations" 
  ON messages FOR SELECT 
  USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can send messages in accepted connections" 
  ON messages FOR INSERT 
  WITH CHECK (
    auth.uid() = sender_id AND
    EXISTS (
      SELECT 1 FROM connection_requests 
      WHERE id = connection_request_id 
      AND status = 'accepted'
      AND (from_user_id = auth.uid() OR to_user_id = auth.uid())
    )
  );

-- =====================================================
-- SUMMARY OF CHANGES
-- =====================================================
-- 1. Added skill_categories table with 20+ predefined categories
-- 2. Updated skills table with category_id reference
-- 3. Added email_visible field to profiles
-- 4. Added from_user_email and to_user_email to connection_requests
-- 5. Created messages table for chat functionality
-- 6. Added comprehensive RLS policies
-- 7. Created efficient indexes for performance
-- 8. Email fields in requests will be populated only when status = 'accepted'

-- =====================================================
-- TO USE IN YOUR BACKEND:
-- =====================================================
-- 1. Get all categories: SELECT * FROM skill_categories ORDER BY display_order
-- 2. When creating skill: INSERT INTO skills (user_id, name, category_id, type) VALUES (...)
-- 3. When accepting request: 
--    UPDATE connection_requests SET 
--      status = 'accepted',
--      from_user_email = (SELECT email FROM profiles WHERE id = from_user_id),
--      to_user_email = (SELECT email FROM profiles WHERE id = to_user_id)
--    WHERE id = request_id
-- 4. Send message: INSERT INTO messages (...) VALUES (...)
-- 5. Get messages: SELECT * FROM messages WHERE connection_request_id = ? ORDER BY created_at

-- =====================================================
-- DUPLICATES PREVENTION NOTES
-- =====================================================
-- To prevent duplicates at application level:
-- 1. Check if skill exists: SELECT COUNT(*) FROM skills 
--    WHERE user_id = ? AND LOWER(name) = LOWER(?) AND type = ?
-- 2. Add unique constraint at DB level: 
--    ALTER TABLE skills ADD CONSTRAINT unique_user_skill 
--    UNIQUE(user_id, LOWER(name), type);
