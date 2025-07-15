import { registerRootComponent } from 'expo';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import * as Sentry from '@sentry/react-native';

// Initialize Sentry
Sentry.init({
  dsn: 'https://7f0a26e5fce3c03b43bc34e30e3f1860@o4509672018345985.ingest.us.sentry.io/4509672033157120', // Replace with your actual DSN if different
  // Opt out of sending default PII to limit data shared with third parties
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: false,
  tracesSampleRate: 1.0,
  profilesSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  integrations: [Sentry.mobileReplayIntegration()],
});


/**
 * Main mobile app component for Vocal Web3
 * Implements design system colors and mobile-first approach
 */
function AppComponent() {
  // Test Sentry integration with an intentional error
  // throw new Error('My first Sentry error!'); // Removed to restore normal functionality

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#2245C1" />
      <View style={styles.content}>
        <Text style={styles.title}>Vocal Web3</Text>
        <Text style={styles.subtitle}>Voice-Activated Crypto Experience</Text>
        <Text style={styles.description}>
          Secure, intuitive, and powerful voice commands for Web3 interactions
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2245C1', // --primary-bg
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    color: '#FFFFFF', // --text-primary
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
  },
  description: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.9,
  },
});

// Wrap with Sentry for error boundaries and performance monitoring
export default Sentry.wrap(AppComponent);

// Register the main component
registerRootComponent(Sentry.wrap(AppComponent));