<template>
  <layout-vertical v-if="!embedMode"> </layout-vertical>
  <layout-vertical-embed v-else> </layout-vertical-embed>
</template>

<script>
import LayoutVertical from '~/components/form-builder/layouts/layout-vertical/LayoutVertical.vue'
import LayoutVerticalEmbed from '~/components/form-builder/layouts/layout-vertical/LayoutVerticalEmbed.vue'
import themeConfig from '~/mixins/themeConfig'

export default {
  name: 'Vertical',
  components: {
    LayoutVertical,
    LayoutVerticalEmbed
  },
  mixins: [themeConfig],
  computed: {
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    }
  }
}
</script>
