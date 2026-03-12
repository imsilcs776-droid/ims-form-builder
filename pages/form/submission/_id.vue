<template>
  <b-overlay :show="isLoading">
    <preview-editor-workspace
      :disabled="disabled"
      :submission-id="submissionId"
    />
  </b-overlay>
</template>

<script>
export default {
  computed: {
    isLoading() {
      return this.$store.state.formEditor.loading
    },
    disabled() {
      return true
    },
    submissionId() {
      return this.$route.params?.id
    }
  },
  beforeDestroy() {}
}
</script>
