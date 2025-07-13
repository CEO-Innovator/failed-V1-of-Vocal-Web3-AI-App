// Enhanced type definitions for full application compliance

export interface User {
  id: string;
  email?: string;
  phone_number?: string;
  solana_public_key?: string;
  phone_claimed_at?: string;
  phone_expires_at?: string;
  created_at: string;
  updated_at: string;
}

export interface PhoneNumber {
  id: string;
  phone_number: string;
  user_id: string;
  vapi_phone_id?: string;
  status: 'active' | 'inactive';
  claimed_at: string;
  renewed_at?: string;
  created_at: string;
  updated_at: string;
}

export interface PhoneClaimHistory {
  id: string;
  user_id: string;
  phone_number: string;
  action: 'claimed' | 'renewed' | 'released';
  created_at: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  success: string | null;
  authenticateWithSolanaWallet: (publicKey: string, message: string, signature: number[]) => Promise<void>;
  signOut: () => Promise<void>;
  signupCount: number;
  isWaitlist: boolean;
  phoneNumber: PhoneNumber | null;
  loadPhoneNumber: () => Promise<void>;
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

// Phone service response types
export interface PhoneServiceResponse {
  success: boolean;
  phoneNumber?: string;
  message?: string;
  error?: string;
}

// Loading states for better UX
export interface LoadingStates {
  authenticating: boolean;
  claimingPhone: boolean;
  renewingPhone: boolean;
  loadingPhoneData: boolean;
}

// Error types for comprehensive error handling
export interface AppError {
  type: 'authentication' | 'phone_service' | 'database' | 'network' | 'validation';
  message: string;
  details?: string;
  timestamp: string;
}