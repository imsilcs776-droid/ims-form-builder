<template>
  <div
    class="vertical-layout h-100"
    :class="[layoutClasses]"
    data-col="1-column"
  >
    <!-- Navbar -->
    <b-navbar
      :toggleable="false"
      :variant="navbarBackgroundColor"
      class="header-navbar navbar navbar-shadow align-items-center"
      :class="[navbarTypeClass]"
    >
      <slot
        name="navbar"
        :toggleVerticalMenuActive="toggleVerticalMenuActive"
        :navbarBackgroundColor="navbarBackgroundColor"
        :navbarTypeClass="[
          ...navbarTypeClass,
          'header-navbar navbar navbar-shadow align-items-center'
        ]"
      >
        <app-navbar-vertical-layout
          :toggle-vertical-menu-active="toggleVerticalMenuActive"
        />
      </slot>
    </b-navbar>
    <!--/ Navbar -->

    <!-- Vertical Nav Menu Overlay -->
    <div
      class="sidenav-overlay"
      :class="overlayClasses"
      @click="isVerticalMenuActive = false"
    />
    <!-- /Vertical Nav Menu Overlay -->

    <!-- Content -->

    <b-sidebar
      id="sidebar-right"
      visible
      bg-variant="white"
      right
      shadow
      no-close-on-backdrop
      no-close-on-esc
      no-header
      z-index="1"
      width="280px"
    >
      <flow-sidebar-properties></flow-sidebar-properties>
    </b-sidebar>

    <!-- CONTENT TYPE: Left -->
    <div class="mr-20">
      <transition :name="routerTransition" mode="out-in">
        <component
          :is="layoutContentRenderer"
          :key="
            layoutContentRenderer === 'layout-content-renderer-left'
              ? $route.meta.navActiveLink || $route.name
              : null
          "
        >
          <Nuxt />
        </component>
      </transition>
    </div>
    <!--/ Content -->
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
// import LayoutContentRendererLeft from '~/components/form-builder/layouts/components/layout-content-renderer/LayoutContentRendererLeft.vue'
// import LayoutContentRendererLeftDetached from '~/components/form-builder/layouts/components/layout-content-renderer/LayoutContentRendererLeftDetached.vue'
import SidebarContent from '~/components/vuexy/sidebar/SidebarContent.vue'

export default {
  components: {
    // AppBreadcrumb,
    AppNavbarVerticalLayout,
    AppFooter,
    VerticalNavMenu,
    BNavbar,
    SidebarContent,
    // LayoutContentRendererLeftDetached,
    // LayoutContentRendererLeft,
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
  data: () => ({}),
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
    }
  }
}
</script>

<style lang="scss">
@import '~/components/form-builder/scss/base/themes/bordered-layout.scss';

.ml-20 {
  margin-left: 280px;
}

.mr-20 {
  margin-right: 280px;
}

.bg-sidebar {
  background-color: #f1f1f1;
}

#sidebar-right {
  display: block !important;
}
</style>
