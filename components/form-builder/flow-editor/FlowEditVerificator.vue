<template>
  <b-modal
    id="modal-edit-verificator"
    ref="modal-edit-verificator"
    v-model="show"
    title="Edit Verificator"
    ok-title="Save"
    cancel-title="Cancel"
    cancel-variant="flat-secondary"
    no-close-on-backdrop
    :cancel-disabled="stateLoading"
    :ok-disabled="stateLoading"
    @show="getStep"
    @hidden="resetModal"
    @ok="doSubmitFormEditVerifications"
  >
    <validation-observer ref="formEditVerificator" v-slot="{ handleSubmit }">
      <b-form
        @submit.stop.prevent="handleSubmit(doSubmitFormEditVerifications)"
      >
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

        <!-- order -->
        <validation-provider
          v-slot="validationContext"
          :rules="{ required: true }"
          name="Change order"
        >
          <b-form-group
            id="verification-order-input"
            label="Change order"
            label-for="verification-order"
          >
            <v-select
              id="verification-order"
              v-model="form.order"
              :class="
                `${
                  validationContext.errors[0]
                    ? 'border border-danger rounded'
                    : ''
                }`
              "
              :options="optionsOrder"
              :reduce="option => option.value"
              label="text"
              placeholder="Select order"
              aria-describedby="verification-order-feedback"
            />

            <small
              id="verification-order-feedback"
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
import { mapState, mapGetters, mapActions } from 'vuex'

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
    },
    selectId: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      form: {
        id: null,
        enabled: false,
        entity: '',
        entityId: '',
        status: false,
        order: null
      },
      optionsEntity: [
        { value: 'user', text: 'User' },
        { value: 'role', text: 'Role' }
      ],
      optionsOrder: []
    }
  },
  computed: {
    ...mapState('flowEditor', {
      stateStep: 'step',
      stateLoading: 'loading'
    }),
    ...mapGetters('flowEditor', [
      'formattedUsersWithCurrentUser',
      'formattedRolesWithCurrentRole'
    ]),
    show: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    },
    optionsBy() {
      if (this.getEntity !== 'user' && this.getEntity !== '') {
        return this.formattedRolesWithCurrentRole(this.form.entityId)
      }

      return this.formattedUsersWithCurrentUser(this.form.entityId)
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
    ...mapActions('flowEditor', ['doEditVerification']),
    async doSubmitFormEditVerifications(VBModal) {
      try {
        // Prevent modal from closing
        VBModal.preventDefault()

        const isValidate = await this.$refs.formEditVerificator.validate()

        if (!isValidate) {
          return
        }

        const order = this.form.order
        delete this.form.order
        this.doEditVerification({ value: this.form, order })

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
    getStep() {
      try {
        if (!this.selectId) return

        /* Create array from length of verification
         * This is used to set options from orders
         */
        const createArrayOfLength = Array.from(
          Array(this.stateStep.verifications.length),
          (item, index) => ({ value: index, text: index + 1 })
        )
        /* Get current verification */
        const verification = this.stateStep.verifications.find(
          verification => verification.id === this.selectId
        )
        const { id, enabled, entity, entityId, status } = verification
        /* Get current index of verification */
        const verificationIndex = this.stateStep.verifications.findIndex(
          verification => verification.id === this.selectId
        )

        this.optionsOrder = [
          ...this.optionsOrder,
          ...createArrayOfLength.map(item => item)
        ]
        this.form = {
          id,
          enabled,
          entity,
          entityId,
          status,
          order: verificationIndex
        }
      } catch (error) {
        console.error(error)
      }
    },
    resetModal() {
      try {
        this.optionsOrder = []
        this.form = {
          id: null,
          enabled: false,
          entity: '',
          entityId: '',
          status: false,
          order: null
        }
      } catch (error) {
        console.error(error)
      }
    }
  }
}
</script>
