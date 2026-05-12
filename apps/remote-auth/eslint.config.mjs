import { reactConfig } from "@config/eslint-preset/react";

export default [
  ...reactConfig,
  {
    rules: {
      // Remote-auth specific rule overrides (if any)
    },
  },
];
