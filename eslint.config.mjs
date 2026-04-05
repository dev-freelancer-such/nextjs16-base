// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";

const eslintConfig = defineConfig([...nextVitals, ...nextTs, // Tắt các ESLint rules xung đột với Prettier
prettierConfig, // Chạy Prettier như một ESLint rule → báo lỗi format ngay trong editor
{
  plugins: { prettier: prettierPlugin },
  rules: {
    "prettier/prettier": "warn",
  },
}, // Một số rules hữu ích cho dự án lớn
{
  rules: {
    // Bắt buộc dùng const khi variable không bị reassign
    "prefer-const": "error",
    // Không dùng biến đã khai báo mà không dùng
    "@typescript-eslint/no-unused-vars": [
      "warn",
      { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
    ],
    // Không dùng any
    "@typescript-eslint/no-explicit-any": "warn",
    // Bắt buộc return type cho function export
    "@typescript-eslint/explicit-module-boundary-types": "off",
  },
}, // Override default ignores of eslint-config-next.
globalIgnores([
  ".next/**",
  "out/**",
  "build/**",
  "next-env.d.ts",
  "node_modules/**",
]), ...storybook.configs["flat/recommended"]]);

export default eslintConfig;
