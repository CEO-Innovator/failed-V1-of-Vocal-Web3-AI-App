/*
  # Add Solana Public Key Support

  1. Changes
    - Add `solana_public_key` column to `users` table
    - Add unique constraint for Solana public keys
    - Add index for faster lookups

  2. Security
    - Maintain existing RLS policies
    - Ensure unique Solana public keys across users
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

-- Add unique constraint for solana_public_key
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'users_solana_public_key_unique'
  ) THEN
    ALTER TABLE users ADD CONSTRAINT users_solana_public_key_unique UNIQUE (solana_public_key);
  END IF;
END $$;

-- Add index for faster lookups
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes 
    WHERE indexname = 'idx_users_solana_public_key'
  ) THEN
    CREATE INDEX idx_users_solana_public_key ON users (solana_public_key);
  END IF;
END $$;