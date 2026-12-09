import js from "@eslint/js";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
        localStorage: "readonly",
        location: "readonly",
        navigator: "readonly",
        URLSearchParams: "readonly",
        CustomEvent: "readonly",
        dispatchEvent: "readonly",
        process: "readonly",
        module: "readonly",
        require: "readonly",
        self: "readonly",
        caches: "readonly",
        fetch: "readonly",
        console: "readonly",
      },
    },
    rules: {
      "no-console": "warn",
      "no-unused-vars": ["warn", { argsIgnorePattern: "^e" }],
      semi: ["error", "always"],
      quotes: ["error", "single"],
    },
  },
  {
    ignores: [
      "node_modules/",
      "dist/",
      "build/",
      "unity/",
      "production/",
      "mobile/platforms/",
      ".claude/docs/",
    ],
  },
];
