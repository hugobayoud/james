module.exports = {
  extends: ["next/core-web-vitals", "plugin:@typescript-eslint/recommended"],
  parser: "@typescript-eslint/parser",
  rules: { "@typescript-eslint/no-explicit-any": "error" },
  ignorePatterns: ["node_modules", ".next", "dist", "build", "coverage"],
};
