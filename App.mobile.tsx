import { registerRootComponent } from 'expo';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { textContent } from './src/content/text';
import { colors } from './src/config/colors';

/**
 * Main mobile app component for Vocal Web3
 * Auto-generated from web homepage structure
 * Sections: HeroSection, HowItWorks, SupportedFeatures, SecurityCompliance, PricingPlans
 */
function AppComponent() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor={colors.primaryBg} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Hero Section */}
        <View style={styles.section}>
          <Text style={styles.title}>{textContent.hero.mainTitle}</Text>
          <Text style={styles.subtitle}>{textContent.hero.subtitle}</Text>
          <Text style={styles.description}>
            Secure, intuitive, and powerful voice commands for Web3 interactions
          </Text>
        </View>

        {/* How It Works */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          <Text style={styles.sectionText}>
            Experience seamless Web3 interactions through voice commands
          </Text>
        </View>

        {/* Supported Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Supported Features</Text>
          <Text style={styles.sectionText}>
            Comprehensive Web3 functionality at your voice command
          </Text>
        </View>

        {/* Security & Compliance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security & Compliance</Text>
          <Text style={styles.sectionText}>
            Enterprise-grade security for your digital assets
          </Text>
        </View>

        {/* Pricing Plans */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pricing Plans</Text>
          <Text style={styles.sectionText}>
            Choose the plan that fits your needs
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primaryBg,
  },
  scrollContent: {
    paddingVertical: 20,
  },
  section: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 24,
  },
  description: {
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.9,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 16,
  },
  sectionText: {
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.8,
  },
});

// Export the main component
export default AppComponent;

// Register the main component
registerRootComponent(AppComponent);