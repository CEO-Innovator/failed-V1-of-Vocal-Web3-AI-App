/*
  # Phone Number Management System

  1. New Tables
    - `phone_numbers`
      - `id` (uuid, primary key)
      - `phone_number` (text, unique)
      - `user_id` (uuid, foreign key to auth.users)
      - `vapi_phone_id` (text, unique)
      - `status` (text - 'active', 'inactive')
      - `claimed_at` (timestamp)
      - `renewed_at` (timestamp)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `phone_claim_history`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `phone_number` (text)
      - `action` (text - 'claimed', 'renewed', 'released')
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to manage their own phone numbers
    - Add policies for reading phone claim history
*/

-- Create phone_numbers table
CREATE TABLE IF NOT EXISTS phone_numbers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number text UNIQUE NOT NULL,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  vapi_phone_id text UNIQUE,
  status text DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  claimed_at timestamptz DEFAULT now(),
  renewed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create phone_claim_history table
CREATE TABLE IF NOT EXISTS phone_claim_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  phone_number text NOT NULL,
  action text NOT NULL CHECK (action IN ('claimed', 'renewed', 'released')),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE phone_numbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE phone_claim_history ENABLE ROW LEVEL SECURITY;

-- RLS Policies for phone_numbers
CREATE POLICY "Users can view their own phone numbers"
  ON phone_numbers
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own phone numbers"
  ON phone_numbers
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert phone numbers"
  ON phone_numbers
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for phone_claim_history
CREATE POLICY "Users can view their own phone claim history"
  ON phone_claim_history
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert phone claim history"
  ON phone_claim_history
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_phone_numbers_user_id ON phone_numbers(user_id);
CREATE INDEX IF NOT EXISTS idx_phone_numbers_status ON phone_numbers(status);
CREATE INDEX IF NOT EXISTS idx_phone_claim_history_user_id ON phone_claim_history(user_id);

-- Function to get user's current phone number
CREATE OR REPLACE FUNCTION get_user_phone_number(user_uuid uuid)
RETURNS TABLE (
  phone_number text,
  vapi_phone_id text,
  status text,
  claimed_at timestamptz,
  renewed_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    pn.phone_number,
    pn.vapi_phone_id,
    pn.status,
    pn.claimed_at,
    pn.renewed_at
  FROM phone_numbers pn
  WHERE pn.user_id = user_uuid AND pn.status = 'active'
  LIMIT 1;
END;
$$;

-- Function to check if phone number is available
CREATE OR REPLACE FUNCTION is_phone_number_available(phone_num text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN NOT EXISTS (
    SELECT 1 FROM phone_numbers 
    WHERE phone_number = phone_num AND status = 'active'
  );
END;
$$;

-- Function to claim phone number
CREATE OR REPLACE FUNCTION claim_phone_number(
  user_uuid uuid,
  phone_num text,
  vapi_id text
)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  existing_phone_record phone_numbers%ROWTYPE;
  result json;
BEGIN
  -- Check if user already has an active phone number
  SELECT * INTO existing_phone_record
  FROM phone_numbers
  WHERE user_id = user_uuid AND status = 'active'
  LIMIT 1;
  
  IF existing_phone_record.id IS NOT NULL THEN
    RETURN json_build_object(
      'success', false,
      'error', 'User already has an active phone number'
    );
  END IF;
  
  -- Check if phone number is available
  IF NOT is_phone_number_available(phone_num) THEN
    RETURN json_build_object(
      'success', false,
      'error', 'Phone number is already claimed'
    );
  END IF;
  
  -- Insert new phone number
  INSERT INTO phone_numbers (user_id, phone_number, vapi_phone_id, status)
  VALUES (user_uuid, phone_num, vapi_id, 'active');
  
  -- Insert claim history
  INSERT INTO phone_claim_history (user_id, phone_number, action)
  VALUES (user_uuid, phone_num, 'claimed');
  
  RETURN json_build_object(
    'success', true,
    'phone_number', phone_num,
    'vapi_phone_id', vapi_id
  );
END;
$$;