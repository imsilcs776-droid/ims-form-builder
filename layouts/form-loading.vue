<template>
  <div>
    <b-overlay
      :show="onSaving"
      spinner-small
      spinner-variant="primary"
      spinner-type="grow"
      rounded="sm"
      no-wrap
      fixed
    ></b-overlay>
    <layout-vertical v-if="!embedMode"> </layout-vertical>
    <layout-vertical-embed v-else> </layout-vertical-embed>
  </div>
</template>

<script>
import LayoutVertical from '~/components/form-builder/layouts/layout-form-editor/LayoutVertical.vue'
import LayoutVerticalEmbed from '~/components/form-builder/layouts/layout-form-editor/LayoutVerticalEmbed.vue'
import themeConfig from '~/mixins/themeConfig'
export default {
  name: 'Vertical',
  components: {
    LayoutVertical,
    LayoutVerticalEmbed
  },
  mixins: [themeConfig],
  computed: {
    onSaving() {
      return this.$store.state.formEditor.loading
    },
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    }
  }
}
</script>
