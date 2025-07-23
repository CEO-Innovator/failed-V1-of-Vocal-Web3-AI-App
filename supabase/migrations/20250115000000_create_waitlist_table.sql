/*
  # Create Waitlist Table

  1. New table
    - `waitlist` table for storing early access signups
    - Includes email, phone, monthly payment preference
    - Tracks early access Friday participation

  2. Security
    - Enable RLS (Row Level Security)
    - Allow public inserts for waitlist signups
    - Restrict reads to authenticated users only
*/

-- Create waitlist table
CREATE TABLE IF NOT EXISTS waitlist (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  email text NOT NULL,
  phone text NOT NULL,
  monthly_payment text NOT NULL,
  early_access_friday boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Add unique constraint on email to prevent duplicates
ALTER TABLE waitlist ADD CONSTRAINT waitlist_email_unique UNIQUE (email);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_waitlist_email ON waitlist (email);
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON waitlist (created_at);

-- Enable Row Level Security
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Allow public inserts (for waitlist signups)
CREATE POLICY "Allow public inserts" ON waitlist
  FOR INSERT 
  WITH CHECK (true);

-- Allow authenticated users to read all waitlist entries (for admin purposes)
CREATE POLICY "Allow authenticated reads" ON waitlist
  FOR SELECT 
  USING (auth.role() = 'authenticated');

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_waitlist_updated_at 
  BEFORE UPDATE ON waitlist 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();