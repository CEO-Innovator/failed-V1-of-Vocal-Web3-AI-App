const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');

const projectRoot = path.join(__dirname, '..');
const colorsPath = path.join(projectRoot, 'src', 'config', 'colors.ts');
const textPath = path.join(projectRoot, 'src', 'content', 'text.ts');
const homepagePath = path.join(projectRoot, 'src', 'pages', 'homepage.tsx');
const cssPath = path.join(projectRoot, 'src', 'index.css');
const appJsonPath = path.join(projectRoot, 'app.json');
const mobileAppPath = path.join(projectRoot, 'App.mobile.tsx');

function extractColorsFromTS() {
  const content = fs.readFileSync(colorsPath, 'utf8');
  const colorsMatch = content.match(/export const colors = \{([\s\S]*?)\} as const;/);
  
  if (!colorsMatch) {
    console.error('❌ Could not parse colors from colors.ts');
    return null;
  }

  const colorsContent = colorsMatch[1];
  const colors = {};
  
  // Extract color definitions
  const colorLines = colorsContent.split('\n').filter(line => line.includes(':'));
  colorLines.forEach(line => {
    const match = line.match(/(\w+):\s*['"]([^'"]+)['"]/);
    if (match) {
      colors[match[1]] = match[2];
    }
  });

  return colors;
}

function extractSectionsFromHomepage() {
  const content = fs.readFileSync(homepagePath, 'utf8');
  const sections = [];
  
  // Extract imported sections
  const importMatches = content.match(/import \{ (\w+) \} from ['"](.*?)['"]/g);
  if (importMatches) {
    importMatches.forEach(match => {
      const sectionMatch = match.match(/import \{ (\w+) \}/);
      if (sectionMatch && sectionMatch[1] !== 'React') {
        sections.push(sectionMatch[1]);
      }
    });
  }
  
  return sections;
}

function extractTextContent() {
  const content = fs.readFileSync(textPath, 'utf8');
  const textMatch = content.match(/export const textContent = \{([\s\S]*?)\};/);
  
  if (!textMatch) {
    console.error('❌ Could not parse text content from text.ts');
    return null;
  }
  
  // Extract main sections for mobile
  const sections = {};
  const lines = textMatch[1].split('\n');
  let currentSection = null;
  let braceCount = 0;
  
  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.match(/^\w+:\s*\{/)) {
      currentSection = trimmed.split(':')[0];
      sections[currentSection] = [];
      braceCount = 1;
    } else if (currentSection && braceCount > 0) {
      if (trimmed.includes('{')) braceCount++;
      if (trimmed.includes('}')) braceCount--;
      if (braceCount > 0) {
        sections[currentSection].push(trimmed);
      }
    }
  });
  
  return sections;
}

function generateCSS(colors) {
  const cssTemplate = `@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');
@import "tailwindcss";
@import "./base.css";
@import "./responsive.css";
@import "./components.css";

@theme {
  /* Colors - Auto-generated from src/config/colors.ts */
  --color-black: ${colors.black};
  --color-white: ${colors.white};
  --color-primary-bg: ${colors.primaryBg};
  --color-cyan-blue: ${colors.cyanBlue};
  --color-error: ${colors.error};
  --color-warning: ${colors.warning};
  
  /* Fonts */
  --font-montserrat: "Montserrat", sans-serif;
  --font-sans: "Montserrat", sans-serif;
  
  /* Container Widths */
  --container-wide: 80rem;
  --container-standard: min(1200px, 90vw);
  
  /* Spacing */
  --spacing-section: 4rem;
  --spacing-card: clamp(1.5rem, 4vw, 2.5rem);
  --spacing-grid-gap: clamp(1rem, 4vw, 2rem);
  --spacing-padding-x: clamp(1rem, 4vw, 2rem);
  
  /* Typography */
  --text-hero: clamp(2rem, 8vw, 5rem);
  --text-subtitle: clamp(1.25rem, 5vw, 2.25rem);
  --text-body: clamp(1rem, 3vw, 1.25rem);
  --text-responsive: clamp(1rem, 2.5vw, 1.25rem);
}

* {
  font-family: var(--font-montserrat);
  font-weight: 600;
  box-sizing: border-box;
}

body {
  background: var(--color-primary-bg);
  color: var(--color-white);
  margin: 0;
  padding: 0;
}`;

  fs.writeFileSync(cssPath, cssTemplate);
  console.log('✅ Updated index.css');
}

function generateAppJSON(colors) {
  const appConfig = {
    expo: {
      name: "Vocal Web3",
      slug: "vocal-web3-app",
      version: "1.0.0",
      orientation: "portrait",
      icon: "./assets/icon.png",
      userInterfaceStyle: "dark",
      splash: {
        image: "./assets/splash.png",
        resizeMode: "contain",
        backgroundColor: colors.primaryBg
      },
      assetBundlePatterns: ["**/*"],
      ios: {
        supportsTablet: true,
        bundleIdentifier: "com.vocalweb3.app"
      },
      android: {
        adaptiveIcon: {
          foregroundImage: "./assets/adaptive-icon.png",
          backgroundColor: colors.primaryBg
        },
        package: "com.vocalweb3.app"
      },
      web: {
        favicon: "./assets/favicon.png",
        bundler: "metro"
      },
      plugins: ["expo-router"],
      scheme: "vocal-web3"
    }
  };

  fs.writeFileSync(appJsonPath, JSON.stringify(appConfig, null, 2));
  console.log('✅ Updated app.json');
}

function generateMobileApp(colors, sections, textContent) {
  // Generate sections dynamically based on homepage structure
  const generateSections = () => {
    return sections.map(section => {
      // Hero section is special
      if (section === 'HeroSection') {
        return `        {/* Hero Section */}
        <View style={styles.section}>
          <Text style={styles.title}>{textContent.hero.mainTitle}</Text>
          <Text style={styles.subtitle}>{textContent.hero.subtitle}</Text>
          <Text style={styles.description}>
            Secure, intuitive, and powerful voice commands for Web3 interactions
          </Text>
        </View>`;
      }
      
      // Map section names to display titles and descriptions
      const sectionMap = {
        'HowItWorks': { title: 'How It Works', text: 'Experience seamless Web3 interactions through voice commands' },
        'SupportedFeatures': { title: 'Supported Features', text: 'Comprehensive Web3 functionality at your voice command' },
        'SecurityCompliance': { title: 'Security & Compliance', text: 'Enterprise-grade security for your digital assets' },
        'PricingPlans': { title: 'Pricing Plans', text: 'Choose the plan that fits your needs' },
        'TestSection': { title: 'Test Section', text: 'This is a test section to demonstrate auto-sync functionality' }
      };
      
      const sectionInfo = sectionMap[section] || { 
        title: section.replace(/([A-Z])/g, ' $1').trim(), 
        text: `${section} content` 
      };
      
      return `        {/* ${sectionInfo.title} */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>${sectionInfo.title}</Text>
          <Text style={styles.sectionText}>
            ${sectionInfo.text}
          </Text>
        </View>`;
    }).join('\n\n');
  };

  const mobileTemplate = `import { registerRootComponent } from 'expo';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { textContent } from './src/content/text';
import { colors } from './src/config/colors';

/**
 * Main mobile app component for Vocal Web3
 * Auto-generated from web homepage structure
 * Sections: ${sections.join(', ')}
 */
function AppComponent() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor={colors.primaryBg} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
${generateSections()}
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
registerRootComponent(AppComponent);`;

  fs.writeFileSync(mobileAppPath, mobileTemplate);
  console.log('✅ Updated App.mobile.tsx');
}

function syncAll() {
  console.log('🔄 Auto-syncing from colors.ts, text.ts, and homepage.tsx...');
  
  const colors = extractColorsFromTS();
  if (!colors) return;

  const sections = extractSectionsFromHomepage();
  const textContent = extractTextContent();
  
  console.log('📖 Colors:', colors);
  console.log('📖 Sections:', sections);
  console.log('📖 Text sections:', Object.keys(textContent || {}));
  
  generateCSS(colors);
  generateAppJSON(colors);
  generateMobileApp(colors, sections, textContent);
  
  console.log('✅ All files synchronized!');
}

// Initial sync
syncAll();

// Watch for changes
if (process.argv.includes('--watch')) {
  console.log('👀 Watching colors.ts, text.ts, and homepage.tsx for changes...');
  
  const watchPaths = [colorsPath, textPath, homepagePath];
  chokidar.watch(watchPaths).on('change', (path) => {
    const fileName = path.split('\\').pop() || path.split('/').pop();
    console.log(`🔄 ${fileName} changed, auto-syncing...`);
    syncAll();
  });
}