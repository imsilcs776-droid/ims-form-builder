<template>
  <!-- class h-100 has been deleted, 
    because there are special needs for successfully page 
    to set height fit to content -->
  <div id="app" :class="[skinClasses]">
    <b-overlay
      :show="onSaving"
      spinner-small
      spinner-variant="primary"
      spinner-type="grow"
      rounded="sm"
      no-wrap
      fixed
    ></b-overlay>
    <component :is="layout">
      <router-view />
    </component>
  </div>
</template>

<script>
/* eslint-disable */
import store from '~/store'
import { useWindowSize, useCssVar } from '@vueuse/core'
import { watch } from '@nuxtjs/composition-api'
// import { provideToast } from 'vue-toastification/composition'
import useAppConfig from '~/components/form-builder/app-config/useAppConfig'

const LayoutVertical = () => import('~/layouts/vertical.vue')
const LayoutHorizontal = () => import('~/layouts/horizontal.vue')
// const LayoutFull = () => import('~/layouts/full.vue')

export default {
  components: {
    // Layouts
    LayoutHorizontal,
    LayoutVertical
    // LayoutFull,
  },
  // mixins: [themeConfig],
  setup() {
    const { skin, skinClasses } = useAppConfig()
    const { enableScrollToTop } = store().state.appConfig.layout

    // If skin is dark when initialized => Add class to body
    if (skin.value === 'dark') {
      document.body.classList.add('dark-layout')
    }

    // Provide toast for Composition API usage
    // This for those apps/components which uses composition API
    // Demos will still use Options API for ease
    // provideToast({
    //   hideProgressBar: true,
    //   closeOnClick: false,
    //   closeButton: false,
    //   icon: false,
    //   timeout: 3000,
    //   transition: 'Vue-Toastification__fade'
    // })

    // Set Window Width in store
    store().commit('app/UPDATE_WINDOW_WIDTH', window.innerWidth)
    const { width: windowWidth } = useWindowSize()
    watch(windowWidth, val => {
      store().commit('app/UPDATE_WINDOW_WIDTH', val)
    })

    return {
      skinClasses,
      enableScrollToTop
    }
  },
  // ! We can move this computed: layout & contentLayoutType once we get to use Vue 3
  // Currently, router.currentRoute is not reactive and doesn't trigger any change
  computed: {
    layout() {
      if (this.$route.meta.layout === 'full') {
        return 'layout-full'
      }
      return `layout-${this.contentLayoutType}`
    },
    onSaving() {
      return this.$store.state.loading
    },
    contentLayoutType() {
      return this.$store.state.appConfig.layout.type
    }
  },
  beforeCreate() {
    // Set colors in theme
    const colors = [
      'primary',
      'secondary',
      'success',
      'info',
      'warning',
      'danger',
      'light',
      'dark'
    ]
    const { themeColors } = this.$store.state.appConfig
    const { themeBreakpoints } = this.$store.state.appConfig

    // eslint-disable-next-line no-plusplus
    for (let i = 0, len = colors.length; i < len; i++) {
      // eslint-disable-next-line nuxt/no-globals-in-created
      themeColors[colors[i]] = useCssVar(
        `--${colors[i]}`,
        document.documentElement
      ).value.trim()
    }

    // Set Theme Breakpoints
    const breakpoints = ['xs', 'sm', 'md', 'lg', 'xl']

    // eslint-disable-next-line no-plusplus
    for (let i = 0, len = breakpoints.length; i < len; i++) {
      // eslint-disable-next-line nuxt/no-globals-in-created
      themeBreakpoints[breakpoints[i]] = Number(
        useCssVar(
          `--breakpoint-${breakpoints[i]}`,
          document.documentElement
        ).value.slice(0, -2)
      )
    }

    // Set RTL
    const { isRTL } = this.$store.state.appConfig.layout
    // eslint-disable-next-line nuxt/no-globals-in-created
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr')
  }
}
</script>
