<template>
  <div class="px-1 pt-1">
    <div class="border-bottom pb-1 mb-2">
      <p class="mb-0 font-weight-bolder">
        {{ stateStep.additional.name || 'Blank step name' }}
      </p>
    </div>

    <list-item
      title="List of verificator"
      :items="formattedVerifications"
      :items-exist="isVerificationsExist"
      @doDelete="doDelete"
      @doEdit="doEdit"
    />

    <b-button
      v-ripple.400="'rgba(113, 102, 240, 0.15)'"
      variant="outline-primary"
      block
      @click="isShowAddVerificator = !isShowAddVerificator"
    >
      <feather-icon icon="PlusIcon" class="mr-50" />
      Add Verificator
    </b-button>

    <flow-add-verificator v-model="isShowAddVerificator" />
    <flow-edit-verificator
      v-model="isShowEditVerificator"
      :select-id="selectVerificationId"
    />
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters, mapMutations } from 'vuex'
import Ripple from 'vue-ripple-directive'

export default {
  directives: {
    Ripple
  },
  data() {
    return {
      isShowAddVerificator: false,
      isShowEditVerificator: false,
      selectVerificationId: undefined
    }
  },
  async fetch() {
    await this.getUsers()
    await this.getRoles(this.productCodes)
  },
  computed: {
    ...mapState('flowEditor', {
      stateStep: 'step',
      stateSteps: 'flow'
    }),
    ...mapGetters('flowEditor', [
      'isVerificationsExist',
      'formattedVerifications',
      'getProductsCode'
    ]),
    step() {
      return this.stateStep
    },
    steps() {
      return this.stateSteps.forms
    },
    productCodes() {
      return this.getProductsCode
    }
  },
  watch: {
    isShowAddVerificator(value) {
      this.updateStep()
      this.updateSteps()
    },
    isShowEditVerificator(value) {
      this.updateStep()
      this.updateSteps()
    },
    productCodes(newValue, oldValue) {
      if (newValue.length < oldValue.length) {
        this.resetVerifications()
      }
      this.$fetch()
    }
  },
  methods: {
    ...mapActions('flowEditor', [
      'getUsers',
      'getRoles',
      'doDeleteVerification'
    ]),
    ...mapMutations('flowEditor', {
      setStep: 'SET_STEP',
      setFlowForms: 'SET_FLOW_FORMS',
      resetVerifications: 'RESET_VERIFICATIONS'
    }),
    updateStep() {
      const currentStep = { ...this.step }
      this.setStep(currentStep)
    },
    updateSteps() {
      const currentSteps = [...this.steps]
      this.setFlowForms(currentSteps)
    },
    doDelete(items) {
      try {
        this.doDeleteVerification({ id: items.id })

        this.updateSteps()
      } catch (error) {
        console.error(error)
      }
    },
    doEdit(items) {
      try {
        this.isShowEditVerificator = !this.isShowEditVerificator
        this.selectVerificationId = items.id
      } catch (error) {
        console.error(error)
      }
    }
  }
}
</script>

<style lang="scss" scoped></style>
