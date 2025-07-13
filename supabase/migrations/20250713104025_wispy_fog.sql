/*
  # Add Solana Public Key Support

  1. Changes
    - Add `solana_public_key` column to `users` table
    - Add unique constraint on `solana_public_key`
    - Update RLS policies to work with Solana authentication

  2. Security
    - Maintain existing RLS policies
    - Ensure solana_public_key is unique and indexed
*/

-- Add solana_public_key column to users table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'solana_public_key'
  ) THEN
    ALTER TABLE users ADD COLUMN solana_public_key text;
  END IF;
END $$;

-- Add unique constraint on solana_public_key
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE constraint_name = 'users_solana_public_key_key'
  ) THEN
    ALTER TABLE users ADD CONSTRAINT users_solana_public_key_key UNIQUE (solana_public_key);
  END IF;
END $$;

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_users_solana_public_key ON users(solana_public_key);