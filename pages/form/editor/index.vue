<template>
  <div>
    <form-editor-workspace></form-editor-workspace>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  beforeRouteEnter(to, from, next) {
    try {
      if (from.name !== 'form-preview-id') {
        return next(vm => {
          vm.$store.commit('formEditor/RESET_FORM')
          vm.$store.commit('formEditor/NEW_FORM')
          vm.$store.commit('formEditor/SET_SELECTED_VERSION', 0)
          vm.$store.commit('formEditor/SET_IS_BULK', false)
          vm.$store.commit('formEditor/SET_FORM_MODE', 'builder')
        })
      }

      return next()
    } catch (error) {
      console.error(error)
    }
  },
  layout: 'form-editor',
  async fetch() {
    try {
      // await this.getFields()
      await this.getTags()
      await this.getCategories()
      await this.getParamaters()
      await this.getUnits()
    } catch (error) {
      console.error(error)
    }
  },
  methods: {
    ...mapActions('formEditor', [
      'getFields',
      'getTags',
      'getCategories',
      'getUnits',
      'getParamaters'
    ])
  }
}
</script>
