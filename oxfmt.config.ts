import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 100,
  semi: true,
  singleQuote: false,
  trailingComma: "all",
  // Written by `shadcn add t128n/design/t128n`; formatting it makes the next add duplicate rules.
  ignorePatterns: ["src/styles/global.css"],
});
