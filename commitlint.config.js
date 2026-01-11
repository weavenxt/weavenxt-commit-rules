module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "chore",
        "docs",
        "refactor",
        "perf",
        "test",
        "ci",
        "build",
      ],
    ],
    "subject-case": [2, "never", ["sentence-case", "start-case"]],
  },
};
