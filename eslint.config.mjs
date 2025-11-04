import { fixupPluginRules } from '@eslint/compat'
import eslint from '@eslint/js'
import comments from '@eslint-community/eslint-plugin-eslint-comments/configs'
import prettierConfig from 'eslint-config-prettier'
import arrayFunc from 'eslint-plugin-array-func'
import importX from 'eslint-plugin-import-x'
import jsdoc from 'eslint-plugin-jsdoc'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import node from 'eslint-plugin-n'
import noRelativeImportPaths from 'eslint-plugin-no-relative-import-paths'
import promise from 'eslint-plugin-promise'
import reactPlugin from 'eslint-plugin-react'
import reactCompiler from 'eslint-plugin-react-compiler'
import reactHooks from 'eslint-plugin-react-hooks'
import * as regexp from 'eslint-plugin-regexp'
import security from 'eslint-plugin-security'
import sonarjs from 'eslint-plugin-sonarjs'
import trim from 'eslint-plugin-trim'
import eslintPluginUnicorn from 'eslint-plugin-unicorn'
import unusedImports from 'eslint-plugin-unused-imports'
import tseslint from 'typescript-eslint'
import cspell from '@cspell/eslint-plugin/configs'
import expectType from 'eslint-plugin-expect-type/configs/recommended'
import nextPlugin from '@next/eslint-plugin-next'

export default tseslint.config(
  eslint.configs.recommended,
  {
    ignores: [
      '**/node_modules/**',
      '**/public/**',
      '**/.next/**',
      'next-env.d.ts',
      'eslint.config.mjs',
      'src/lib/utils.ts',
      'src/components/ui/*',
      'postcss.config.mjs',
      'infra/www/**/*',
    ],
  },
  { ...reactPlugin.configs.flat.recommended, settings: { react: { version: 'detect' } } },
  reactCompiler.configs.recommended,
  reactPlugin.configs.flat['jsx-runtime'],
  {
    rules: {
      'react/prop-types': 'off',
      'react/no-unsafe': 'error',
      'react/jsx-no-script-url': 'error',
      'react/jsx-no-constructed-context-values': 'error',
      'react/hook-use-state': 'error',
      'react/jsx-pascal-case': 'error',
      'react/jsx-no-useless-fragment': 'error',
      'react/self-closing-comp': 'error',
      'react/jsx-fragments': 'error',
      'react/jsx-boolean-value': ['error', 'always'],
      'react/jsx-curly-brace-presence': [
        'error',
        {
          props: 'never',
          children: 'never',
        },
      ],
      'react/jsx-sort-props': [
        'error',
        {
          callbacksLast: true,
          shorthandFirst: true,
          ignoreCase: true,
          reservedFirst: true,
        },
      ],
      'react/iframe-missing-sandbox': 'error',
      'react/jsx-no-leaked-render': [
        'error',
        {
          validStrategies: ['coerce', 'ternary'],
        },
      ],
      'react/no-array-index-key': 'error',
    },
  },
  sonarjs.configs.recommended,
  {
    rules: {
      'sonarjs/todo-tag': 'off',
    },
  },
  eslintPluginUnicorn.configs.recommended,
  {
    rules: {
      'unicorn/prevent-abbreviations': [
        'error',
        {
          allowList: {
            env: true,
            Env: true,
            'next-env': true,
            Props: true,
            props: true,
            Params: true,
          },
        },
      ],
      'unicorn/no-null': 'off',
      'unicorn/filename-case': [
        'error',
        {
          case: 'kebabCase',
          ignore: ['^\\$.*\\.tsx?$'],
        },
      ],
      'unicorn/no-keyword-prefix': [
        'error',
        {
          disallowedPrefixes: ['class(?!Name$)', 'new'],
          onlyCamelCase: false,
        },
      ],
    },
  },
  comments.recommended,
  arrayFunc.configs.recommended,
  regexp.configs['flat/recommended'],
  jsdoc.configs['flat/recommended-typescript-error'],
  {
    rules: {
      'jsdoc/require-jsdoc': [
        'error',
        {
          publicOnly: true,
        },
      ],
      'jsdoc/require-param': [
        'error',
        {
          checkDestructuredRoots: false,
        },
      ],
      'jsdoc/require-returns': 'off',
      'jsdoc/multiline-blocks': [
        'error',
        {
          noMultilineBlocks: true,
        },
      ],
    },
  },
  jsxA11y.flatConfigs.strict,
  promise.configs['flat/recommended'],
  trim.configs.flat.recommended,
  node.configs['flat/recommended-script'],
  {
    rules: {
      'n/no-missing-import': 'off',
    },
  },
  security.configs.recommended,
  {
    rules: {
      'security/detect-object-injection': 'off',
    },
  },
  // TypeScript configs
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
    },
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          args: 'all',
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      '@typescript-eslint/no-misused-promises': [
        'error',
        {
          checksVoidReturn: false,
        },
      ],
    },
  },
  expectType,
  // Import configs
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  {
    rules: {
      'import-x/first': 'error',
      'import-x/newline-after-import': 'error',
      'import-x/no-duplicates': 'error',
      'import-x/order': [
        'error',
        {
          pathGroupsExcludedImportTypes: ['builtin', 'object'],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling'],
            'index',
            'object',
            'type',
          ],
          pathGroups: [
            {
              pattern: '{react,react/*,react-dom,react-dom/*,react-native}',
              group: 'builtin',
              position: 'before',
            },
            {
              pattern: '{next,next**/**}',
              group: 'builtin',
              position: 'after',
            },
            {
              pattern: '{react**,react-**/**}',
              group: 'builtin',
              position: 'after',
            },
          ],
        },
      ],
      // TSが行う処理のため無効化
      'import-x/default': 'off',
      'import-x/named': 'off',
      'import-x/namespace': 'off',
      'import-x/no-named-as-default-member': 'off',
      'import-x/no-unresolved': 'off',
      // CI/push 時にのみ実行
      'import-x/no-named-as-default': process.env.CI ? 'error' : 'off',
      'import-x/no-cycle': process.env.CI ? 'error' : 'off',
      'import-x/no-unused-modules': process.env.CI ? 'error' : 'off',
      'import-x/no-deprecated': process.env.CI ? 'error' : 'off',
    },
  },
  {
    plugins: { 'unused-imports': unusedImports },
    rules: {
      'unused-imports/no-unused-imports': process.env.CI ? 'error' : 'off',
      'unused-imports/no-unused-vars': 'error',
    },
  },
  {
    rules: {
      'sort-imports': [
        'error',
        {
          ignoreCase: false,
          ignoreDeclarationSort: true,
          ignoreMemberSort: false,
          memberSyntaxSortOrder: ['none', 'all', 'multiple', 'single'],
          allowSeparatedGroups: true,
        },
      ],
    },
  },
  {
    plugins: { 'no-relative-import-paths': fixupPluginRules(noRelativeImportPaths) },
    rules: {
      'no-relative-import-paths/no-relative-import-paths': 'error',
    },
  },
  // React Hooks configs
  {
    plugins: { 'react-hooks': fixupPluginRules(reactHooks) },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': [
        'error',
        {
          additionalHooks: '(useAnimatedStyle|useDerivedValue|useAnimatedProps)',
          enableDangerousAutofixThisMayCauseInfiniteLoops: true,
        },
      ],
    },
  },
  // Next.js config
  {
    plugins: {
      '@next/next': fixupPluginRules(nextPlugin),
    },
    rules: {
      ...nextPlugin.configs['core-web-vitals'].rules,
    },
  },
  {
    rules: {
      // Pages Router specific rules to disable
      '@next/next/no-document-import-in-page': 'off',
      '@next/next/no-head-import-in-document': 'off',
      '@next/next/no-html-link-for-pages': 'off',
      '@next/next/no-page-custom-font': 'off',
      '@next/next/no-title-in-document-head': 'off',
      '@next/next/no-styled-jsx-in-document': 'off',
      '@next/next/no-duplicate-head': 'off',
      '@next/next/no-before-interactive-script-outside-document': 'off',
    },
  },
  {
    // disable type-aware linting on JS files
    files: ['**/*.js'],
    extends: [tseslint.configs.disableTypeChecked],
  },
  // CSpell
  cspell.recommended,
  {
    rules: {
      '@cspell/spellchecker': [
        'error',
        {
          checkComments: false,
          autoFix: true,
          cspell: {
            words: ['turbopack'],
          },
        },
      ],
    },
  },
  prettierConfig,
)
