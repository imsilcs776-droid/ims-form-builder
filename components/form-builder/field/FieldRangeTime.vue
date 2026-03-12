<template>
  <span>
    <b-row>
      <b-col :sm="isFullWidth ? 6 : 12">
        <b-form-timepicker
          v-model="value1"
          locale="id"
          :placeholder="placeholder"
          :disabled="disabled"
          @input="handleChange()"
        />
      </b-col>
      <b-col :sm="isFullWidth ? 6 : 12">
        <b-form-timepicker
          v-model="value2"
          locale="id"
          :disabled="disabled"
          :placeholder="placeholder"
          @input="handleChange()"
        />
      </b-col>
    </b-row>
  </span>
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
  data() {
    return {
      value1: null,
      value2: null,
      rangeTime: []
    }
  },
  computed: {
    isFullWidth() {
      return this.decorator.columns === 0 || this.decorator.columns >= 6
    },
    inputVal: {
      get() {
        return `${this.value1} - ${this.value2}`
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
    value1(value) {
      this.rangeTime[0] = value
    },
    value2(value) {
      this.rangeTime[1] = value
    },
    'decorator.currentTime'(value) {
      if (value) {
        const currentDate = new Date()
        this.value1 = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`
        this.value2 = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`
      } else {
        this.value1 = null
        this.value2 = null
      }
    }
  },
  mounted() {
    if (this.value) {
      const tempValue = this.value.split(' - ')
      if (tempValue.length > 0) {
        this.value1 = tempValue[0]
        this.value2 = tempValue[1]
      }
    }
  },
  methods: {
    handleChange() {
      this.inputVal = `${this.value1} - ${this.value2}`
      // this.$emit('input', `${this.value1} - ${this.value2}`)
    }
  }
}
</script>
<style lang="scss">
@import 'components/form-builder/scss/vue/libs/vue-flatpicker.scss';
</style>
