/**
 * @filename: lint-staged.config.ts
 * @type {import('lint-staged').Configuration}
 */
export default {
  'app/**/*.css': 'stylelint --fix',
  'content/web/css/**/*.md': 'stylelint --fix',
  'content/**/*.md': 'markdownlint-cli2 --fix',
}
