<template>
  <b-modal
    v-model="show"
    title="Rich Text"
    ok-title="Done"
    cancel-variant="flat-secondary"
    no-close-on-backdrop
    no-close-on-esc
    @cancel="cancel"
    @ok="onSubmit"
  >
    <quill-editor v-model="editedContent" :options="configOptions" />
  </b-modal>
</template>
<script>
import 'quill/dist/quill.core.css'
import 'quill/dist/quill.snow.css'
import 'quill/dist/quill.bubble.css'

import { quillEditor } from 'vue-quill-editor'

export default {
  components: {
    quillEditor
  },
  props: {
    value: {
      type: Boolean,
      default: false
    },
    content: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      configOptions: {
        modules: {
          toolbar: [
            ['bold', 'italic', 'underline'],
            [{ size: [] }],
            [{ color: [] }, { background: [] }]
          ]
        }
      },
      timeoutId: null,
      editedContent: ''
    }
  },
  computed: {
    show: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    }
  },
  watch: {
    show(value) {
      if (value) this.editedContent = this.content
    }
  },
  methods: {
    reset() {
      // this.editedContent = ''
    },
    cancel(e) {
      e.preventDefault()
      this.reset()
      this.show = false
    },
    onSubmit() {
      console.log(this.editedContent)
      this.$emit('save', this.editedContent)
    }
  }
}
</script>
