/**
 * Shared Lib — Utility functions
 * FSD Layer: shared/lib
 *
 * Business-agnostic utilities used across the host app.
 */

/**
 * Conditionally join class names, filtering out falsy values.
 */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Type-safe wrapper for accessing VITE_ env vars.
 * Falls back to empty string to avoid runtime errors.
 */
export function getEnvVar(key: string): string {
  return (import.meta.env[key] as string) ?? "";
}
