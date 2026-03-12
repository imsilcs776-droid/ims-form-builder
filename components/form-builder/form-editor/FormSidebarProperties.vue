<template>
  <div class="pt-50">
    <form-detail v-if="mode === 'form'"></form-detail>
    <section-detail
      v-else-if="mode === 'section' && selectedSection > -1"
      :no="selectedSection + 1"
    ></section-detail>
    <field-detail v-else-if="mode === 'field' && selectedField"></field-detail>
  </div>
</template>

<script>
export default {
  computed: {
    mode() {
      return this.$store.state.formEditor.detailMode
    },
    selectedSection() {
      return this.$store.state.formEditor.selectedSection
    },
    selectedField() {
      return this.$store.state.formEditor.selectedField
    }
  }
}
</script>
