/** @type {import("@stryker-mutator/api/core").PartialStrykerOptions} */
export default {
  testRunner: "vitest",
  // pnpm does not hoist plugins next to @stryker-mutator/core, so name it.
  plugins: ["@stryker-mutator/vitest-runner"],
  // Tests switch time zones with vi.stubEnv("TZ"), which takes effect only in
  // child processes, not worker threads (the runner's default pool).
  vitest: { pool: "forks" },
  mutate: ["src/**/*.ts", "!src/i18n/**", "!src/index.ts", "!src/types.ts"],
  // TypeScript 7 has no JavaScript API, which Stryker's tsconfig rewriting
  // calls. Pointing at a file that does not exist skips that step; Vitest does
  // not read tsconfig.json, and the sandbox keeps the project layout anyway.
  tsconfigFile: "stryker-skip-tsconfig-rewrite.json",
  reporters: ["clear-text", "progress", "html", "json"],
  htmlReporter: { fileName: "reports/mutation/mutation.html" },
  jsonReporter: { fileName: "reports/mutation/mutation.json" },
  coverageAnalysis: "perTest",
  // CI fails below `break`. Most survivors are equivalent mutants (input
  // guards that only short-circuit to the same Invalid Date or NaN), so the
  // score cannot reach 100.
  thresholds: { high: 90, low: 80, break: 80 },
  incremental: true,
  incrementalFile: "reports/stryker-incremental.json",
};
