import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * Enhanced Protected Route component with proper loading states and error handling
 * Implements authentication requirements from prompt
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading, error } = useAuth();
  const location = useLocation();

  // Show loading state with design system compliance
  if (loading) {
    return (
      <div className="min-h-screen bg-primary-gradient flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-text-primary mx-auto mb-4"></div>
          <div className="text-text-primary text-xl font-montserrat font-500">
            Authenticating...
          </div>
          <div className="text-text-primary/80 text-sm font-montserrat mt-2">
            Verifying your voice-first Web3 access
          </div>
        </div>
      </div>
    );
  }

  // Show error state if authentication failed
  if (error) {
    return (
      <div className="min-h-screen bg-primary-gradient flex items-center justify-center px-4">
        <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 max-w-md w-full text-center">
          <div className="text-error text-5xl mb-4">⚠️</div>
          <h2 className="text-text-primary text-xl font-montserrat font-600 mb-4">
            Authentication Error
          </h2>
          <p className="text-text-primary/80 font-montserrat mb-6">
            {error}
          </p>
          <button
            onClick={() => window.location.href = '/auth/wallet'}
            className="bg-black text-text-primary px-6 py-3 rounded-lg font-montserrat font-500 hover:bg-gray-800 transition-colors touch-target"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Redirect to authentication if not authenticated
  if (!user) {
    return <Navigate to="/auth/wallet" state={{ from: location }} replace />;
  }

  // Render protected content
  return <>{children}</>;
};