<template>
  <b-modal
    id="modal-add-verificator"
    ref="modal-add-verificator"
    v-model="show"
    title="Add Verificator"
    ok-title="Save"
    cancel-title="Cancel"
    cancel-variant="flat-secondary"
    no-close-on-backdrop
    :cancel-disabled="stateLoading"
    :ok-disabled="stateLoading"
    @show="resetModal"
    @hidden="resetModal"
    @ok="doSubmitFormAddVerifications"
  >
    <validation-observer ref="formAddVerificator" v-slot="{ handleSubmit }">
      <b-form @submit.stop.prevent="handleSubmit(doSubmitFormAddVerifications)">
        <!-- verify entity -->
        <validation-provider
          v-slot="validationContext"
          :rules="{ required: true }"
          name="Verify entity"
        >
          <b-form-group
            id="verification-entity-input"
            label="Verify entity"
            label-for="verification-entity"
          >
            <v-select
              id="verification-entity"
              v-model="form.entity"
              :class="
                `${
                  validationContext.errors[0]
                    ? 'border border-danger rounded'
                    : ''
                }`
              "
              :options="optionsEntity"
              :reduce="option => option.value"
              placeholder="Select type"
              label="text"
              aria-describedby="verification-entity-feedback"
            />

            <small
              id="verification-entity-feedback"
              :class="`${validationContext.errors[0] ? 'text-danger' : ''}`"
              class="d-block"
              style="margin-top: 4px"
            >
              {{ validationContext.errors[0] }}
            </small>
          </b-form-group>
        </validation-provider>

        <!-- verified by -->
        <validation-provider
          v-slot="validationContext"
          :rules="{ required: true }"
          name="Verify by"
        >
          <b-form-group
            id="verification-entityId-input"
            label="Verify by"
            label-for="verification-entityId"
          >
            <v-select
              id="verification-entityId"
              v-model="form.entityId"
              :class="
                `${
                  validationContext.errors[0]
                    ? 'border border-danger rounded'
                    : ''
                }`
              "
              :options="optionsBy"
              :reduce="option => option.id"
              placeholder="Select user or role name"
              label="name"
              aria-describedby="verification-entityId-feedback"
            />

            <small
              id="verification-entityId-feedback"
              :class="`${validationContext.errors[0] ? 'text-danger' : ''}`"
              class="d-block"
              style="margin-top: 4px"
            >
              {{ validationContext.errors[0] }}
            </small>
          </b-form-group>
        </validation-provider>
      </b-form>
    </validation-observer>
  </b-modal>
</template>

<script>
import vSelect from 'vue-select'
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import { mapState, mapGetters, mapActions, mapMutations } from 'vuex'

export default {
  components: {
    vSelect,
    ValidationProvider,
    ValidationObserver
  },
  props: {
    value: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      form: {
        id: null,
        enabled: false,
        entity: '',
        entityId: '',
        status: false
      },
      optionsEntity: [
        { value: 'user', text: 'User' },
        { value: 'role', text: 'Role' }
      ]
    }
  },
  computed: {
    ...mapState('flowEditor', {
      stateLoading: 'loading'
    }),
    ...mapGetters('flowEditor', ['formattedUsers', 'formattedRoles']),
    show: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    },
    optionsBy() {
      if (this.getEntity === 'user') return this.formattedUsers
      if (this.getEntity === 'role') return this.formattedRoles

      return []
    },
    getEntity() {
      return this.form.entity
    }
  },
  watch: {
    getEntity(newValue, oldValue) {
      if (oldValue === '') {
        return
      }

      return (this.form.entityId = '')
    }
  },
  methods: {
    ...mapMutations('flowEditor', {
      setFlowForms: 'SET_FLOW_FORMS'
    }),
    ...mapActions('flowEditor', ['doAddVerifications']),
    async doSubmitFormAddVerifications(VBModal) {
      try {
        // Prevent modal from closing
        VBModal.preventDefault()

        const isValidate = await this.$refs.formAddVerificator.validate()

        if (!isValidate) {
          return
        }

        this.doAddVerifications(this.form)

        this.$bvToast.toast('Verificator successfully saved!', {
          title: 'Info',
          variant: 'success',
          solid: true
        })

        // Hide the modal manually
        this.$nextTick(() => {
          this.show = !this.show
        })
      } catch (error) {
        console.error(error)
      }
    },
    resetModal() {
      try {
        this.form = {
          id: null,
          enabled: false,
          entity: '',
          entityId: '',
          status: false
        }
      } catch (error) {
        console.error(error)
      }
    }
  }
}
</script>
