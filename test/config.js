import { config } from '@vue/test-utils'

config.mocks = {
	$t: (msg) => {
		if (msg === 'pages.index.team.members') { return [] }
		if (msg === 'pages.index.services.items') { return [] }
		if (msg === 'pages.index.testimonials.details') { return [] }
		return msg
	},
	localePath: url => url
}
