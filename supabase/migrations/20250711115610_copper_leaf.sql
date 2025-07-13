/*
  # Phone Number Management System

  1. New Tables
    - `users` - User profiles with phone number fields
    - `phone_claims` - Phone number claim history and tracking

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage their own data
    - Create secure functions for phone number operations

  3. Functions
    - `is_phone_available()` - Check if phone number is available
    - `claim_phone_number()` - Claim a phone number for user
    - `renew_phone_number()` - Renew existing phone number
*/

-- Create users table if it doesn't exist (for user profiles)
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  phone_number text,
  phone_claimed_at timestamptz,
  phone_expires_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policies for users table
CREATE POLICY "Users can view their own profile"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Create phone_claims table for tracking history
CREATE TABLE IF NOT EXISTS phone_claims (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  phone_number text NOT NULL,
  claim_type text NOT NULL CHECK (claim_type IN ('initial', 'renewal')),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'expired', 'released')),
  claimed_at timestamptz DEFAULT now(),
  expires_at timestamptz,
  released_at timestamptz,
  vapi_phone_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on phone_claims
ALTER TABLE phone_claims ENABLE ROW LEVEL SECURITY;

-- Create policies for phone_claims
CREATE POLICY "Users can view their own phone claims"
  ON phone_claims
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own phone claims"
  ON phone_claims
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own phone claims"
  ON phone_claims
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_phone_claims_user_id ON phone_claims(user_id);
CREATE INDEX IF NOT EXISTS idx_phone_claims_phone_number ON phone_claims(phone_number);
CREATE INDEX IF NOT EXISTS idx_phone_claims_status ON phone_claims(status);
CREATE INDEX IF NOT EXISTS idx_users_phone_number ON users(phone_number);

-- Create function to check if phone number is available
CREATE OR REPLACE FUNCTION is_phone_available(phone_num text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Check if phone number is currently claimed by any active user
  RETURN NOT EXISTS (
    SELECT 1 FROM users 
    WHERE phone_number = phone_num 
    AND phone_expires_at > now()
  );
END;
$$;

-- Create function to claim phone number
CREATE OR REPLACE FUNCTION claim_phone_number(
  phone_num text,
  vapi_id text DEFAULT NULL
)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  current_user_id uuid;
  claim_duration interval := '30 days';
  result json;
BEGIN
  -- Get current user
  current_user_id := auth.uid();
  
  IF current_user_id IS NULL THEN
    RETURN json_build_object('success', false, 'error', 'Not authenticated');
  END IF;
  
  -- Check if phone number is available
  IF NOT is_phone_available(phone_num) THEN
    RETURN json_build_object('success', false, 'error', 'Phone number not available');
  END IF;
  
  -- Ensure user record exists
  INSERT INTO users (id, email) 
  VALUES (current_user_id, (SELECT email FROM auth.users WHERE id = current_user_id))
  ON CONFLICT (id) DO NOTHING;
  
  -- Release any existing phone number for this user
  UPDATE users 
  SET phone_number = NULL, 
      phone_claimed_at = NULL, 
      phone_expires_at = NULL
  WHERE id = current_user_id;
  
  -- Mark old claims as released
  UPDATE phone_claims 
  SET status = 'released', 
      released_at = now()
  WHERE user_id = current_user_id 
  AND status = 'active';
  
  -- Claim the new phone number
  UPDATE users 
  SET phone_number = phone_num,
      phone_claimed_at = now(),
      phone_expires_at = now() + claim_duration,
      updated_at = now()
  WHERE id = current_user_id;
  
  -- Record the claim
  INSERT INTO phone_claims (
    user_id, 
    phone_number, 
    claim_type, 
    status, 
    expires_at,
    vapi_phone_id
  ) VALUES (
    current_user_id,
    phone_num,
    'initial',
    'active',
    now() + claim_duration,
    vapi_id
  );
  
  RETURN json_build_object(
    'success', true, 
    'phone_number', phone_num,
    'expires_at', now() + claim_duration
  );
END;
$$;

-- Create function to renew phone number
CREATE OR REPLACE FUNCTION renew_phone_number()
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  current_user_id uuid;
  user_phone text;
  claim_duration interval := '30 days';
BEGIN
  -- Get current user
  current_user_id := auth.uid();
  
  IF current_user_id IS NULL THEN
    RETURN json_build_object('success', false, 'error', 'Not authenticated');
  END IF;
  
  -- Get current phone number
  SELECT phone_number INTO user_phone
  FROM users 
  WHERE id = current_user_id;
  
  IF user_phone IS NULL THEN
    RETURN json_build_object('success', false, 'error', 'No phone number to renew');
  END IF;
  
  -- Renew the phone number
  UPDATE users 
  SET phone_claimed_at = now(),
      phone_expires_at = now() + claim_duration,
      updated_at = now()
  WHERE id = current_user_id;
  
  -- Record the renewal
  INSERT INTO phone_claims (
    user_id, 
    phone_number, 
    claim_type, 
    status, 
    expires_at
  ) VALUES (
    current_user_id,
    user_phone,
    'renewal',
    'active',
    now() + claim_duration
  );
  
  RETURN json_build_object(
    'success', true, 
    'phone_number', user_phone,
    'expires_at', now() + claim_duration
  );
END;
$$;