<template>
  <div>
    <form-editor-workspace />
  </div>
</template>

<script>
import { mapState, mapMutations, mapActions } from 'vuex'

export default {
  beforeRouteLeave(to, from, next) {
    const isToPreview = to.path.includes('/form/preview')
    if (!isToPreview) {
      const answer = window.confirm(
        'Do you really want to leave this page?. If you have any changes, it might not be saved'
      )
      if (answer) {
        next()
      }
    } else {
      next()
    }
  },
  layout: 'form-loading',
  async fetch() {
    const { id } = this.$route.params

    try {
      await this.getTags()
      await this.getParamaters()
      await this.getUnits()

      if (Number(this.$store.state.formEditor.form.id) !== Number(id)) {
        await this.getFormDetail(id)
      }

      if (this.selectedVersion === -1) {
        this.setSelectedVersion(
          this.form.versions.findIndex(
            version => version.id === this.form.active_version
          )
        )
      }
    } catch (error) {
      console.error(error)
    }
  },
  computed: {
    ...mapState('formEditor', ['form', 'selectedVersion'])
  },
  async mounted() {
    this.$nuxt.setLayout('form-editor')
    this.$store.commit('formEditor/SET_FORM_MODE', 'builder')
    await this.getCategories()
  },
  methods: {
    ...mapMutations('formEditor', {
      setSelectedVersion: 'SET_SELECTED_VERSION'
    }),
    ...mapActions('formEditor', [
      'getFields',
      'getTags',
      'getCategories',
      'getParamaters',
      'getUnits',
      'getFormDetail'
    ])
  }
}
</script>
