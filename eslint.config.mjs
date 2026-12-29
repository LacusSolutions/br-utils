import anyConfig from 'eslint-config-any';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  ...anyConfig.browser({
    ignores: [...anyConfig.files.ignores, '**/.astro/**', '**/.docusaurus/**'],
  }),
  {
    name: 'br-utils/ci-scripts',
    files: ['.github/scripts/**/*.js'],
    extends: [anyConfig.environments.node, anyConfig.environments.commonjs],
    rules: {
      'no-console': 'off',
    },
  },
]);
