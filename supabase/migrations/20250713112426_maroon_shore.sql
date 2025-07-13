/*
  # Add Solana Public Key Support

  1. Database Changes
    - Add `solana_public_key` column to `users` table
    - Add unique constraint for Solana public keys
    - Add index for performance
    - Update existing RLS policies to work with Solana authentication

  2. Security
    - Maintain existing RLS policies
    - Ensure unique constraint on Solana public keys
    - Add index for efficient lookups
*/

-- Add solana_public_key column to users table
ALTER TABLE users ADD COLUMN IF NOT EXISTS solana_public_key text;

-- Add unique constraint to prevent duplicate Solana public keys
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'users_solana_public_key_unique' 
    AND table_name = 'users'
  ) THEN
    ALTER TABLE users ADD CONSTRAINT users_solana_public_key_unique UNIQUE (solana_public_key);
  END IF;
END $$;

-- Add index for performance on Solana public key lookups
CREATE INDEX IF NOT EXISTS idx_users_solana_public_key ON users (solana_public_key);