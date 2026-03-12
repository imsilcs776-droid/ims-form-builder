<template>
  <span>
    <b-form-datepicker
      id="example-datepicker"
      v-model="inputVal"
      :disabled="disabled"
      :placeholder="placeholder"
      locale="id"
    />
  </span>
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
      type: [String, Array],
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
      return this.decorator.placeholder || 'Enter the date'
    }
  }
}
</script>
