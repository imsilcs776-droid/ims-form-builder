<template>
  <b-form-timepicker
    v-model="inputVal"
    :disabled="disabled"
    locale="id"
    :placeholder="placeholder"
  />
</template>
<script>
export default {
  props: {
    decorator: {
      type: Object,
      default: () => ({})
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
    currentTime() {
      return this.decorator.currentTime
    },
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    },
    placeholder() {
      return this.decorator.placeholder || 'Enter the time'
    }
  },
  watch: {
    currentTime(value) {
      if (value) {
        const date = new Date()
        this.$emit('input', `${date.getHours()}:${date.getMinutes()}`)
      }
    }
  }
}
</script>
