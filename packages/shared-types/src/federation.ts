/**
 * ─────────────────────────────────────────────────────────
 * Module Federation Type Contracts
 *
 * These types define the contracts between host and remote
 * MFEs. Both sides import from this package to ensure
 * type-safety across the federation boundary.
 * ─────────────────────────────────────────────────────────
 */

import type { ComponentType, LazyExoticComponent } from "react";

/** Registry of all remote MFE names in the system */
export type RemoteName = "remote_auth";

/** Configuration for a single remote MFE */
export interface RemoteConfig {
  /** Unique name matching the remote's federation config */
  name: RemoteName;
  /** URL to the remote's entry file (remoteEntry.js or mf-manifest.json) */
  entry: string;
  /** Type of module format */
  type: "module" | "global";
}

/** Map of all available remotes and their configurations */
export type RemoteRegistry = Record<RemoteName, RemoteConfig>;

/**
 * Type-safe wrapper for lazy-loaded federated components.
 * Use this to type the result of React.lazy(() => import("remote/Component"))
 */
export type FederatedComponent<P = Record<string, never>> = LazyExoticComponent<ComponentType<P>>;

/** ── Remote Auth Contracts ──────────────────────────── */

/** Props contract for the LoginForm exposed by remote-auth */
export interface LoginFormProps {
  /** Callback fired on successful authentication */
  onLoginSuccess: (token: string) => void;
  /** Callback fired on authentication failure */
  onLoginError?: (error: Error) => void;
  /** Optional redirect URL after successful login */
  redirectUrl?: string;
}

/**
 * Registry of all exposed modules and their prop types.
 * This is the "contract" that the host relies on.
 */
export interface FederatedModules {
  "remote_auth/LoginForm": ComponentType<LoginFormProps>;
}

/** Utility: Extract the props type for a given federated module path */
export type FederatedModuleProps<K extends keyof FederatedModules> =
  FederatedModules[K] extends ComponentType<infer P> ? P : never;
