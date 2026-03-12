<template>
  <b-overlay :show="isLoading">
    <preview-editor-workspace :disabled="disabled" :submission-id="suId" />
  </b-overlay>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
export default {
  computed: {
    ...mapGetters('formReview', ['dataForms']),
    // dataForms() {
    //   return this.dataForms
    // },
    isLoading() {
      return this.$store.state.formEditor.loading
    },
    disabled() {
      return true
    },
    formId() {
      return this.$route.params?.id
    },
    suId() {
      return this.$route.query?.su_id
    }
  },
  mounted() {
    this.getDataForms({ activityId: this.activityId })
  },
  methods: {
    ...mapActions('formReview', ['getDataForms'])
  }
}
</script>
