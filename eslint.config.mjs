import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettierConfig from 'eslint-config-prettier';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import prettier from 'eslint-plugin-prettier';
import sonarjs from 'eslint-plugin-sonarjs';

const jsxA11yRecommended = jsxA11y.configs.recommended;
const sonarjsRecommended = sonarjs.configs.recommended;

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: {
      sonarjs,
    },
    rules: {
      ...sonarjsRecommended.rules,
      'sonarjs/no-duplicate-string': 'warn',
      'sonarjs/cognitive-complexity': ['warn', 15],
    },
  },
  {
    rules: {
      ...jsxA11yRecommended.rules,
      'jsx-a11y/anchor-is-valid': 'warn',
    },
    ...(jsxA11yRecommended.settings
      ? {
          settings: jsxA11yRecommended.settings,
        }
      : {}),
    ...(jsxA11yRecommended.parserOptions
      ? {
          languageOptions: {
            parserOptions: jsxA11yRecommended.parserOptions,
          },
        }
      : {}),
  },
  {
    rules: {
      ...prettierConfig.rules,
    },
  },
  {
    plugins: {
      prettier,
    },
    rules: {
      'prettier/prettier': 'error',
      'no-unused-vars': 'off',
      'no-console': 'warn',
      'react-hooks/set-state-in-effect': 'off',
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
