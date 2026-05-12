/// <reference types="vite/client" />

/**
 * Module Federation remote declarations.
 * These provide TypeScript support for dynamically imported
 * federated modules. The actual type contracts are enforced
 * via @packages/shared-types.
 */
declare module "remote_auth/LoginForm" {
  import type { LoginFormProps } from "@packages/shared-types";
  import type { ComponentType } from "react";
  const LoginForm: ComponentType<LoginFormProps>;
  export default LoginForm;
}
