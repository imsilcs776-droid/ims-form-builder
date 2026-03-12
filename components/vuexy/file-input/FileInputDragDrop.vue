<template>
  <b-card-code title="Drag and Drop support">
    <b-card-text>
      <span
        >Drop mode is enabled by default. It can disabled by setting the
      </span>
      <code>no-drop</code>
      <span>prop. </span>
    </b-card-text>

    <b-form-file
      placeholder="Choose a file or drop it here..."
      drop-placeholder="Drop file here..."
      no-drop
    />

    <template #code>
      {{ codeDragDrop }}
    </template>
  </b-card-code>
</template>

<script>
import { BFormFile, BCardText } from 'bootstrap-vue'
import BCardCode from '~/components/form-builder/components/b-card-code'
import { codeDragDrop } from '~/components/vuexy/file-input/code'

export default {
  components: {
    BCardCode,
    BFormFile,
    BCardText
  },
  data() {
    return {
      codeDragDrop
    }
  }
}
</script>
