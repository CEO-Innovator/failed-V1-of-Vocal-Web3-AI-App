// Enhanced type definitions for full application compliance

export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: string;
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
  loading: boolean;
}

// Error types for comprehensive error handling
export interface AppError {
  type: 'database' | 'network' | 'validation';
  message: string;
  details?: string;
  timestamp: string;
}