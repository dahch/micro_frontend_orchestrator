import { baseConfig } from "./base.mjs";
import globals from "globals";

/**
 * @config/eslint-preset — React configuration
 * Extends the base config with React-specific settings.
 *
 * Note: react-hooks and react-refresh plugins are installed
 * by the consuming app (they're peer deps of Vite React template).
 */
export const reactConfig = [
  ...baseConfig,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        version: "detect",
      },
    },
    rules: {
      // React-specific overrides
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
];
