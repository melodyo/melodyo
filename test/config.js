import { config } from '@vue/test-utils'

config.mocks = {
	$t: (msg) => {
		if (msg === 'pages.index.services.items') return []
		return msg
	},
	localePath: (url) => url
}
