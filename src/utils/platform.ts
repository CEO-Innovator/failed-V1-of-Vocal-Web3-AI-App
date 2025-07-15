import { Platform as RNPlatform } from 'react-native';

/**
 * Platform detection utilities for cross-platform development
 * Enables conditional rendering and platform-specific logic
 */

export const Platform = {
  OS: RNPlatform.OS,
  isWeb: RNPlatform.OS === 'web',
  isIOS: RNPlatform.OS === 'ios',
  isAndroid: RNPlatform.OS === 'android',
  isMobile: RNPlatform.OS === 'ios' || RNPlatform.OS === 'android',
  Version: RNPlatform.Version,
};

/**
 * Conditional component rendering based on platform
 */
export const PlatformSelect = {
  web: <T>(component: T): T | null => Platform.isWeb ? component : null,
  ios: <T>(component: T): T | null => Platform.isIOS ? component : null,
  android: <T>(component: T): T | null => Platform.isAndroid ? component : null,
  mobile: <T>(component: T): T | null => Platform.isMobile ? component : null,
};

/**
 * Platform-specific styling
 */
export const platformStyles = {
  web: {
    fontFamily: 'Montserrat, sans-serif',
    cursor: 'pointer',
  },
  mobile: {
    fontFamily: Platform.isIOS ? 'System' : 'Roboto',
  },
};

/**
 * Get platform-specific configuration
 */
export const getPlatformConfig = () => ({
  platform: Platform.OS,
  isWeb: Platform.isWeb,
  isMobile: Platform.isMobile,
  hasTouch: Platform.isMobile,
  supportsHover: Platform.isWeb,
});