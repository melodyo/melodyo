import css from './configs/css'
import head from './configs/head'
import modules from './configs/modules'
import buildModules from './configs/buildModules'

export default {
  mode: 'spa',

  css,
  head,
  loading: { color: '#fff' },
  modules,
  plugins: [],
  buildModules,
  /*
   ** Axios module configuration
   ** See https://axios.nuxtjs.org/options
   */
  axios: {},
  /*
   ** Build configuration
   */
  build: {
    /*
     ** You can extend webpack config here
     */
    extend(config, ctx) {}
  }
}
