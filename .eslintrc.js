module.exports = {
	root: true,
	env: {
		node: true,
		browser: true
	},
	parserOptions: {
		parser: '@babel/eslint-parser',
		requireConfigFile: false
	},
	extends: [
		'@nuxtjs',
		'plugin:nuxt/recommended'
	],
	plugins: [
	],
	rules: {
		indent: ['error', 'tab'],
		'vue/html-indent': ['error', 'tab'],
		'vue/multi-word-component-names': 0,
		'no-tabs': ['error', { allowIndentationTabs: true }],
		'space-before-function-paren': ['error', 'never'],
		'vue/html-self-closing': [
			'error',
			{
				html: {
					void: 'always',
					normal: 'always',
					component: 'always'
				},
				svg: 'always',
				math: 'always'
			}
		],
		'vue/no-v-html': 0
	}
}
