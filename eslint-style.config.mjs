import stylistic from "@stylistic/eslint-plugin";

// Keep this configuration in sync across the Locus repositories.
const codeStyle = {
  files: ["**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}"],
  plugins: { "@stylistic": stylistic },
  rules: {
    curly: ["error", "all"],
    "@stylistic/indent": ["error", 2, { SwitchCase: 1 }],
    "@stylistic/keyword-spacing": ["error", { before: true, after: true }],
    "@stylistic/space-before-blocks": ["error", "always"],
    "@stylistic/block-spacing": ["error", "always"],
    "@stylistic/comma-spacing": ["error", { before: false, after: true }],
    "@stylistic/key-spacing": [
      "error",
      { beforeColon: false, afterColon: true },
    ],
    "@stylistic/space-infix-ops": "error",
    "@stylistic/object-curly-spacing": ["error", "always"],
    "@stylistic/padding-line-between-statements": [
      "error",
      {
        blankLine: "always",
        prev: "*",
        next: ["return", "throw", "if", "for", "while", "switch", "try"],
      },
      { blankLine: "always", prev: "block-like", next: "*" },
      { blankLine: "always", prev: ["const", "let", "var"], next: "*" },
      {
        blankLine: "any",
        prev: ["const", "let", "var"],
        next: ["const", "let", "var"],
      },
    ],
  },
};

export default codeStyle;
