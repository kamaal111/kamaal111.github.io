import js from '@eslint/js';
import ts from 'typescript-eslint';
import react from 'eslint-plugin-react';
import imports from 'eslint-plugin-import';
import promise from 'eslint-plugin-promise';
import node from 'eslint-plugin-n';
import stylistic from '@stylistic/eslint-plugin';

export default ts.config({
  files: ['src/**/*.{ts,tsx}'],
  extends: [
    js.configs.recommended,
    ...ts.configs.recommendedTypeChecked,
    react.configs.flat.recommended,
    react.configs.flat['jsx-runtime'],
    promise.configs['flat/recommended'],
  ],
  languageOptions: { parserOptions: { projectService: true } },
  settings: { react: { version: 'detect' } },
  plugins: { import: imports, n: node, '@stylistic': stylistic },
  rules: {
    '@stylistic/semi': ['error', 'always'],
    'import/first': 'error',
    'import/no-duplicates': 'error',
    'n/no-deprecated-api': 'error',
  },
});
