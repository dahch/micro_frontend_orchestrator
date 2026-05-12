import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";
import { validateEnv } from "@packages/env-validation";
import path from "node:path";

const MONOREPO_ROOT = path.resolve(__dirname, "../../");

export default defineConfig(({ mode }) => {
  // ── Load env from monorepo root & validate (fail-fast) ──
  const rawEnv = {
    ...loadEnv(mode, MONOREPO_ROOT, ""),
    ...loadEnv(mode, process.cwd(), ""),
  };
  const env = validateEnv(rawEnv);

  return {
    plugins: [
      react(),
      tailwindcss(),
      federation({
        name: "host",
        remotes: {
          remote_auth: {
            type: "module",
            name: "remote_auth",
            entry: `${env.VITE_REMOTE_AUTH_URL}/remoteEntry.js`,
          },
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
      port: 5005,
      strictPort: true,
    },
    build: {
      target: "esnext",
    },
  };
});
