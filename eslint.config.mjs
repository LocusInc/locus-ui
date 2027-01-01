import tsParser from "@typescript-eslint/parser";
import codeStyle from "./eslint-style.config.mjs";

const eslintConfig = [
  { ignores: ["**/.next/**", "**/out/**", "**/dist/**", "**/build/**", "**/next-env.d.ts"] },
  {
    files: ["**/*.jsx"],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
  },
  {
    files: ["**/*.{ts,tsx,mts,cts}"],
    languageOptions: { parser: tsParser },
  },
  codeStyle,
];

export default eslintConfig;
