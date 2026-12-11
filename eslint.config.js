import js from '@eslint/js';
import globals from 'globals';
import security from 'eslint-plugin-security';
import noUnsanitized from 'eslint-plugin-no-unsanitized';

const browserFiles = ['src/js/**/*.js'];

export default [
  {
    ignores: ['dist/**', 'node_modules/**']
  },
  {
    files: browserFiles,
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser
    },
    plugins: {
      security,
      'no-unsanitized': noUnsanitized
    },
    rules: {
      ...js.configs.recommended.rules,
      'no-eval': 'error',
      'no-new-func': 'error',
      'no-script-url': 'error',
      'no-unsanitized/method': 'error',
      'no-unsanitized/property': 'error',
      'security/detect-eval-with-expression': 'error',
      'security/detect-non-literal-regexp': 'warn',
      'security/detect-object-injection': 'warn',
      'security/detect-unsafe-regex': 'warn',
      'no-restricted-syntax': [
        'error',
        {
          selector: "CallExpression[callee.object.name='document'][callee.property.name='write']",
          message: 'document.write is prohibited.'
        },
        {
          selector: "CallExpression[callee.name='eval']",
          message: 'Dynamic eval is prohibited.'
        },
        {
          selector: "NewExpression[callee.name='Function']",
          message: 'Dynamic Function construction is prohibited.'
        }
      ]
    }
  },
  {
    files: [
      'src/js/icons.js',
      'src/js/components/advanced-inputs.js',
      'src/js/components/workflow-components.js'
    ],
    rules: {
      // These modules use innerHTML only after SVG, rich-text, or code-output sanitization.
      'no-unsanitized/property': 'off'
    }
  }
];
