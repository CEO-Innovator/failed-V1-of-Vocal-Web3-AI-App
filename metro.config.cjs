const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add support for TypeScript and additional file extensions
config.resolver.sourceExts.push('tsx', 'ts', 'jsx', 'js');

// Support for web extensions
config.resolver.platforms = ['native', 'android', 'ios', 'web'];

module.exports = config;