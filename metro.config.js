const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Ensure Metro always resolves node_modules from the project root
// (fixes "Unable to resolve" errors from files in services/, core/, etc.)
config.resolver = {
  ...config.resolver,
  nodeModulesPaths: [
    path.resolve(__dirname, 'node_modules'),
  ],
};

module.exports = withNativeWind(config, { input: './app/global.css' });