import css from './configs/css'
import i18n from './configs/i18n'
import head from './configs/head'
import axios from './configs/axios'
import build from './configs/build'
import plugins from './configs/plugins'
import modules from './configs/modules'
import buildModules from './configs/buildModules'

export default {
	mode: 'universal',
	target: 'static',

	css,
	i18n,
	head,
	axios,
	build,
	modules,
	plugins,
	buildModules,

	loading: { color: '#fff' }
}
