<template>
  <b-modal
    v-model="show"
    title="Preview Form"
    size="xl"
    ok-title="Cancel"
    class=""
    no-close-on-backdrop
    no-close-on-esc
    ok-only
    ok-variant="outline-secondary"
  >
    <preview-editor-workspace />
  </b-modal>
</template>

<script>
export default {
  props: {
    value: {
      type: Boolean,
      default: false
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
    },
    embedMode() {
      if (!this.$route.query.mode) return false

      return this.$route.query.mode === 'embed'
    }
  },
  methods: {
    cancel(e) {
      e.preventDefault()
      this.show = false
    },
    async onSubmit(e) {
      this.$store.commit('setLoading', true)
      this.show = false
      e.preventDefault()
      const readFile = file => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader()
          // reader.onload = async e => {
          reader.onload = e => {
            try {
              this.setForm(JSON.parse(e.target.result))
              resolve(this.form)
            } catch (error) {
              reject(error)
            }
          }
          reader.onerror = error => {
            reject(error)
          }
          reader.readAsText(file)
        })
      }
      const resForm = await readFile(this.file)
      if (resForm) {
        await this.$store.dispatch('formEditor/saveForm', this.embedMode)
        this.$store.commit('setLoading', false)
        this.reset()
        this.$router.push('/')
      } else {
        this.toast('error', 'error while imported form')
        this.$store.commit('setLoading', false)
      }
    }
  }
}
</script>
