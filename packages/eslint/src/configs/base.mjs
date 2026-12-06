import path from "node:path";

import js from "@eslint/js";
import { createTypeScriptImportResolver } from "eslint-import-resolver-typescript";
import { importX } from "eslint-plugin-import-x";
import prettierPlugin from "eslint-plugin-prettier/recommended";
import promisePlugin from "eslint-plugin-promise";
import simpleImportSortPlugin from "eslint-plugin-simple-import-sort";
import sonarjsPlugin from "eslint-plugin-sonarjs";
import globals from "globals";
import tseslint from "typescript-eslint";

const repoRoot = path.resolve(import.meta.dirname, "../../");

export default [
  /* eslint */
  js.configs.recommended,
  {
    ignores: [
      "coverage/*",
      "dist/*",
      ".turbo/*",
      "coverage/*",
      "test-results/*",
    ],
  },

  {
    rules: {
      curly: "error",
    },
  },

  /* cjs */
  {
    files: ["**/*.cjs", ".*.cjs"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.node,
      },
    },
  },

  /* typescript-eslint */
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/array-type": ["error", { default: "generic" }],
      "@typescript-eslint/ban-ts-comment": [
        "error",
        { "ts-ignore": "allow-with-description" },
      ],
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", ignoreRestSiblings: true },
      ],
    },
  },

  /* eslint-plugin-promise */
  promisePlugin.configs["flat/recommended"],

  /* eslint-plugin-simple-import-sort */
  {
    plugins: {
      "simple-import-sort": simpleImportSortPlugin,
    },
    rules: {
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
    },
  },

  /* eslint-plugin-import-x */
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  {
    rules: {
      "import-x/no-named-as-default-member": "off",
    },
    settings: {
      // 1. Disable the legacy 'node' resolver string from flatConfigs.recommended
      "import-x/resolver": null,

      // 2. Use the modern resolver-next array with TypeScript + built-in Node resolver
      "import-x/resolver-next": [
        createTypeScriptImportResolver({
          alwaysTryTypes: true,
          project: [
            path.join(repoRoot, "tsconfig.json"),
            path.join(repoRoot, "packages/*/tsconfig.json"),
            path.join(repoRoot, "apps/*/tsconfig.json"),
            path.join(repoRoot, "turbo/*/tsconfig.json"),
          ],
        }),
        importX.createNodeResolver(),
      ],
    },
  },

  // If you have custom rules configured as 'import/...', alias the plugin key as 'import' so you don't have to rename every rule:
  {
    plugins: {
      import: importX,
    },
    rules: {
      "import/first": "error",
      "import/newline-after-import": "error",
      "import/no-duplicates": "error",
    },
  },

  /* eslint-plugin-sonarjs */
  sonarjsPlugin.configs.recommended,

  /* eslint-plugin-prettier */
  prettierPlugin,
];
