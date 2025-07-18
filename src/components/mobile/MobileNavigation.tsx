import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native';

interface MobileNavProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
}

/**
 * Mobile navigation component for Vocal Web3
 * Implements touch targets (44px minimum) and design system colors
 */
export const MobileNavigation: React.FC<MobileNavProps> = ({ currentRoute, onNavigate }) => {
  const navigationItems = [
    { id: 'home', label: 'Home', route: '/' },
    { id: 'features', label: 'Features', route: '/features' },
    { id: 'solutions', label: 'Solutions', route: '/solutions' },
    { id: 'how-it-works', label: 'How It Works', route: '/how-it-works' },
    { id: 'dashboard', label: 'Dashboard', route: '/dashboard' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {navigationItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.navItem,
              currentRoute === item.route && styles.activeNavItem
            ]}
            onPress={() => onNavigate(item.route)}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.navText,
              currentRoute === item.route && styles.activeNavText
            ]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000', // Vivid black
    paddingVertical: 8,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  navItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#000000',
    minHeight: 44,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  activeNavItem: {
    backgroundColor: '#1A1A1A',
  },
  navText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500' as const,
  },
  activeNavText: {
    fontWeight: '600' as const,
  },
});