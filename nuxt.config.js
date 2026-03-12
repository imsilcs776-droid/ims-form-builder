import pkg from './package.json'
export default {
  // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
  ssr: false,
  target: 'static',

  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: 'Form Builder',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' }
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/logoonly.png' }]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
    '~/components/form-builder/assets/fonts/feather/iconfont.css',
    '~/components/form-builder/scss/core.scss',
    '~/assets/scss/style.scss',
    '~/assets/scss/colors/palette.scss',
    '~/components/form-builder/scss/vue/libs/vue-select.scss'
  ],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: ['~/plugins/global-components.js'],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: [
    '~/components/form-builder/dashboard',
    '~/components/form-builder/form-editor',
    '~/components/form-builder/form-preview',
    '~/components/form-builder/flow-editor',
    '~/components/form-builder/field'
  ],

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/eslint
    '@nuxtjs/eslint-module',
    '@nuxtjs/dotenv',
    '@nuxtjs/composition-api/module'
    // '@nuxtjs/ngrok'
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    '@nuxtjs/auth',
    'bootstrap-vue/nuxt',
    'vue-sweetalert2/nuxt',
    [
      'vue-toastification/nuxt',
      {
        icon: false,
        timeout: 3000,
        draggable: false,
        closeButton: false,
        closeOnClick: false,
        hideProgressBar: false,
        transition: 'Vue-Toastification__fade'
      }
    ],
    'nuxtjs-mdi-font',
    'nuxt-i18n'
  ],

  i18n: {
    locales: [
      {
        code: 'en',
        name: 'English',
        file: 'en.js'
      },
      {
        code: 'de',
        name: 'German',
        file: 'de.js'
      },
      {
        code: 'fr',
        name: 'French',
        file: 'fr.js'
      },
      {
        code: 'pt',
        name: 'Portuguese',
        file: 'pt.js'
      }
    ],
    lazy: true,
    langDir: '~/lang/',
    strategy: 'no_prefix',
    defaultLocale: process.env.DEFAULT_LOCALE || 'en'
  },

  loading: { color: '#7a61f9' },
  loadingIndicator: {
    name: '~/loader/index.html'
  },

  toast: {
    position: 'top-center',
    duration: 3000
  },
  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {
    baseURL: process.env.API_URL || 'http://datacore.lanius.tech'
  },

  auth: {
    plugins: ['~/plugins/axios.js'],
    strategies: {
      local: {
        scheme: 'local',
        endpoints: {
          login: {
            url: '/auth/login',
            method: 'post',
            propertyName: 'data.access_token'
          },
          logout: {
            url: '/auth/logout',
            method: 'post'
          },
          user: {
            url: '/auth/current',
            method: 'get',
            propertyName: 'data'
          }
        }
      }
    },
    redirect: {
      login: '/signin',
      logout: '/signin',
      callback: '/signin',
      home: '/dashboard'
    },
    cookie: true,
    rewriteRedirects: false,
    resetOnError: true
  },

  router: {
    middleware: ['auth'],
    mode: 'hash'
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  server: {
    port: process.env.PORT || 8080,
    host: process.env.HOST || '0.0.0.0',
    timing: false
  },
  publicRuntimeConfig: {
    clientVersion: pkg.version
  },
  build: {
    extend(config, { isDev, isClient }) {
      config.resolve.alias.vue = 'vue/dist/vue.common'
    },
    babel: {
      compact: true
    },
    html: {
      minify: {
        continueOnParseError: true
      }
    }
  }
  // ngrok: {
  //   // module options
  //   authtoken: '1nbPXOoCP49HGoBvos6EQW1PSmF_5Qh5paEtx7SMoyf6K1wxk',
  //   auth: 'enggarsaka95:Dirgantara1995',
  //   region: 'eu',
  //   addr: 8000,
  //   proto: 'http'
  // }
}
