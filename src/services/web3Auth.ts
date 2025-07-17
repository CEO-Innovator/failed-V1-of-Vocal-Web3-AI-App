import { supabase } from './supabase';

/**
 * Web3 Authentication Service
 * Why: Handles Solana wallet authentication using Supabase's Web3 provider
 */

/**
 * Interface for Solana wallet object
 * Why: Provides type safety for wallet interactions
 */
interface SolanaWallet {
  isPhantom?: boolean;
  isBrave?: boolean;
  connect: () => Promise<{ publicKey: { toString: () => string } }>;
  disconnect: () => Promise<void>;
  signMessage: (message: Uint8Array) => Promise<{ signature: Uint8Array }>;
  publicKey: { toString: () => string } | null;
  isConnected: boolean;
}

/**
 * Declare global window object with Solana wallets
 * Why: TypeScript support for wallet objects on window
 */
declare global {
  interface Window {
    solana?: SolanaWallet;
    phantom?: { solana?: SolanaWallet };
    braveSolana?: SolanaWallet;
  }
}

/**
 * Check if Solana wallet is available
 * Why: Ensures user has a compatible wallet installed
 */
export const isSolanaWalletAvailable = (): boolean => {
  return !!(window.solana || window.phantom?.solana || window.braveSolana);
};

/**
 * Get available Solana wallet
 * Why: Returns the first available wallet for authentication
 */
export const getSolanaWallet = (): SolanaWallet | null => {
  if (window.solana) return window.solana;
  if (window.phantom?.solana) return window.phantom.solana;
  if (window.braveSolana) return window.braveSolana;
  return null;
};

/**
 * Connect to Solana wallet
 * Why: Establishes connection with user's wallet
 */
export const connectSolanaWallet = async (): Promise<string> => {
  const wallet = getSolanaWallet();
  
  if (!wallet) {
    throw new Error('No Solana wallet found. Please install Phantom, Solflare, or another Solana wallet.');
  }

  try {
    const response = await wallet.connect();
    return response.publicKey.toString();
  } catch (error) {
    console.error('Error connecting to Solana wallet:', error);
    throw new Error('Failed to connect to wallet. Please try again.');
  }
};

/**
 * Sign in with Solana wallet using Supabase Web3 auth
 * Why: Authenticates user using their Solana wallet signature
 */
export const signInWithSolana = async (): Promise<{
  user: any;
  session: any;
  error?: string;
}> => {
  try {
    // Check if wallet is available
    if (!isSolanaWalletAvailable()) {
      throw new Error('No Solana wallet detected. Please install a Solana wallet like Phantom.');
    }

    // Connect to wallet first
    const publicKey = await connectSolanaWallet();
    console.log('Connected to wallet:', publicKey);

    // Sign in with Web3 using Supabase
    const { data, error } = await supabase.auth.signInWithWeb3({
      chain: 'solana',
      statement: 'I accept the Terms of Service at https://vocal-web3-app.com/tos',
    });

    if (error) {
      console.error('Supabase Web3 auth error:', error);
      throw new Error(error.message || 'Authentication failed');
    }

    return {
      user: data.user,
      session: data.session,
    };
  } catch (error) {
    console.error('Error in signInWithSolana:', error);
    return {
      user: null,
      session: null,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
};

/**
 * Disconnect from Solana wallet
 * Why: Properly disconnects wallet and clears session
 */
export const disconnectSolanaWallet = async (): Promise<void> => {
  try {
    const wallet = getSolanaWallet();
    if (wallet && wallet.isConnected) {
      await wallet.disconnect();
    }
    
    // Sign out from Supabase
    await supabase.auth.signOut();
  } catch (error) {
    console.error('Error disconnecting wallet:', error);
    throw error;
  }
};

/**
 * Get wallet connection status
 * Why: Checks if wallet is currently connected
 */
export const isWalletConnected = (): boolean => {
  const wallet = getSolanaWallet();
  return wallet?.isConnected || false;
};

/**
 * Get connected wallet address
 * Why: Returns the public key of the connected wallet
 */
export const getWalletAddress = (): string | null => {
  const wallet = getSolanaWallet();
  return wallet?.publicKey?.toString() || null;
};