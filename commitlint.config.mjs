// Commit messages follow Conventional Commits (https://www.conventionalcommits.org),
// because semantic-release reads them to decide the next version:
//
//   fix: / perf: / revert:      -> patch
//   feat:                        -> minor
//   `!` or a BREAKING CHANGE footer -> major
//   docs:, chore:, ci:, test:, refactor:, style:, build: -> no release
//
// Checked locally by .husky/commit-msg and on every pull request by CI.

/** @type {import('@commitlint/types').UserConfig} */
const config = {
  extends: ["@commitlint/config-conventional"],
};

export default config;
