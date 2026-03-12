<template>
  <b-form-textarea
    v-model="inputVal"
    :disabled="disabled"
    :placeholder="placeholder"
    rows="3"
  />
</template>
<script>
export default {
  props: {
    decorator: {
      type: Object,
      default: () => ({
        label: ''
      })
    },
    disabled: {
      type: Boolean,
      default: false
    },
    value: {
      type: String,
      default: ''
    }
  },
  computed: {
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    placeholder() {
      return this.decorator.placeholder
    }
  }
}
</script>
