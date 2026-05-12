import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";

/**
 * @config/eslint-preset — Base configuration
 * TypeScript-first ESLint flat config for all packages.
 */
export const baseConfig = tseslint.config(
  {
    ignores: ["dist/", "node_modules/", ".turbo/", "*.config.*"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.es2022,
      },
      ecmaVersion: 2022,
      sourceType: "module",
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        { prefer: "type-imports" },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
    },
  }
);
