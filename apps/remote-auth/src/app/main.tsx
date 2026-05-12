import { LoginForm } from "@/features/login/ui/LoginForm";
import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/global.css";

/**
 * Standalone entry point for remote-auth MFE.
 * Used during independent development (pnpm --filter @apps/remote-auth dev).
 * When consumed via Module Federation, only the exposed components are loaded.
 */
const rootEl = document.getElementById("root");

if (!rootEl) {
  throw new Error("Root element not found.");
}

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <div className="flex min-h-dvh flex-1 items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-2xl font-bold text-surface-50">
            Remote Auth — Standalone
          </h1>
          <p className="text-sm text-surface-400">
            Development mode. This component is exposed via Module Federation.
          </p>
        </div>
        <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-8 shadow-xl">
          <LoginForm
            onLoginSuccess={(token) => {
              // eslint-disable-next-line no-console
              console.log("Standalone login success:", token);
              alert("Login successful! Token: " + token.substring(0, 20) + "...");
            }}
            onLoginError={(error) => {
              console.error("Login error:", error);
            }}
          />
        </div>
      </div>
    </div>
  </React.StrictMode>
);
