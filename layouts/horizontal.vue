<template>
  <layout-horizontal>
    <!-- <app-customizer v-if="themeConfig.layout.customizer" slot="customizer" /> -->
  </layout-horizontal>
</template>

<script>
import LayoutHorizontal from '~/components/form-builder/layouts/layout-horizontal/LayoutHorizontal.vue'
// import AppCustomizer from '~/components/form-builder/layouts/components/app-customizer/AppCustomizer.vue'
import themeConfig from '~/mixins/themeConfig'

export default {
  name: 'Horizontal',
  components: {
    LayoutHorizontal
    // AppCustomizer
  },
  mixins: [themeConfig]
}
</script>
