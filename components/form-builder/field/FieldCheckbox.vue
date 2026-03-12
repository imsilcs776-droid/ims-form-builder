<template>
  <b-form-checkbox
    v-model="inputVal"
    :disabled="disabled"
    :value="true"
  ></b-form-checkbox>
</template>
<script>
export default {
  props: {
    disabled: {
      type: Boolean,
      default: false
    },
    value: Boolean
  },
  data: () => ({
    selected: null
  }),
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
