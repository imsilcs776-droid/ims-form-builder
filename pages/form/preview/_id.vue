<template>
  <b-overlay :show="isLoading">
    <preview-editor-workspace
      :disabled.sync="disabled"
      :form-id="formId"
      :submission-id="submissionId"
      :submission-number="submissionNumber"
    />
  </b-overlay>
</template>

<script>
export default {
  data() {
    return {
      disabled: false
    }
  },
  async fetch() {
    const { id } = this.$route.params
    if (id && id !== -1 && !this.$store.state.formEditor.form.versions.length)
      await this.$store.dispatch('formEditor/getFormDetail', id)
  },
  computed: {
    isLoading() {
      return this.$store.state.formEditor.loading
    },
    formId() {
      return this.$route.params?.id
    },
    submissionId() {
      return this.$route.query?.su_id
    },
    submissionNumber() {
      return this.$route.query?.su_number
    }
  },
  async created() {
    if (this.$route.query.su_id && !this.$route.query?.is_renewal) {
      this.disabled = true
    }

    if (this.$route.query.token) {
      // Set token based on strategy
      this.$auth.setToken(this.$auth.$state.strategy, this.$route.query.token)
      // Set token to make axios token updated with query token
      this.$auth.strategy._setToken(this.$route.query.token)
      await this.$auth.fetchUser()
      // this.$router.push('/')
      this.$router.back()
    }
  },
  beforeDestroy() {}
}
</script>
