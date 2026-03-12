<template>
  <!-- <div
    class="vertical-layout h-100"
    :class="[layoutClasses]"
    :data-col="isNavMenuHidden ? '1-column' : null"
  ></div> -->
  <div
    class="vertical-layout h-100"
    :class="[layoutClasses]"
    data-col="1-column"
  >
    <!-- Vertical Nav Menu Overlay -->
    <div
      class="sidenav-overlay"
      :class="overlayClasses"
      @click="isVerticalMenuActive = false"
    />
    <!-- /Vertical Nav Menu Overlay -->

    <!-- Content -->

    <!-- CONTENT TYPE: Left -->
    <transition :name="routerTransition" mode="out-in">
      <component :is="layoutContentRenderer">
        <Nuxt />
      </component>
    </transition>
    <!--/ Content -->

    <!-- Footer -->
    <footer
      v-if="!embedMode"
      class="footer footer-light"
      :class="[footerTypeClass]"
    >
      <slot name="footer">
        <app-footer />
      </slot>
    </footer>
    <!-- /Footer -->

    <slot name="customizer" />
  </div>
</template>

<script>
import { BNavbar } from 'bootstrap-vue'
import { onUnmounted } from '@nuxtjs/composition-api'
import VerticalNavMenu from './components/vertical-nav-menu/VerticalNavMenu.vue'
import useVerticalLayout from './useVerticalLayout'
import mixinVerticalLayout from './mixinVerticalLayout'
import AppNavbarVerticalLayout from '~/components/form-builder/layouts/components/app-navbar/AppNavbarVerticalLayout.vue'
import AppFooter from '~/components/form-builder/layouts/components/AppFooter.vue'
import useAppConfig from '~/components/form-builder/app-config/useAppConfig'
import LayoutContentRendererDefault from '~/components/form-builder/layouts/components/layout-content-renderer/LayoutContentRendererDefault.vue'

export default {
  components: {
    AppNavbarVerticalLayout,
    AppFooter,
    VerticalNavMenu,
    BNavbar,
    LayoutContentRendererDefault
  },
  mixins: [mixinVerticalLayout],
  setup() {
    const {
      routerTransition,
      navbarBackgroundColor,
      navbarType,
      footerType,
      isNavMenuHidden
    } = useAppConfig()

    const {
      isVerticalMenuActive,
      toggleVerticalMenuActive,
      isVerticalMenuCollapsed,
      layoutClasses,
      overlayClasses,
      resizeHandler,
      navbarTypeClass,
      footerTypeClass
    } = useVerticalLayout(navbarType, footerType)

    // Resize handler
    resizeHandler()
    window.addEventListener('resize', resizeHandler)
    onUnmounted(() => {
      window.removeEventListener('resize', resizeHandler)
    })

    return {
      isVerticalMenuActive,
      toggleVerticalMenuActive,
      isVerticalMenuCollapsed,
      overlayClasses,
      layoutClasses,
      navbarTypeClass,
      footerTypeClass,

      // App Config
      routerTransition,
      navbarBackgroundColor,
      isNavMenuHidden
    }
  },
  computed: {
    layoutContentRenderer() {
      const rendererType = this.$route.meta.contentRenderer
      if (rendererType === 'sidebar-left') {
        return 'layout-content-renderer-left'
      }
      if (rendererType === 'sidebar-left-detached') {
        return 'layout-content-renderer-left-detached'
      }
      return 'layout-content-renderer-default'
    },
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    }
  }
}
</script>

<style lang="scss">
@import '~/components/form-builder/scss/base/themes/bordered-layout.scss';
</style>
