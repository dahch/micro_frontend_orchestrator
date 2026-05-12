import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";
import path from "node:path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: "remote_auth",
      filename: "remoteEntry.js",
      exposes: {
        "./LoginForm": "./src/features/login/ui/LoginForm.tsx",
      },
      shared: {
        react: { type: "module", singleton: true },
        "react-dom": { type: "module", singleton: true },
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5001,
    strictPort: true,
    cors: {
      origin: "*",
    },
  },
  build: {
    target: "esnext",
  },
});
