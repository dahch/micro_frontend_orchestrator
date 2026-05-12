import type { LoginFormProps } from "@packages/shared-types";
import { useState } from "react";

/**
 * LoginForm — Exposed Federated Component
 * FSD Layer: features/login/ui
 *
 * This is the component exposed via Module Federation.
 * Its props contract is defined in @packages/shared-types
 * ensuring type-safety across the MFE boundary.
 */
export function LoginForm({
  onLoginSuccess,
  onLoginError,
  redirectUrl: _redirectUrl,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // Simulated auth — replace with real API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (email && password.length >= 6) {
        const mockToken = btoa(JSON.stringify({ email, exp: Date.now() + 3600000 }));
        onLoginSuccess(mockToken);
      } else {
        throw new Error("Invalid credentials. Password must be at least 6 characters.");
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Unknown error");
      setError(error.message);
      onLoginError?.(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-2">
      {/* Email Field */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="login-email"
          className="text-sm font-medium text-surface-300"
        >
          Email
        </label>
        <input
          id="login-email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 rounded-xl border border-surface-700 bg-surface-800/60 px-5 text-sm text-surface-100 placeholder:text-surface-500 transition-all duration-200 focus:border-primary-500 focus:bg-surface-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
        />
      </div>

      {/* Password Field */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="login-password"
          className="text-sm font-medium text-surface-300"
        >
          Password
        </label>
        <input
          id="login-password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-12 rounded-xl border border-surface-700 bg-surface-800/60 px-5 text-sm text-surface-100 placeholder:text-surface-500 transition-all duration-200 focus:border-primary-500 focus:bg-surface-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="animate-fade-in rounded-xl border border-error/20 bg-error/5 px-5 py-4 text-sm text-error">
          {error}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="mt-2 flex h-12 items-center justify-center rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:from-primary-400 hover:to-primary-500 hover:shadow-lg hover:shadow-primary-950/30 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            <span>Signing in…</span>
          </div>
        ) : (
          "Sign In"
        )}
      </button>

      {/* Divider */}
      <div className="relative my-3">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-surface-800" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-surface-900/50 px-4 text-surface-500">
            Federated via Module Federation
          </span>
        </div>
      </div>
    </form>
  );
}

export default LoginForm;
