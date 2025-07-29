const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');

const projectRoot = path.join(__dirname, '..');
const colorsPath = path.join(projectRoot, 'src', 'config', 'colors.ts');
const cssPath = path.join(projectRoot, 'src', 'index.css');
const appJsonPath = path.join(projectRoot, 'app.json');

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

function syncAll() {
  console.log('🔄 Auto-syncing from colors.ts...');
  
  const colors = extractColorsFromTS();
  if (!colors) return;

  console.log('📖 Colors:', colors);
  
  generateCSS(colors);
  generateAppJSON(colors);
  
  console.log('✅ All files synchronized!');
}

// Initial sync
syncAll();

// Watch for changes
if (process.argv.includes('--watch')) {
  console.log('👀 Watching colors.ts for changes...');
  chokidar.watch(colorsPath).on('change', () => {
    console.log('🔄 colors.ts changed, auto-syncing...');
    syncAll();
  });
}