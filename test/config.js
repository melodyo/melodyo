import { config } from '@vue/test-utils'

config.mocks = {
	$t: (msg) => {
		if (msg === 'pages.index.services.items') return []
		if (msg === 'pages.index.team.members') return []
		return msg
	},
	localePath: (url) => url
}
