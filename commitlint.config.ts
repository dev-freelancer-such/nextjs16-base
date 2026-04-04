import type { UserConfig } from "@commitlint/types";

const config: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat", // tính năng mới
        "fix", // sửa bug
        "docs", // thay đổi tài liệu
        "style", // format, thiếu dấu chấm phẩy, v.v. (không ảnh hưởng logic)
        "refactor", // tái cấu trúc code
        "perf", // cải thiện hiệu năng
        "test", // thêm/sửa test
        "chore", // cập nhật build tools, deps (không ảnh hưởng src)
        "revert", // revert commit trước
        "ci", // thay đổi CI/CD
      ],
    ],
    "subject-case": [2, "always", "lower-case"],
    "subject-empty": [2, "never"],
    "subject-full-stop": [2, "never", "."],
    "header-max-length": [2, "always", 100],
    "body-leading-blank": [1, "always"],
    "footer-leading-blank": [1, "always"],
  },
};

export default config;
