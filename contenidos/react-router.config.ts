import type { Config } from "react-router";

export default {
  // Server-side build configuration
  serverBuildFile: "build/server/index.js",
  // Browser-side build configuration
  browserBuildDirectory: "build/client",
  // Public assets directory
  publicPath: "/build/",
  // Server-side rendering
  serverModuleFormat: "esm",
  // Development server configuration
  dev: {
    port: 3002,
  },
} satisfies Config;
