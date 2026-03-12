<template>
  <vue-slider
    v-model="inputVal"
    direction="ltr"
    :disabled="disabled"
    :tooltip-formatter="unitFormatter"
    :min="decorator.min"
    :max="decorator.max"
  />
</template>
<script>
import '~/components/form-builder/scss/vue/libs/vue-slider.scss'
import VueSlider from 'vue-slider-component'
export default {
  components: {
    VueSlider
  },
  props: {
    decorator: {
      type: Object,
      default: () => ({})
    },
    unit: {
      type: Object,
      default: () => ({})
    },
    disabled: {
      type: Boolean,
      default: false
    },
    value: {
      type: Number,
      default: null
    }
  },
  computed: {
    unitFormatter() {
      return `{value} ${this.unit?.name || ''}`
    },
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    }
  }
}
</script>
