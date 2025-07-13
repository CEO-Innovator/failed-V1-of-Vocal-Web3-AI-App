import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { supabase } from '../services/supabase';
import { User, AuthContextType, PhoneNumber, AppError } from '../types';
import { PhoneService } from '../services/phoneService';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Core state management
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [signupCount, setSignupCount] = useState(0);
  const [isWaitlist, setIsWaitlist] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState<PhoneNumber | null>(null);
  
  const { disconnect } = useWallet();

  /**
   * Load user's phone number data from Supabase
   * Implements comprehensive error handling and loading states
   */
  const loadPhoneNumber = useCallback(async () => {
    if (!user) {
      setPhoneNumber(null);
      return;
    }
    
    try {
      const phone = await PhoneService.getUserPhoneNumber();
      setPhoneNumber(phone);
    } catch (err) {
      console.error('Error loading phone number:', err);
      setError('Failed to load phone number data');
    }
  }, [user]);

  /**
   * Clear error and success messages
   * Provides clean state management for user feedback
   */
  const clearMessages = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  /**
   * Enhanced Solana wallet authentication with robust error handling
   * Follows prompt requirements for Web3 integration
   */
  const authenticateWithSolanaWallet = useCallback(async (
    publicKey: string, 
    message: string, 
    signature: number[]
  ) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Validate inputs
      if (!publicKey || !message || !signature || signature.length === 0) {
        throw new Error('Invalid authentication parameters');
      }

      setSuccess('Verifying signature...');

      // Call Supabase Edge Function for authentication
      const { data, error: functionError } = await supabase.functions.invoke('solana-auth', {
        body: {
          publicKey,
          message,
          signature
        }
      });
      
      if (functionError) {
        console.error('Supabase function error:', functionError);
        throw new Error(functionError.message || 'Authentication service failed');
      }
      
      if (!data || !data.session) {
        throw new Error('No session data received from authentication service');
      }

      setSuccess('Authentication successful, setting up session...');

      // Set the session in Supabase client
      const { error: sessionError } = await supabase.auth.setSession(data.session);
      if (sessionError) {
        console.error('Session error:', sessionError);
        throw new Error(sessionError.message || 'Failed to establish session');
      }

      // Update signup count for beta tracking
      const currentSignups = parseInt(localStorage.getItem('signupCount') || '0');
      if (!user) {
        const newCount = currentSignups + 1;
        localStorage.setItem('signupCount', newCount.toString());
        setSignupCount(newCount);
        setIsWaitlist(newCount >= 10);
      }

      setSuccess('Welcome to Vocal Web3! Redirecting...');

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Authentication failed';
      console.error('Authentication error:', err);
      setError(errorMessage);
      throw err; // Re-throw for component handling
    } finally {
      setLoading(false);
    }
  }, [user]);

  /**
   * Enhanced sign out with proper cleanup
   * Ensures all states are properly reset
   */
  const signOut = useCallback(async () => {
    try {
      // Disconnect wallet first
      try {
        await disconnect();
      } catch (walletError) {
        console.error('Error disconnecting wallet:', walletError);
        // Continue with sign out even if wallet disconnect fails
      }
      
      // Sign out from Supabase
      const { error } = await supabase.auth.signOut();
      if (error) {
        throw new Error(error.message || 'Failed to sign out');
      }

      // Clear all local state
      setUser(null);
      setPhoneNumber(null);
      setError(null);
      setSuccess(null);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Sign out failed';
      console.error('Sign out error:', err);
      setError(errorMessage);
      throw err;
    }
  }, [disconnect]);

  /**
   * Initialize authentication state and listen for changes
   * Implements robust session management
   */
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Get current session
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('Session error:', sessionError);
          setError('Failed to retrieve session');
        }

        if (session?.user) {
          setUser(session.user as User);
        }

        // Load signup count from localStorage
        const currentSignups = parseInt(localStorage.getItem('signupCount') || '0');
        setSignupCount(currentSignups);
        setIsWaitlist(currentSignups >= 10);

      } catch (err) {
        console.error('Auth initialization error:', err);
        setError('Failed to initialize authentication');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state change:', event, session?.user?.id);
        
        setUser(session?.user as User || null);
        setLoading(false);
        
        // Load phone number when user signs in
        if (session?.user) {
          await loadPhoneNumber();
        } else {
          setPhoneNumber(null);
        }

        // Clear messages on auth state change
        setError(null);
        setSuccess(null);
      }
    );

    return () => subscription.unsubscribe();
  }, [loadPhoneNumber]);

  // Auto-clear messages after 5 seconds (following prompt requirements)
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError(null);
        setSuccess(null);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [error, success]);

  const contextValue: AuthContextType = {
    user,
    loading,
    error,
    success,
    authenticateWithSolanaWallet,
    signOut,
    signupCount,
    isWaitlist,
    phoneNumber,
    loadPhoneNumber,
    clearMessages,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};