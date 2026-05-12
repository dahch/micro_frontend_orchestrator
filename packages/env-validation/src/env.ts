/**
 * ─────────────────────────────────────────────────────────
 * @packages/env-validation
 *
 * Build-time environment variable validation using Zod.
 * Single-file module to avoid Node ESM resolution issues
 * when imported from vite.config.ts.
 *
 * Usage in vite.config.ts:
 *   import { loadEnv } from "vite";
 *   import { validateEnv } from "@packages/env-validation";
 *
 *   export default defineConfig(({ mode }) => {
 *     const rawEnv = loadEnv(mode, process.cwd(), "");
 *     const env = validateEnv(rawEnv);
 *   });
 * ─────────────────────────────────────────────────────────
 */

import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

// ── Zod Schemas ──────────────────────────────────────────

/** Client-side env vars (prefixed with VITE_, bundled into the browser) */
export const clientSchema = {
  VITE_REMOTE_AUTH_URL: z
    .string()
    .url("VITE_REMOTE_AUTH_URL must be a valid URL")
    .describe("URL where the remote-auth MFE is served"),

  VITE_APP_TITLE: z
    .string()
    .min(1, "VITE_APP_TITLE cannot be empty")
    .default("MFE Orchestrator")
    .describe("Application title displayed in the browser tab"),
};

/** Server-side env vars (never exposed to the client bundle) */
export const serverSchema = {
  API_BASE_URL: z
    .string()
    .url("API_BASE_URL must be a valid URL")
    .optional()
    .describe("Base URL for the backend API"),

  API_SECRET_KEY: z
    .string()
    .min(8, "API_SECRET_KEY must be at least 8 characters")
    .optional()
    .describe("Secret key for server-to-server API auth"),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development")
    .describe("Current runtime environment"),
};

/** Combined schema for full validation */
export const envSchema = z.object({
  ...clientSchema,
  ...serverSchema,
});

// ── Inferred Types ───────────────────────────────────────

export type ClientEnv = {
  [K in keyof typeof clientSchema]: z.infer<(typeof clientSchema)[K]>;
};

export type ServerEnv = {
  [K in keyof typeof serverSchema]: z.infer<(typeof serverSchema)[K]>;
};

export type Env = ClientEnv & ServerEnv;

// ── Env Factories ────────────────────────────────────────

export function createClientEnv(runtimeEnv: Record<string, string | undefined>) {
  return createEnv({
    clientPrefix: "VITE_",
    client: clientSchema,
    runtimeEnv,
    emptyStringAsUndefined: true,
  });
}

export function createServerEnv(runtimeEnv: Record<string, string | undefined>) {
  return createEnv({
    server: serverSchema,
    runtimeEnv,
    emptyStringAsUndefined: true,
  });
}

// ── Main Validator ───────────────────────────────────────

/**
 * Validates ALL environment variables (client + server) at build time.
 * If any variable is missing or invalid, throws immediately with a
 * clear Zod error message.
 */
export function validateEnv(rawEnv: Record<string, string | undefined>) {
  const mergedEnv = { ...process.env, ...rawEnv };
  const clientEnv = createClientEnv(mergedEnv);
  const serverEnv = createServerEnv(mergedEnv);

  return { ...clientEnv, ...serverEnv };
}

export type ValidatedEnv = ReturnType<typeof validateEnv>;
