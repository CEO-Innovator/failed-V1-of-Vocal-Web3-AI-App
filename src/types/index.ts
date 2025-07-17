// Enhanced type definitions for full application compliance

export interface User {
  id: string;
  email?: string;
  created_at: string;
  updated_at: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  success: string | null;
  signOut: () => Promise<void>;
  signupCount: number;
  isWaitlist: boolean;
  clearMessages: () => void;
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: string;
  requiresAuth?: boolean;
}

// API Response types for better error handling
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Loading states for better UX
export interface LoadingStates {
  authenticating: boolean;
}

// Error types for comprehensive error handling
export interface AppError {
  type: 'authentication' | 'database' | 'network' | 'validation';
  message: string;
  details?: string;
  timestamp: string;
}