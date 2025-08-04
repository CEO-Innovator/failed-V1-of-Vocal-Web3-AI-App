export const colors = {
  // SINGLE SOURCE OF TRUTH - Edit colors here, everything else auto-updates
  black: '#000000',
  white: '#ffffff',
  primaryBg: '#001932',
  containerBg: '#0F3A5F',
  cyanBlue: '#00D4FF',
  error: '#EF4444',
  warning: '#F59E0B',
} as const;

export type ColorKey = keyof typeof colors;
