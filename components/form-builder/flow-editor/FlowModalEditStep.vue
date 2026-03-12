<template>
  <b-modal
    id="modal-edit-step"
    v-model="show"
    title="Edit Step"
    ok-title="Save"
    cancel-title="Cancel"
    cancel-variant="flat-secondary"
    centered
    no-close-on-backdrop
    @ok="doEditStep"
  >
    <validation-observer ref="stepFormEditStep" v-slot="{ handleSubmit }">
      <b-form @submit.stop.prevent="handleSubmit(doEditStep)">
        <!-- step name -->
        <validation-provider
          v-slot="validationContext"
          :rules="{ required: true }"
          name="Step Name"
        >
          <b-form-group
            id="step-name-input"
            label="Step name"
            label-for="step-name"
          >
            <b-form-input
              id="step-name"
              v-model="form.additional.name"
              :state="getValidationState(validationContext)"
              aria-describedby="step-name-feedback"
              placeholder="Enter step name"
            ></b-form-input>

            <b-form-invalid-feedback id="step-name-feedback">
              {{ validationContext.errors[0] }}
            </b-form-invalid-feedback>
          </b-form-group>
        </validation-provider>

        <!-- form -->
        <validation-provider
          v-slot="validationContext"
          :rules="{ required: true }"
          name="Forms"
        >
          <b-form-group
            id="step-forms-input"
            label="Select forms"
            label-for="step-forms"
          >
            <v-select
              v-model="form.id"
              :class="
                `${
                  validationContext.errors[0]
                    ? 'border border-danger rounded'
                    : ''
                }`
              "
              :options="forms"
              :reduce="option => option.id"
              placeholder="Select forms"
              label="title"
              aria-describedby="step-forms-feedback"
            />

            <small
              id="step-forms-feedback"
              :class="`${validationContext.errors[0] ? 'text-danger' : ''}`"
              class="d-block"
              style="margin-top: 4px"
            >
              {{ validationContext.errors[0] }}
            </small>
          </b-form-group>
        </validation-provider>

        <!-- description -->
        <validation-provider
          v-slot="validationContext"
          :rules="{ required: false }"
          name="Step Description"
        >
          <b-form-group
            id="step-description-input"
            label="Description"
            label-for="step-description"
          >
            <b-form-textarea
              id="step-description"
              v-model="form.additional.description"
              :state="getValidationState(validationContext)"
              aria-describedby="step-description-feedback"
              placeholder="Enter description"
              rows="3"
            />

            <b-form-invalid-feedback id="step-description-feedback">
              {{ validationContext.errors[0] }}
            </b-form-invalid-feedback>
          </b-form-group>
        </validation-provider>
      </b-form>
    </validation-observer>
  </b-modal>
</template>

<script>
import vSelect from 'vue-select'
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import { mapState, mapMutations } from 'vuex'

export default {
  components: {
    ValidationProvider,
    ValidationObserver,
    vSelect
  },
  props: {
    value: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    ...mapState('flowEditor', ['step', 'flow', 'forms']),
    show: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    },
    form() {
      return {
        additional: {
          name: this.step.additional.name || '',
          description: this.step.additional.description || ''
        },
        id: this.step.id,
        order: this.step.order
      }
    }
  },
  methods: {
    ...mapMutations('flowEditor', {
      editFlowForms: 'EDIT_FLOW_FORMS'
    }),
    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null
    },
    async doEditStep(VBModal) {
      // Prevent modal from closing
      VBModal.preventDefault()

      const isValidate = await this.$refs.stepFormEditStep.validate()
      const stepIndex = this.flow?.forms.findIndex(
        form => form.order === this.step.order
      )

      if (!isValidate || stepIndex === -1) {
        return
      }

      this.editFlowForms({
        index: stepIndex,
        value: this.form
      })
      // Hide the modal manually
      this.$nextTick(() => {
        this.show = !this.show
        this.$root.$emit('bv::refresh::table', 'simple-table')
      })
    }
  }
}
</script>

<style></style>
