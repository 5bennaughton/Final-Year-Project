const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

const config = getDefaultConfig(__dirname);

// Add resolver for react-dom
config.resolver.extraNodeModules = {
  "@": path.resolve(__dirname, "./src"),
  "react-dom": path.resolve(__dirname, "./node_modules/react-native"),
};

config.resolver.sourceExts = [...config.resolver.sourceExts, "css"];

module.exports = withNativeWind(config, { input: "./global.css" });
