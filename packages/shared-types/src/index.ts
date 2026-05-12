/**
 * @packages/shared-types
 * Barrel export for all shared types across the monorepo.
 */
export type {
  RemoteName,
  RemoteConfig,
  RemoteRegistry,
  FederatedComponent,
  LoginFormProps,
  FederatedModules,
  FederatedModuleProps,
} from "./federation";

export type { ClientEnv, ServerEnv, Env } from "./env";
