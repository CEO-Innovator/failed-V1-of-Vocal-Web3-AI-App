import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase } from '../services/supabase';
import { User, AuthContextType, PhoneNumber } from '../types';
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
   * Enhanced sign out with proper cleanup
   * Ensures all states are properly reset
   */
  const signOut = useCallback(async () => {
    try {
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
  }, []);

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