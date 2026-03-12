<template>
  <div class="pt-5 mt-1">
    <flow-verificator v-show="isSelected"></flow-verificator>
    <flow-configuration v-show="!isSelected"></flow-configuration>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState('flowEditor', ['selected', 'step']),
    isSelected() {
      if (this.selected === null) {
        return false
      }
      return this.selected === this.step.order
    }
  }
}
</script>
