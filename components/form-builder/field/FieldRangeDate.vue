<template>
  <span>
    <flat-pickr
      v-if="show"
      v-model="inputVal"
      :disabled="disabled"
      :placeholder="placeholder"
      class="form-control"
      :config="{
        mode: 'range',
        minDate: decorator.start,
        maxDate: decorator.end,
        defaultDate: defaultRange
      }"
    />
  </span>
</template>
<script>
import flatPickr from 'vue-flatpickr-component'

export default {
  components: {
    flatPickr
  },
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
  data() {
    return {
      range: null,
      defaultRange: [],
      show: true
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
      return this.decorator.placeholder || 'Enter the range date'
    }
  },
  watch: {
    'decorator.currentDate'(value) {
      this.show = false
      if (value) {
        this.defaultRange = [new Date(), new Date()]
        this.range = new Date()
      } else {
        this.defaultRange = []
        this.range = null
      }
      this.$nextTick(() => (this.show = true))
    }
  },
  mounted() {
    if (this.decorator.currentDate) {
      this.defaultRange = [new Date(), new Date()]
      this.range = new Date()
    }
  }
}
</script>
<style lang="scss">
@import 'components/form-builder/scss/vue/libs/vue-flatpicker.scss';
</style>
