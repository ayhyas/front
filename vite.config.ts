import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  publicDir: "public",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  optimizeDeps: {
    exclude: ["lucide-react"],
  },
  server: {
    watch: {
      usePolling: true,
      interval: 100,
    },
    headers: {
      "Service-Worker-Allowed": "/",
    },
    proxy: {
      "/api": {
        //target: "http://52.47.126.236",
        target: "http://localhost:8000",
        //target: "http://localhost:3000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
