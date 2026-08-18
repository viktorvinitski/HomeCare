const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Drizzle Expo migrations.js imports .sql files directly (see drizzle/migrations.js).
config.resolver.sourceExts.push("sql");

module.exports = config;