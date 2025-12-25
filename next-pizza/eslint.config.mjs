import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import stylisticJs from '@stylistic/eslint-plugin-js'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
  {
    plugins: {
      '@stylistic/js': stylisticJs,
    },
    rules: {
      '@next/next/no-img-element': 'off',
      // Отключаем точки с запятой
      '@stylistic/js/semi': ['error', 'never'],
      
      // Дополнительные стилистические правила (опционально)
      '@stylistic/js/quotes': ['error', 'single'],
      '@stylistic/js/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/js/indent': ['error', 2],
      '@stylistic/js/space-before-function-paren': ['error', 'always'],
      '@stylistic/js/space-before-blocks': ['error', 'always'],

      // 'jsx-a11y/alt-text': 'off',
    },
  },
])

export default eslintConfig