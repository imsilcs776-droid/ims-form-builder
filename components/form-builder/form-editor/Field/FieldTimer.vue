<template>
  <div>
    <h2>{{ inputVal || time }}</h2>
    <b-button variant="primary" :disabled="disabled" @click="start"
      >Start</b-button
    >
    <b-button variant="primary" :disabled="disabled" @click="stop"
      >Stop</b-button
    >
    <b-button variant="primary" :disabled="disabled" @click="reset"
      >Reset</b-button
    >
  </div>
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
  data() {
    return {
      timer: 0,
      time: '00:00:00.000',
      timeBegan: null,
      timeStopped: null,
      stoppedDuration: 0,
      started: null,
      running: false
    }
  },
  computed: {
    inputVal: {
      get() {
        return this.value
      },
      set(val) {
        const converted = String(val)
        this.$emit('input', converted)
      }
    },
    placeholder() {
      return this.decorator.placeholder
    },
    formMode() {
      return this.$store.state.formEditor.formMode
    }
  },
  methods: {
    start() {
      if (this.running) return
      if (this.timeBegan === null) {
        this.reset()
        this.timeBegan = new Date()
      }

      if (this.timeStopped !== null) {
        this.stoppedDuration += new Date() - this.timeStopped
      }

      this.started = window.setInterval(() => {
        this.clockRunning()
      }, 10)
      this.running = true
    },

    testing() {
      setInterval(this.count(), 100)
    },

    count() {
      this.timer++
    },

    stop() {
      this.running = false
      this.timeStopped = new Date()
      clearInterval(this.started)
    },

    reset() {
      this.running = false
      clearInterval(this.started)
      this.stoppedDuration = 0
      this.timeBegan = null
      this.timeStopped = null
      this.inputVal = '00:00:00.000'
      this.inputVal = this.time
    },

    clockRunning() {
      const currentTime = new Date()
      const timeElapsed = new Date(
        currentTime - this.timeBegan - this.stoppedDuration
      )
      const hour = timeElapsed.getUTCHours()
      const min = timeElapsed.getUTCMinutes()
      const sec = timeElapsed.getUTCSeconds()
      const ms = timeElapsed.getUTCMilliseconds()
      this.inputVal =
        this.zeroPrefix(hour, 2) +
        ':' +
        this.zeroPrefix(min, 2) +
        ':' +
        this.zeroPrefix(sec, 2) +
        '.' +
        this.zeroPrefix(ms, 3)
    },

    zeroPrefix(num, digit) {
      let zero = ''
      for (let i = 0; i < digit; i++) {
        zero += '0'
      }
      return (zero + num).slice(-digit)
    }
  }
}
</script>
