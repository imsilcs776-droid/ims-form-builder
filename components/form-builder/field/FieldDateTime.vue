<template>
  <span>
    <flat-pickr
      v-if="show"
      v-model="inputVal"
      class="form-control"
      :disabled="disabled"
      :config="config"
      :placeholder="placeholder"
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
    range: Boolean,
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
      dateTime: null,
      show: true
    }
  },
  computed: {
    config() {
      const config = {
        mode: 'single',
        enableTime: true,
        altInput: true,
        dateFormat: 'Y-m-dTH:i:s',
        altFormat: 'F j, Y  H:i:s'
      }
      if (this.range) {
        config.mode = 'range'
        if (this.decorator.currentDate) {
          const currentDate = new Date()
          config.defaultDate = [
            `${currentDate.getFullYear()}-${currentDate.getMonth() +
              1}-${currentDate.getDate()}`,
            `${currentDate.getFullYear()}-${currentDate.getMonth() +
              1}-${currentDate.getDate()}`
          ]
        }
        if (this.decorator.currentTime) {
          const currentDate = new Date()
          config.defaultDate = [currentDate, currentDate]
        }
        if (this.decorator.start) {
          config.minDate = this.decorator.start
        }
        if (this.decorator.end) {
          config.maxDate = this.decorator.end
        }
      }
      return config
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
      return this.decorator.placeholder || 'Enter the date time'
    }
  },
  watch: {
    'decorator.currentDate'(value) {
      this.show = false
      if (value) {
        const currentDate = new Date()
        if (!this.range) {
          this.dateTime = `${currentDate.getFullYear()}-${currentDate.getMonth() +
            1}-${currentDate.getDate()}`
        }
      } else {
        this.dateTime = null
      }
      this.$nextTick(() => (this.show = true))
    },
    'decorator.currentTime'(value) {
      this.show = false
      if (value) {
        if (!this.range) {
          const currentDate = new Date()
          this.dateTime = currentDate
        }
      } else {
        this.dateTime = null
      }
      this.$nextTick(() => (this.show = true))
    }
  }
}
</script>
<style lang="scss">
@import 'components/form-builder/scss/vue/libs/vue-flatpicker.scss';
</style>
