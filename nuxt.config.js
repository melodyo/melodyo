import css from './config/css'
import gtm from './config/gtm'
import i18n from './config/i18n'
import head from './config/head'
import axios from './config/axios'
import build from './config/build'
import plugins from './config/plugins'
import modules from './config/modules'
import buildModules from './config/buildModules'
import googleAnalytics from './config/googleAnalytics'

export default {
	ssr: true,
	target: 'server',

	css,
	gtm,
	i18n,
	head,
	axios,
	build,
	modules,
	plugins,
	buildModules,
	googleAnalytics,

	loading: { color: '#fff' }
}
