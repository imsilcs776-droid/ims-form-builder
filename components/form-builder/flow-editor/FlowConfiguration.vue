<template>
  <div class="px-1 pt-1">
    <div class="border-bottom pb-1 mb-2">
      <p class="mb-0 font-weight-bolder">Flow Configuration</p>
    </div>

    <!-- form -->
    <validation-observer ref="flowFormValidation" v-slot="{ handleSubmit }">
      <b-form @submit.stop.prevent="handleSubmit(doSubmit)">
        <!-- flow name -->
        <validation-provider
          v-slot="validationContext"
          :rules="{ required: true }"
          name="Flow Name"
        >
          <b-form-group
            id="flow-name-input"
            label="Flow name"
            label-for="flow-name"
          >
            <b-form-input
              id="flow-name"
              v-model="name"
              :state="getValidationState(validationContext)"
              aria-describedby="flow-name-feedback"
              placeholder="Enter flow name"
            ></b-form-input>

            <b-form-invalid-feedback id="flow-name-feedback">
              {{ validationContext.errors[0] }}
            </b-form-invalid-feedback>
          </b-form-group>
        </validation-provider>

        <!-- description -->
        <validation-provider
          v-slot="validationContext"
          :rules="{ required: true }"
          name="Description"
        >
          <b-form-group
            id="flow-description-input"
            label="Description"
            label-for="flow-description"
          >
            <b-form-input
              id="flow-description"
              v-model="description"
              :state="getValidationState(validationContext)"
              placeholder="Enter short description"
              aria-describedby="flow-description-feedback"
            ></b-form-input>

            <b-form-invalid-feedback id="flow-description-feedback">
              {{ validationContext.errors[0] }}
            </b-form-invalid-feedback>
          </b-form-group>
        </validation-provider>

        <!-- company -->
        <validation-provider
          v-slot="validationContext"
          :rules="{ required: true }"
          name="Company"
        >
          <b-form-group
            id="flow-company-input"
            label="Select company"
            label-for="flow-company"
          >
            <v-select
              v-model="company"
              :options="companies"
              :reduce="option => option.id"
              :class="
                `${
                  validationContext.errors[0]
                    ? 'border border-danger rounded'
                    : ''
                }`
              "
              label="name"
              placeholder="Select companies"
              aria-describedby="flow-company-feedback"
              multiple
            ></v-select>

            <small
              id="flow-company-feedback"
              :class="`${validationContext.errors[0] ? 'text-danger' : ''}`"
              class="d-block"
              style="margin-top: 4px"
            >
              {{ validationContext.errors[0] }}
            </small>
          </b-form-group>
        </validation-provider>

        <!-- product -->
        <validation-provider
          v-slot="validationContext"
          :rules="{ required: true }"
          name="Product"
        >
          <b-form-group
            id="flow-product-input"
            label="Select product"
            label-for="flow-product"
          >
            <v-select
              id="flow-product"
              v-model="product"
              :options="products"
              :reduce="option => option.id"
              :class="
                `${
                  validationContext.errors[0]
                    ? 'border border-danger rounded'
                    : ''
                }`
              "
              label="name"
              placeholder="Select products"
              aria-describedby="flow-product-feedback"
              multiple
            ></v-select>

            <small
              id="flow-product-feedback"
              :class="`${validationContext.errors[0] ? 'text-danger' : ''}`"
              class="d-block"
              style="margin-top: 4px"
            >
              {{ validationContext.errors[0] }}
            </small>
          </b-form-group>
        </validation-provider>

        <b-button
          id="flowFormSubmitButton"
          type="submit"
          variant="primary"
          size="sm"
          class="hidden"
        >
          Submit
        </b-button>
      </b-form>
    </validation-observer>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import vSelect from 'vue-select'

export default {
  components: {
    ValidationProvider,
    ValidationObserver,
    vSelect
  },
  async fetch() {
    try {
      await this.$store.dispatch('flowEditor/getProducts')
      await this.$store.dispatch('flowEditor/getCompanies')
    } catch (err) {
      console.warn(err)
    }
  },
  computed: {
    flow() {
      return this.$store.state.flowEditor.flow
    },
    companies() {
      return this.$store.state.flowEditor.companies
    },
    products() {
      return this.$store.state.flowEditor.products
    },
    name: {
      get() {
        return this.$store.state.flowEditor.flow.name
      },
      set(val) {
        this.$store.commit('flowEditor/SET_FLOW_NAME', val)
      }
    },
    description: {
      get() {
        return this.$store.state.flowEditor.flow.description
      },
      set(val) {
        this.$store.commit('flowEditor/SET_FLOW_DESCRIPTION', val)
      }
    },
    company: {
      get() {
        return this.$store.state.flowEditor.flow.companyIds
      },
      set(val) {
        this.$store.commit('flowEditor/SET_FLOW_COMPANY', val)
      }
    },
    product: {
      get() {
        return this.$store.state.flowEditor.flow.productIds
      },
      set(val) {
        this.$store.commit('flowEditor/SET_FLOW_PRODUCT', val)
      }
    }
  },
  methods: {
    ...mapActions('flowEditor', ['doSaveFlow', 'doUpdateFlow']),
    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null
    },
    async showToast(success, message) {
      if (!success) {
        return this.$bvToast.toast('Failed to saved flow', {
          title: 'Warning',
          variant: 'warning',
          solid: true
        })
      }

      await setTimeout(() => {
        this.$bvToast.toast(`Flow ${message}`, {
          title: 'Info',
          variant: 'success',
          solid: true
        })
      }, 500)
    },
    async doSubmit() {
      try {
        const { id } = this.$route.params
        const isValidate = await this.$refs.flowFormValidation.validate()

        if (!isValidate || this.flow.forms.length === 0) {
          return this.$bvToast.toast('Step Form is required', {
            title: `Warning`,
            variant: 'warning',
            solid: true
          })
        }

        if (!id) {
          const { success, message } = await this.doSaveFlow()
          this.showToast(success, message)
        } else {
          const { success, message } = await this.doUpdateFlow(id)
          this.showToast(success, message)
        }

        this.$router.push('/')
      } catch (error) {
        console.error(error)
      }
    }
  }
}
</script>
