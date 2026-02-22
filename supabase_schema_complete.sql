-- IMPORTANT: This SQL needs to be run in your Supabase SQL Editor

-- Step 1: Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Step 2: Drop existing tables if they exist (fresh setup)
DROP TABLE IF EXISTS connection_requests CASCADE;
DROP TABLE IF EXISTS skills CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Step 3: Create Profiles Table
CREATE TABLE profiles (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  bio TEXT,
  profile_picture TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 4: Create Skills Table
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('offering', 'learning')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 5: Create Connection Requests Table
CREATE TABLE connection_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  to_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  offer_skill VARCHAR(100) NOT NULL,
  want_skill VARCHAR(100) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 6: Create Indexes for better query performance
CREATE INDEX idx_skills_user_id ON skills(user_id);
CREATE INDEX idx_skills_type ON skills(type);
CREATE INDEX idx_skills_name ON skills(name);
CREATE INDEX idx_requests_from_user ON connection_requests(from_user_id);
CREATE INDEX idx_requests_to_user ON connection_requests(to_user_id);
CREATE INDEX idx_requests_status ON connection_requests(status);

-- Step 7: Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE connection_requests ENABLE ROW LEVEL SECURITY;

-- Step 8: Create RLS Policies for profiles table
-- Users can view all profiles
CREATE POLICY "Users can view all profiles" 
  ON profiles FOR SELECT 
  USING (true);

-- Users can insert their own profile
CREATE POLICY "Users can insert their own profile" 
  ON profiles FOR INSERT 
  WITH CHECK (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update their own profile" 
  ON profiles FOR UPDATE 
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Step 9: Create RLS Policies for skills table
-- Users can view all skills
CREATE POLICY "Users can view all skills" 
  ON skills FOR SELECT 
  USING (true);

-- Users can insert skills for their own profile
CREATE POLICY "Users can insert their own skills" 
  ON skills FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own skills
CREATE POLICY "Users can delete their own skills" 
  ON skills FOR DELETE 
  USING (auth.uid() = user_id);

-- Step 10: Create RLS Policies for connection_requests table
-- Users can view requests where they are involved
CREATE POLICY "Users can view relevant requests" 
  ON connection_requests FOR SELECT 
  USING (auth.uid() = from_user_id OR auth.uid() = to_user_id);

-- Users can create requests
CREATE POLICY "Users can create requests" 
  ON connection_requests FOR INSERT 
  WITH CHECK (auth.uid() = from_user_id);

-- Users can update requests they received
CREATE POLICY "Users can update received requests" 
  ON connection_requests FOR UPDATE 
  USING (auth.uid() = to_user_id)
  WITH CHECK (auth.uid() = to_user_id);

-- TESTING NOTES:
-- If you get permission denied errors during testing:
-- 1. Temporarily disable RLS: ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;
-- 2. OR use Supabase's Service Role Key in your backend (already configured)
