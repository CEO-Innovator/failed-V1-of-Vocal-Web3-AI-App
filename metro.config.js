import { getDefaultConfig } from 'expo/metro-config.js';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = dirname(fileURLToPath(import.meta.url));
const config = getDefaultConfig(__dirname);
// Add support for TypeScript and additional file extensions
config.resolver.sourceExts.push('tsx', 'ts', 'jsx', 'js');
// Support for web extensions
config.resolver.platforms = ['native', 'android', 'ios', 'web'];
export default config;