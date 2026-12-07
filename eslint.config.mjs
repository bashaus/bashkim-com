// @ts-check

import eslintConfig from "@bashkim-com/eslint";

export default [
  ...eslintConfig.configs.base,
  {
    ignores: ["coverage/*", "lhci-results/*", "packages/*"],
  },
];
