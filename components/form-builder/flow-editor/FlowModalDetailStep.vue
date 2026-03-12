<template>
  <b-modal
    id="modal-detail-step"
    v-model="show"
    title="Detail Step"
    ok-title="Close"
    centered
    ok-only
    no-close-on-backdrop
    @ok="show = !show"
  >
    <!-- flow name -->
    <b-form-group id="step-name-input" label="Step name" label-for="step-name">
      <b-form-input
        id="step-name"
        :value="stateStep.additional.name || 'Blank step name'"
        disabled
        aria-describedby="step-name-feedback"
        placeholder="Enter step name"
      ></b-form-input>
    </b-form-group>

    <!-- form -->
    <b-form-group id="step-form-input" label="Form" label-for="step-form">
      <b-form-input
        id="step-form"
        :value="formTitle"
        disabled
        aria-describedby="step-name-feedback"
        placeholder="Enter form"
      ></b-form-input>
    </b-form-group>

    <!-- description -->
    <b-form-group
      id="step-description-input"
      label="Description"
      label-for="step-description"
    >
      <b-form-textarea
        id="step-description"
        v-model="stateStep.additional.description"
        disabled
        no-resize
        placeholder="Enter description"
        rows="3"
      />
    </b-form-group>
  </b-modal>
</template>

<script>
import { mapState } from 'vuex'

export default {
  props: {
    value: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    ...mapState('flowEditor', { stateStep: 'step', stateForms: 'forms' }),
    show: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    },
    formTitle() {
      return this.stateForms.find(form => form.id === this.stateStep.id)?.title
    }
  }
}
</script>

<style></style>
