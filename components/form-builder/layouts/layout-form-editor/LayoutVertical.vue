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

    <!-- Vertical b-sideNav Menu Overlay -->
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
      lazy
      :width="isMinimize.right ? '35px' : '280px'"
    >
      <div v-if="isMinimize.right" class="pt-5 mt-50">
        <b-btn
          v-b-tooltip.hover.bottom
          title="Expand"
          block
          variant="light-primary"
          class="btn-icon"
          size="sm"
          @click="isMinimize.right = !isMinimize.right"
        >
          <feather-icon icon="ChevronLeftIcon" class="text-primary" />
        </b-btn>
      </div>
      <div v-else class="pt-5 mt-50">
        <b-btn
          v-b-tooltip.hover.bottom
          title="Collapse"
          variant="light-primary"
          class="btn-icon"
          size="sm"
          @click="isMinimize.right = !isMinimize.right"
        >
          <feather-icon icon="ChevronRightIcon" class="text-primary" />
        </b-btn>
        <form-sidebar-properties></form-sidebar-properties>
      </div>
    </b-sidebar>

    <b-sidebar
      id="sidebar-left"
      visible
      bg-variant="white"
      shadow
      no-close-on-backdrop
      no-close-on-esc
      no-header
      z-index="1"
      lazy
      :width="isMinimize.left ? '35px' : '280px'"
      body-class="overflow-hidden"
    >
      <div class="pt-5 mt-1">
        <div v-if="isMinimize.left" class="text-right">
          <b-btn
            v-b-tooltip.hover.bottom
            title="Expand"
            block
            variant="light-primary"
            class="btn-icon"
            size="sm"
            @click="isMinimize.left = !isMinimize.left"
          >
            <feather-icon icon="ChevronRightIcon" class="text-primary" />
          </b-btn>
        </div>
        <div v-else>
          <div class="text-right">
            <b-btn
              v-b-tooltip.hover.bottom
              title="Collapse"
              variant="light-primary"
              class="btn-icon"
              size="sm"
              @click="isMinimize.left = !isMinimize.left"
            >
              <feather-icon icon="ChevronLeftIcon" class="text-primary" />
            </b-btn>
          </div>
          <form-field-libraries />
        </div>
      </div>
    </b-sidebar>

    <!-- CONTENT TYPE: Left -->
    <div :class="margin">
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
import SidebarContent from '~/components/vuexy/sidebar/SidebarContent.vue'
import breakpoint from '~/utils/breakpoint'
export default {
  components: {
    AppNavbarVerticalLayout,
    AppFooter,
    VerticalNavMenu,
    BNavbar,
    SidebarContent,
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
  data: () => ({
    isMinimize: {
      right: false,
      left: false
    }
  }),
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
    margin() {
      let margin = ''

      margin = !this.isMinimize.left
        ? margin + ' ' + 'ml-20'
        : (margin = margin + ' ' + 'ml-10')

      margin = !this.isMinimize.right
        ? margin + ' ' + 'mr-20'
        : (margin = margin + ' ' + 'mr-10')

      return margin
    },
    isMd() {
      return breakpoint.screen.md
    },
    isSm() {
      return breakpoint.screen.sm
    },
    isLg() {
      return breakpoint.screen.lg
    }
  },
  watch: {
    isMd() {
      this.isMinimize.right = true
      this.isMinimize.left = true
    },
    isLg() {
      this.isMinimize.right = false
      this.isMinimize.left = false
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

#sidebar-left {
  display: block !important;
}
</style>
