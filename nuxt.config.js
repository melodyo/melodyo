import css from './configs/css'
import i18n from './configs/i18n'
import head from './configs/head'
import axios from './configs/axios'
import build from './configs/build'
import plugins from './configs/plugins'
import modules from './configs/modules'
import buildModules from './configs/buildModules'

export default {
	mode: 'spa',

	css,
	i18n,
	head,
	loading: { color: '#fff' },
	axios,
	build,
	modules,
	plugins,
	buildModules
}
