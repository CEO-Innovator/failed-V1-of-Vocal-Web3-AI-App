import { registerRootComponent } from 'expo';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';


/**
 * Main mobile app component for Vocal Web3
 * Implements design system colors and mobile-first approach
 */
function AppComponent() {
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

// Export the main component
export default AppComponent;

// Register the main component
registerRootComponent(AppComponent);