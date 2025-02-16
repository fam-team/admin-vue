import { fileURLToPath, URL } from "node:url";

import { PrimeVueResolver } from "@primevue/auto-import-resolver";
import vue from "@vitejs/plugin-vue";
import Components from "unplugin-vue-components/vite";
import { defineConfig } from "vite";
// import vercel from "vite-plugin-vercel";

// https://vitejs.dev/config/
export default defineConfig({
  optimizeDeps: {
    noDiscovery: true,
  },
  server: {
    port: 3000,
    hmr: true, // Hot module replacement
    proxy: {
      "/api": {
        target: "https://admin-node-git-master-fam-teams-projects.vercel.app/", // Replace with your backend URL
        changeOrigin: true,
        secure: false, // Set to true if your backend uses HTTPS
        // rewrite: (path) => path.replace(/^\/api/, ""), // Remove /api prefix if needed
      },
    },
  },
  base: "./", // Ensures proper asset loading
  build: {
    outDir: "dist",
  },
  plugins: [
    vue(),
    // vercel(),
    Components({
      resolvers: [PrimeVueResolver()],
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
