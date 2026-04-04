const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

// Workspace root — two levels up from apps/mobile
const workspaceRoot = path.resolve(__dirname, "../..");
const projectRoot = __dirname;

const config = getDefaultConfig(projectRoot);

// 1. Watch the whole monorepo
config.watchFolders = [workspaceRoot];

// 2. Let Metro find packages in both roots
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, "node_modules"),
  path.resolve(workspaceRoot, "node_modules"),
];

// 3. Force single instance of react / react-native
config.resolver.extraNodeModules = {
  react: path.resolve(workspaceRoot, "node_modules/react"),
  "react-native": path.resolve(workspaceRoot, "node_modules/react-native"),
};

module.exports = config;
