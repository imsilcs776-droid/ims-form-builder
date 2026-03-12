<template>
  <div>
    <b-row class="match-height">
      <b-col md="12">
        <flow-header></flow-header>
      </b-col>
      <b-col md="12">
        <flow-workspace></flow-workspace>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import { mapActions, mapMutations } from 'vuex'

export default {
  layout: 'flow-editor',
  async fetch() {
    await this.RESET_FLOW()
    const { id } = this.$route.params

    await this.getFlowDetail(id)
  },
  methods: {
    ...mapActions('flowEditor', ['getFlowDetail']),
    ...mapMutations('flowEditor', ['RESET_FLOW'])
  }
}
</script>

<style lang="scss" scoped>
.bg-gray {
  background-color: #f3f2f7;
}
</style>
