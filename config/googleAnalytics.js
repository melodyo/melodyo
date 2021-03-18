require('dotenv').config()

export default {
	id: process.env.GOOGLE_ANALYTICS_ID,
	debug: {
		enabled: true
	}
}
