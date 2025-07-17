  import React, { useState } from 'react';
import { Wallet, Shield, Zap } from 'lucide-react';
import { signInWithSolana, isSolanaWalletAvailable } from '../../services/web3Auth';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Web3 Sign In Component
 * Why: Provides a user-friendly interface for Solana wallet authentication
 */
export const Web3SignIn: React.FC = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  /**
   * Handle Solana wallet sign in
   * Why: Manages the authentication flow with proper error handling
   */
  const handleSignIn = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      const result = await signInWithSolana();
      
      if (result.error) {
        setError(result.error);
      } else {
        // Success - user will be automatically updated via AuthContext
        console.log('Successfully signed in with Solana wallet');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect wallet');
    } finally {
      setIsConnecting(false);
    }
  };

  // Don't show if user is already authenticated
  if (user) {
    return null;
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full">
            <Wallet className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Sign in with Web3
        </h2>
        <p className="text-gray-600">
          Use your Solana wallet to authenticate securely
        </p>
      </div>

      {/* Features */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center space-x-3">
          <Shield className="w-5 h-5 text-green-500" />
          <span className="text-sm text-gray-700">Secure wallet authentication</span>
        </div>
        <div className="flex items-center space-x-3">
          <Zap className="w-5 h-5 text-blue-500" />
          <span className="text-sm text-gray-700">No email or password required</span>
        </div>
        <div className="flex items-center space-x-3">
          <Wallet className="w-5 h-5 text-purple-500" />
          <span className="text-sm text-gray-700">Works with all Solana wallets</span>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Wallet Check */}
      {!isSolanaWalletAvailable() && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-sm text-yellow-700">
            No Solana wallet detected. Please install{' '}
            <a 
              href="https://phantom.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-purple-600 hover:text-purple-800 underline"
            >
              Phantom
            </a>{' '}
            or another Solana wallet.
          </p>
        </div>
      )}

      {/* Sign In Button */}
      <button
        onClick={handleSignIn}
        disabled={isConnecting || !isSolanaWalletAvailable()}
        className={`
          w-full py-3 px-4 rounded-md font-medium transition-all duration-200
          ${isConnecting || !isSolanaWalletAvailable()
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 transform hover:scale-105'
          }
        `}
      >
        {isConnecting ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Connecting...</span>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <Wallet className="w-5 h-5" />
            <span>Connect Solana Wallet</span>
          </div>
        )}
      </button>

      {/* Supported Wallets */}
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500 mb-2">Supported wallets:</p>
        <div className="flex justify-center space-x-4 text-xs text-gray-400">
          <span>Phantom</span>
          <span>•</span>
          <span>Solflare</span>
          <span>•</span>
          <span>Brave Wallet</span>
          <span>•</span>
          <span>Others</span>
        </div>
      </div>

      {/* Terms */}
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          By connecting, you agree to our{' '}
          <a href="/tos" className="text-purple-600 hover:text-purple-800 underline">
            Terms of Service
          </a>
        </p>
      </div>
    </div>
  );
};