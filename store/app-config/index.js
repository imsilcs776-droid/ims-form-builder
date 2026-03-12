export default {
  namespaced: true,
  state: () => ({
    // Theme Colors
    // Initially this will be blank. Later on when app is initialized we will assign bootstrap colors to this from CSS variables.
    themeColors: {},
    // App Breakpoints
    // Initially this will be blank. Later on when app is initialized we will assign bootstrap breakpoints to this object from CSS variables.
    themeBreakpoints: {},
    app: {
      appName: 'Form Builder', // Will update name in navigation menu (Branding)
      // eslint-disable-next-line global-require
      appLogoImage: require('~/assets/images/logo/logo.svg') // Will update logo in navigation menu (Branding)
    },
    layout: {
      isRTL: false,
      skin: 'light', // light, dark, bordered, semi-dark
      routerTransition: 'zoom-fade', // zoom-fade, slide-fade, fade-bottom, fade, zoom-out, none
      type: 'vertical', // vertical, horizontal
      contentWidth: 'full', // full, boxed
      menu: {
        hidden: false,
        isCollapsed: false
      },
      navbar: {
        // ? For horizontal menu, navbar type will work for navMenu type
        type: 'sticky', // static , sticky , floating, hidden
        backgroundColor: '' // BS color options [primary, success, etc]
      },
      footer: {
        type: 'static' // static, sticky, hidden
      },
      customizer: true,
      enableScrollToTop: true
    }
  }),
  getters: {},
  mutations: {
    TOGGLE_RTL(state) {
      state.layout.isRTL = !state.layout.isRTL
      document.documentElement.setAttribute(
        'dir',
        state.layout.isRTL ? 'rtl' : 'ltr'
      )
    },
    UPDATE_SKIN(state, skin) {
      state.layout.skin = skin

      // Update value in localStorage
      localStorage.setItem('vuexy-skin', skin)

      // Update DOM for dark-layout
      if (skin === 'dark') {
        document.body.classList.add('dark-layout')
      } else if (document.body.className.match('dark-layout')) {
        document.body.classList.remove('dark-layout')
      }
    },
    UPDATE_ROUTER_TRANSITION(state, val) {
      state.layout.routerTransition = val
    },
    UPDATE_LAYOUT_TYPE(state, val) {
      state.layout.type = val
    },
    UPDATE_CONTENT_WIDTH(state, val) {
      state.layout.contentWidth = val
    },
    UPDATE_NAV_MENU_HIDDEN(state, val) {
      state.layout.menu.hidden = val
    },
    UPDATE_NAVBAR_CONFIG(state, obj) {
      Object.assign(state.layout.navbar, obj)
    },
    UPDATE_FOOTER_CONFIG(state, obj) {
      Object.assign(state.layout.footer, obj)
    }
  },
  actions: {}
}
