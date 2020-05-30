import css from './configs/css'
import head from './configs/head'
import axios from './configs/axios'
import build from './configs/build'
import plugins from './configs/plugins'
import modules from './configs/modules'
import buildModules from './configs/buildModules'

export default {
  mode: 'spa',

  css,
  head,
  loading: { color: '#fff' },
  axios,
  build,
  modules,
  plugins,
  buildModules
}
