import js from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  { ignores: ['dist/', 'src/wasm_exec.js'] },
  js.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  stylistic.configs.customize({ braceStyle: '1tbs', arrowParens: true, quoteProps: 'as-needed' }),
  {
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      'vue/v-bind-style': ['error', 'longform'],
      'vue/v-on-style': ['error', 'longform'],
      'vue/v-slot-style': ['error', 'longform'],
    },
  },
]
