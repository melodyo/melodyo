import head from './configs/head'
import modules from './configs/modules'
import buildModules from './configs/buildModules'

export default {
  mode: 'spa',

  head,
  loading: { color: '#fff' },
  css: [],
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
