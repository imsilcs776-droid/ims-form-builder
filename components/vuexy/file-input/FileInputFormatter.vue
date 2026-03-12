<template>
  <b-card-code title="File name formatter function">
    <b-card-text>
      <span>Set the prop </span>
      <code>file-name-formatter</code>
      <span>
        to a function that accepts a single argument which is an array of File
        objects.</span
      >
    </b-card-text>

    <b-form-file multiple :file-name-formatter="formatNames" />

    <template #code>
      {{ codeFormatter }}
    </template>
  </b-card-code>
</template>

<script>
import { BFormFile, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeFormatter } from '~/components/vuexy/file-input/code'

export default {
  components: {
    BCardCode,
    BFormFile,
    BCardText
  },
  data() {
    return {
      codeFormatter
    }
  },
  methods: {
    formatNames(files) {
      if (files.length === 1) {
        return files[0].name
      }
      return `${files.length} files selected`
    }
  }
}
</script>
