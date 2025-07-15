import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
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
    backgroundColor: '#2245C1', // --primary-bg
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
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    minHeight: 44, // Touch target requirement
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeNavItem: {
    backgroundColor: '#4F46E5', // --accent-primary
  },
  navText: {
    color: '#FFFFFF', // --text-primary
    fontSize: 14,
    fontWeight: '500',
  },
  activeNavText: {
    fontWeight: '600',
  },
});