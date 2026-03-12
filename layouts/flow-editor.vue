<template>
  <layout-vertical> </layout-vertical>
</template>

<script>
import LayoutVertical from '~/components/form-builder/layouts/layout-flow-editor/LayoutVertical.vue'
import themeConfig from '~/mixins/themeConfig'
export default {
  name: 'Vertical',
  components: {
    LayoutVertical
  },
  mixins: [themeConfig]
}
</script>
