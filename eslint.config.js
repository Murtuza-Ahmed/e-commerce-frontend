import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

// S4: type-checked rules are warn-mode for now. The 54 pre-existing
// type-aware findings are tracked in the S4 final report and fixed in a
// later behavior-touching phase; keeping them visible as warnings makes
// new findings obvious without blocking this quality-gates phase.
const typeCheckedWarnRules = {
  "@typescript-eslint/await-thenable": "warn",
  "@typescript-eslint/no-array-delete": "warn",
  "@typescript-eslint/no-base-to-string": "warn",
  "@typescript-eslint/no-duplicate-type-constituents": "warn",
  "@typescript-eslint/no-floating-promises": "warn",
  "@typescript-eslint/no-for-in-array": "warn",
  "@typescript-eslint/no-implied-eval": "warn",
  "@typescript-eslint/no-misused-promises": "warn",
  "@typescript-eslint/no-redundant-type-constituents": "warn",
  "@typescript-eslint/no-unnecessary-type-assertion": "warn",
  "@typescript-eslint/no-unsafe-argument": "warn",
  "@typescript-eslint/no-unsafe-assignment": "warn",
  "@typescript-eslint/no-unsafe-call": "warn",
  "@typescript-eslint/no-unsafe-enum-comparison": "warn",
  "@typescript-eslint/no-unsafe-member-access": "warn",
  "@typescript-eslint/no-unsafe-return": "warn",
  "@typescript-eslint/no-unsafe-unary-minus": "warn",
  "@typescript-eslint/only-throw-error": "warn",
  "@typescript-eslint/prefer-promise-reject-errors": "warn",
  "@typescript-eslint/require-await": "warn",
  "@typescript-eslint/restrict-plus-operands": "warn",
  "@typescript-eslint/restrict-template-expressions": "warn",
  "@typescript-eslint/unbound-method": "warn",
};

const sharedRules = {
  ...reactHooks.configs.recommended.rules,
  "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
  "@typescript-eslint/no-unused-vars": [
    "error",
    { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
  ],
};

export default tseslint.config(
  { ignores: ["dist", "dist-ssr"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommendedTypeChecked],
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...sharedRules,
      ...typeCheckedWarnRules,
    },
  },
  {
    // Root tooling configs are outside tsconfig.app.json's src project;
    // lint them with the non-type-checked recommended set.
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.node,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: sharedRules,
  },
);
