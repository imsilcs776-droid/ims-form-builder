<template>
  <div class="my-2">
    <simple-table
      :items="formattedFlows"
      :fields="fields"
      @onMove="onMove"
      @selectRow="selectRow"
      @getDetails="getDetails"
      @doEditStep="doEditStep"
      @doDuplicateStep="doDuplicateStep"
      @doDeleteStep="doDeleteStep"
    />

    <flow-modal-detail-step v-model="isShowDetail" />
    <flow-modal-Edit-step v-model="isShowEdit" />
  </div>
</template>

<script>
import { mapState, mapGetters, mapMutations } from 'vuex'

export default {
  data() {
    return {
      isShowDetail: false,
      isShowEdit: false,
      fields: ['order', 'step name', 'form', 'verificator', 'actions']
    }
  },
  computed: {
    ...mapState('flowEditor', {
      stateSelected: 'selected',
      stateFlow: 'flow'
    }),
    ...mapGetters('flowEditor', ['formattedFlows']),
    selected: {
      get() {
        return this.stateSelected
      },
      set(value) {
        return this.setSelected(value)
      }
    },
    steps() {
      return this.stateFlow.forms
    }
  },
  watch: {
    isShowEdit(newValue, oldValue) {
      this.steps.map((step, i) => (step.order = i))
      const currentSteps = [...this.steps]

      this.setFlowForms(currentSteps)
    }
  },
  beforeDestroy() {
    this.resetSelected()
  },
  methods: {
    ...mapMutations('flowEditor', {
      setSelected: 'SET_SELECTED',
      resetSelected: 'RESET_SELECTED',
      setFlowForms: 'SET_FLOW_FORMS',
      setStep: 'SET_STEP'
    }),
    onMove(moved) {
      this.steps.map((step, index) => (step.order = index))
      this.resetSelected()
    },
    findForm(order) {
      return this.steps.find(form => form.order === order)
    },
    findFormIndex(order) {
      return this.steps.findIndex(form => form.order === order)
    },
    getDetails(items) {
      const step = this.findForm(items.order)

      this.setStep(step)
      this.isShowDetail = true
    },
    doEditStep(items) {
      const step = this.findForm(items.order)

      this.setStep(step)
      this.isShowEdit = true
    },
    doDuplicateStep(items) {
      const currentStepIndex = this.findFormIndex(items.order)
      const currentStep = this.steps[currentStepIndex]
      const duplicateStep = { ...currentStep }

      duplicateStep.order = this.steps.length

      this.setFlowForms([...this.steps, duplicateStep])
    },
    doDeleteStep(items) {
      const stepIndex = this.findFormIndex(items.order)

      this.steps.splice(stepIndex, 1)
      this.steps.map((step, i) => (step.order = i))
      this.setFlowForms(this.steps)
    },
    selectRow(items) {
      if (this.selected !== null || this.selected === items.order) {
        return (this.selected = null)
      }
      this.selected = items.order
      const step = this.findForm(items.order)

      this.setStep(step)
    }
  }
}
</script>
