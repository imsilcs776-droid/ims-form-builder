<template>
  <div class="d-flex justify-content-between align-items-center">
    <div class="d-flex">
      <div class="pr-1 border-right">
        <p class="mb-0 h4 font-weight-bolder">
          {{ flow.name || 'Blank name' }}
        </p>
      </div>
      <div class="d-flex pl-1">
        <feather-icon
          v-b-tooltip.hover
          icon="HomeIcon"
          title="Back to Dashboard"
          size="18"
          class="text-primary btn-hover"
          @click="toDashboard"
        ></feather-icon>
        <feather-icon
          icon="ChevronRightIcon"
          size="18"
          class="ml-1"
        ></feather-icon>
        <p class="mb-0 ml-1">{{ flow.name || 'Blank name' }}</p>
      </div>
    </div>

    <div>
      <b-button
        v-b-modal.modal-add
        variant="primary"
        size="sm"
        :disabled="loading"
      >
        <feather-icon icon="PlusIcon" class="mr-50" />
        <span class="align-middle">Add step</span>
      </b-button>

      <b-button
        variant="success"
        size="sm"
        :disabled="loading"
        @click="doSubmit"
      >
        <feather-icon icon="SaveIcon" class="mr-50" />
        <span class="align-middle">Save</span>
      </b-button>
    </div>

    <flow-modal-add-step />
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'

export default {
  async fetch() {
    await this.getForms()
  },
  computed: {
    ...mapState('flowEditor', { stateFlow: 'flow', stateLoading: 'loading' }),
    flow() {
      return this.stateFlow
    },
    loading() {
      return this.stateLoading
    }
  },
  methods: {
    ...mapActions('flowEditor', ['getForms']),
    doSubmit() {
      try {
        const buttonSubmitFlowForm = document.querySelector(
          '#flowFormSubmitButton'
        )

        buttonSubmitFlowForm.click()
      } catch (error) {
        console.error(error)
      }
    },
    toDashboard() {
      try {
        this.$router.push('/')
      } catch (error) {
        console.error(error)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.btn-hover {
  cursor: pointer;
}
</style>
