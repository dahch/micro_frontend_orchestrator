/**
 * Re-export environment types from @packages/env-validation.
 * This provides a single import point for consumers that
 * need env types without the validation runtime.
 */
export type { ClientEnv, ServerEnv, Env } from "@packages/env-validation";
