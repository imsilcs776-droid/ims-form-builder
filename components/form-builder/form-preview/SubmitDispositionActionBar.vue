<template>
  <div class="sticky-top" style="bottom: 90px; z-index: 9">
    <b-card no-body>
      <div v-if="id" class="p-1 d-flex justify-content-end">
        <div class="d-inline">
          <b-button variant="flat" :disabled="disabled" @click="goToEditor()">
            <span>Discard</span>
          </b-button>
        </div>
        <div class="d-inline">
          <b-button
            variant="primary"
            :disabled="id === '-1' || disabled"
            @click="onSubmit()"
          >
            <span>Submit</span>
          </b-button>
        </div>
      </div>
    </b-card>
  </div>
</template>

<script>
export default {
  props: {
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {}
  },
  computed: {
    id() {
      return this.$route.params.id || ''
    }
  },
  methods: {
    onSubmit() {
      this.$emit('submit')
    },
    goToEditor() {
      if (this.id === '-1') {
        return this.$router.go(-1)
      }

      return this.$router.push({
        name: 'form-editor-id',
        params: { id: this.id }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.sticky {
  position: fixed;
  height: 100px;
  width: 100%;
  bottom: 0;
}
</style>
