<template>
  <span>
    <b-form-input
      v-model.number="inputVal"
      :placeholder="decorator.placeholder"
      type="number"
      :disabled="disabled"
      :min="decorator.min"
      :max="decorator.max"
      :debounce="debounce"
      @keydown="checkInput"
      @keyup="checkInput"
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
    value: {
      type: Number,
      default: null
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      debounce: 100,
      temp: null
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
    }
  },
  methods: {
    checkInput(e) {
      setTimeout(() => {
        if (e.target.value) {
          if (e.target.value > this.decorator.max) {
            e.target.value = this.decorator.max
            this.inputVal = this.decorator.max
          }
          if (e.target.value < this.decorator.min) {
            e.target.value = this.decorator.min
            this.inputVal = this.decorator.min
          }
        } else {
          e.target.value = null
          this.inputVal = null
        }
      }, this.debounce)
    }
  }
}
</script>
