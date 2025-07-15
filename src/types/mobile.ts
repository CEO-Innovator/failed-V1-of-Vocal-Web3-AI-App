/**
 * Shared types for both web and mobile platforms
 * Ensures type safety across React and React Native
 */

export interface User {
  id: string;
  email: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  success: string | null;
}

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  requiresAuth: boolean;
  mobileOnly?: boolean;
  webOnly?: boolean;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  success: boolean;
}

export interface PhoneServiceConfig {
  provider: 'twilio' | 'vonage';
  apiKey: string;
  apiSecret: string;
}

// Platform detection utility type
export type Platform = 'web' | 'ios' | 'android';

// Mobile-specific component props
export interface MobileComponentProps {
  style?: any; // React Native StyleSheet
  testID?: string;
}

// Web-specific component props  
export interface WebComponentProps {
  className?: string;
  'data-testid'?: string;
}