import type { LoginFormProps } from "@packages/shared-types";
import React, { Suspense } from "react";

/**
 * Lazily load the federated LoginForm from remote-auth.
 * React.lazy + Suspense handles the async chunk loading.
 * The type declaration in vite-env.d.ts ensures type safety.
 */
const RemoteLoginForm = React.lazy(() => import("remote_auth/LoginForm"));

/**
 * Fallback UI while the federated module loads
 */
function LoadingFallback() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-500/30 border-t-primary-500" />
      <p className="text-sm text-surface-400">Loading Auth Module...</p>
    </div>
  );
}

/**
 * Error fallback when the remote MFE is unavailable
 */
function ErrorFallback({ error }: { error: Error }) {
  return (
    <div className="rounded-2xl border border-error/20 bg-error/5 p-10 text-center">
      <div className="mb-4 text-4xl">⚠️</div>
      <h3 className="mb-3 text-lg font-semibold text-error">
        Auth Module Unavailable
      </h3>
      <p className="mb-5 text-sm leading-relaxed text-surface-400">
        The remote authentication module could not be loaded. Ensure{" "}
        <code className="rounded bg-surface-800 px-1.5 py-0.5 font-mono text-xs">
          remote-auth
        </code>{" "}
        is running.
      </p>
      <code className="block rounded-lg bg-surface-800/60 px-5 py-3 font-mono text-xs text-surface-500">
        {error.message}
      </code>
    </div>
  );
}

/**
 * Auth Page
 * FSD Layer: pages/auth
 *
 * Composes the federated LoginForm from remote-auth MFE.
 * Wraps it with Suspense for loading states and an error
 * boundary for resilience when the remote is unavailable.
 */
export function AuthPage() {
  const [error, setError] = React.useState<Error | null>(null);

  const handleLoginSuccess: LoginFormProps["onLoginSuccess"] = (token) => {
    // eslint-disable-next-line no-console
    console.log("Login successful, token received:", token.substring(0, 10) + "...");
  };

  const handleLoginError: LoginFormProps["onLoginError"] = (err) => {
    console.error("Login failed:", err);
    setError(err);
  };

  if (error) {
    return (
      <div className="mx-auto w-full max-w-lg animate-fade-in px-8 py-20">
        <ErrorFallback error={error} />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-lg animate-fade-in px-8 py-20">
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-3xl font-bold text-surface-50">Authentication</h1>
        <p className="leading-relaxed text-surface-400">
          This page loads the login form from the{" "}
          <code className="rounded bg-surface-800 px-2 py-1 font-mono text-xs text-primary-300">
            remote-auth
          </code>{" "}
          micro-frontend via Module Federation.
        </p>
      </div>

      <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-10 shadow-xl">
        <Suspense fallback={<LoadingFallback />}>
          <RemoteLoginForm
            onLoginSuccess={handleLoginSuccess}
            onLoginError={handleLoginError}
            redirectUrl="/"
          />
        </Suspense>
      </div>
    </div>
  );
}
