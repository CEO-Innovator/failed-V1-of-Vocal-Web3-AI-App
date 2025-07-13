import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Wallet, AlertCircle, CheckCircle, Loader2, Phone } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

/**
 * Enhanced Wallet Authentication Page with comprehensive error handling
 * Implements design system requirements and user experience best practices
 */
export const WalletAuthPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const { publicKey, signMessage, connected, disconnect } = useWallet();
  const { authenticateWithSolanaWallet, user, error: authError, success: authSuccess, clearMessages } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Get the redirect path from location state
  const from = location.state?.from?.pathname || '/dashboard';

  // Redirect if already authenticated
  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  // Clear messages when component mounts
  useEffect(() => {
    clearMessages();
  }, [clearMessages]);

  // Auto-clear loading state when auth completes
  useEffect(() => {
    if (authError || authSuccess) {
      setLoading(false);
    }
  }, [authError, authSuccess]);

  /**
   * Handle wallet authentication with enhanced error handling
   */
  const handleAuthenticate = async () => {
    if (!connected || !publicKey || !signMessage) {
      return;
    }

    setLoading(true);
    clearMessages();

    try {
      // Create authentication message
      const message = `Sign this message to authenticate with Vocal Web3.\n\nTimestamp: ${Date.now()}\nPublic Key: ${publicKey.toString()}\nDomain: ${window.location.host}`;
      const encodedMessage = new TextEncoder().encode(message);
      
      // Request signature from wallet
      const signature = await signMessage(encodedMessage);
      
      // Authenticate with backend
      await authenticateWithSolanaWallet(publicKey.toString(), message, Array.from(signature));
      
      // Navigation will be handled by useEffect when user state updates
      
    } catch (err) {
      setLoading(false);
      console.error('Authentication error:', err);
      // Error will be displayed via AuthContext
    }
  };

  /**
   * Handle wallet disconnection
   */
  const handleDisconnect = async () => {
    try {
      await disconnect();
      clearMessages();
    } catch (err) {
      console.error('Error disconnecting wallet:', err);
    }
  };

  return (
    <div className="min-h-screen bg-primary-gradient flex items-center justify-center px-4 font-montserrat">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-16 h-16 bg-accent-primary rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <Phone className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-montserrat font-600 text-text-primary mb-2">
            Voice-First Web3 Access
          </h1>
          <p className="text-text-primary/80 font-montserrat">
            Connect your Solana wallet to experience revolutionary voice-activated cryptocurrency platform
          </p>
        </div>

        {/* Error Display */}
        {authError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-error/20 border border-error/50 rounded-lg p-4 mb-6"
          >
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-error mr-3 flex-shrink-0" />
              <div>
                <p className="text-error font-montserrat font-500 text-sm mb-1">Authentication Failed</p>
                <p className="text-error/80 font-montserrat text-sm">{authError}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Success Display */}
        {authSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-success/20 border border-success/50 rounded-lg p-4 mb-6"
          >
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-success mr-3 flex-shrink-0" />
              <div>
                <p className="text-success font-montserrat font-500 text-sm mb-1">Success!</p>
                <p className="text-success/80 font-montserrat text-sm">{authSuccess}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Wallet Connection Section */}
        <div className="space-y-6">
          {/* Wallet Connection Button */}
          <div className="flex justify-center">
            <WalletMultiButton className="!bg-black !text-text-primary !font-montserrat !font-500 !rounded-lg !px-8 !py-3 hover:!bg-gray-800 !transition-colors !touch-target" />
          </div>

          {/* Connected Wallet Info */}
          {connected && publicKey && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Wallet Address Display */}
              <div className="bg-white/20 rounded-lg p-4">
                <p className="text-text-primary/80 font-montserrat text-sm mb-2">Connected Wallet:</p>
                <p className="text-text-primary font-montserrat font-500 break-all text-sm">
                  {publicKey.toString()}
                </p>
              </div>

              {/* Authentication Button */}
              <button
                onClick={handleAuthenticate}
                disabled={loading}
                className="w-full bg-accent-primary text-white py-4 rounded-lg font-montserrat font-500 hover:bg-accent-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed touch-target flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <Wallet className="w-5 h-5" />
                    <span>Sign & Authenticate</span>
                  </>
                )}
              </button>

              {/* Disconnect Button */}
              <button
                onClick={handleDisconnect}
                disabled={loading}
                className="w-full bg-white/20 hover:bg-white/30 text-text-primary py-3 rounded-lg font-montserrat font-500 transition-colors disabled:opacity-50 touch-target"
              >
                Disconnect Wallet
              </button>
            </motion.div>
          )}

          {/* Connection Instructions */}
          {!connected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center space-y-4"
            >
              <p className="text-text-primary/80 font-montserrat text-sm">
                Connect your Solana wallet to access voice-first Web3 features
              </p>
              
              <div className="bg-warning/10 border border-warning/30 rounded-lg p-4">
                <h3 className="text-warning font-montserrat font-500 text-sm mb-2">
                  Beta Access Requirements:
                </h3>
                <ul className="text-text-primary/80 font-montserrat text-sm space-y-1 text-left">
                  <li>• Valid Solana wallet (Phantom, Solflare)</li>
                  <li>• Limited to 10 beta users</li>
                  <li>• 10 minutes weekly voice access</li>
                  <li>• Unique phone verification required</li>
                </ul>
              </div>
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-text-primary/60 font-montserrat text-sm">
            Supported Wallets: Phantom, Solflare, Backpack
          </p>
        </div>
      </motion.div>
    </div>
  );
};