<template>
  <b-card no-body class="pb-1 mb-1 classification">
    <div>
      <div class="px-1 pt-2 d-flex justify-content-between">
        <div>
          <p class="mb-0 h3 font-weight-bolder">Conditions</p>
        </div>
        <div class="d-flex align-items-center">
          <p class="mb-0 pointer pr-1" @click="$emit('open-condition')">
            List conditions
          </p>
          <b-button
            variant="outline-white"
            class="p-0 mr-1"
            pressed
            @click="addCondition"
          >
            <feather-icon icon="PlusCircleIcon" size="12"></feather-icon>
          </b-button>
          <b-button
            variant="outline-white"
            class="p-0 mr-1"
            pressed
            @click="subsCondition"
          >
            <feather-icon icon="MinusCircleIcon" size="12"></feather-icon>
          </b-button>
          <b-button
            variant="outline-white"
            class="p-0"
            pressed
            @click="duplicate"
          >
            <feather-icon icon="CopyIcon" size="12"></feather-icon>
          </b-button>
        </div>
      </div>
      <div v-if="conditions.length" class="mt-1 p-1">
        <validation-observer ref="conditionForm" v-slot="{ handleSubmit }">
          <b-form @submit.stop.prevent="handleSubmit(onSubmit)">
            <validation-provider
              v-slot="{ errors }"
              rules="required"
              name="Target"
            >
              <b-form-group label="Target">
                <v-select
                  v-model="target"
                  dir="ltr"
                  placeholder="select section or field"
                  :options="types"
                >
                  <template #search="{attributes, events}">
                    <input
                      class="vs__search"
                      :required="!target"
                      v-bind="attributes"
                      v-on="events"
                    />
                  </template>
                </v-select>
                <small class="text-danger">{{ errors[0] }}</small>
              </b-form-group>
            </validation-provider>
            <validation-provider v-slot="{ errors }" rules="required" name="If">
              <b-form-group label="If">
                <v-select
                  v-model="ifField"
                  dir="ltr"
                  placeholder="select field"
                  :options="fields"
                >
                  <template #search="{attributes, events}">
                    <input
                      class="vs__search"
                      :required="!ifField"
                      v-bind="attributes"
                      v-on="events"
                    />
                  </template>
                </v-select>
                <small class="text-danger">{{ errors[0] }}</small>
              </b-form-group>
            </validation-provider>
            <b-row>
              <b-col>
                <validation-provider
                  v-slot="{ errors }"
                  rules="required"
                  name="Operator"
                >
                  <b-form-group label="Operator">
                    <v-select
                      v-model="operator"
                      dir="ltr"
                      placeholder="operator"
                      :options="operators"
                    >
                      <template #search="{attributes, events}">
                        <input
                          class="vs__search"
                          :required="!operator"
                          v-bind="attributes"
                          v-on="events"
                        />
                      </template>
                    </v-select>
                    <small class="text-danger">{{ errors[0] }}</small>
                  </b-form-group>
                </validation-provider>
              </b-col>
              <b-col>
                <validation-provider
                  v-slot="validationContext"
                  :rules="{ required: true }"
                  name="Value"
                >
                  <b-form-group label="Value">
                    <b-form-input
                      id="condition-value"
                      v-model="value"
                      placeholder="expected value.."
                      :state="getValidationState(validationContext)"
                    />
                    <b-form-invalid-feedback id="condition-value">
                      {{ validationContext.errors[0] }}
                    </b-form-invalid-feedback>
                  </b-form-group>
                </validation-provider>
              </b-col>
            </b-row>
            <validation-provider
              v-slot="{ errors }"
              rules="required"
              name="Operator"
            >
              <b-form-group label="Then">
                <v-select
                  v-model="then"
                  dir="ltr"
                  placeholder="select section or field"
                  :options="sectionOrFieldList"
                >
                  <template #search="{attributes, events}">
                    <input
                      class="vs__search"
                      :required="!then"
                      v-bind="attributes"
                      v-on="events"
                    />
                  </template>
                </v-select>
                <small class="text-danger">{{ errors[0] }}</small>
              </b-form-group>
            </validation-provider>
            <b-form-group label="Default Visibility">
              <!-- <b-form-checkbox v-model="defaultVisibility">
                Not Visible
              </b-form-checkbox> -->
              <b-form-radio
                v-model="defaultVisibility"
                name="some-radios"
                :value="true"
              >
                Visible
              </b-form-radio>
              <b-form-radio
                v-model="defaultVisibility"
                name="some-radios"
                :value="false"
              >
                Not Visible
              </b-form-radio>
            </b-form-group>
            <b-button
              id="conditionFormSubmitButton"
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
    </div>
    <div v-if="conditions.length" class="p-1 d-flex justify-content-between">
      <div>
        <b-button variant="primary" pressed @click="save">
          <feather-icon icon="SaveIcon" size="15"></feather-icon>
          <span>Save</span>
        </b-button>
      </div>
      <div class="p-1">
        <b-pagination
          v-model="currentPage"
          :total-rows="filteredItems.length"
          :per-page="limit"
          @input="setSelectedCondition"
        />
      </div>
    </div>
  </b-card>
</template>
<script>
import vSelect from 'vue-select'
import { ValidationProvider, ValidationObserver } from 'vee-validate'

export default {
  components: {
    vSelect,
    ValidationProvider,
    ValidationObserver
  },
  data() {
    return {
      currentPage: 1,
      limit: 1,
      operators: ['=', '<', '>', '<=', '>=', '!='],
      types: ['sections', 'fields'],
      operator: null,
      value: '',
      filter: '',
      target: null,
      ifField: null,
      then: null,
      defaultVisibility: false
    }
  },
  computed: {
    conditions() {
      return this.$store.getters['formEditor/conditions']
    },
    sections() {
      return this.$store.getters['formEditor/sections'].map(section => ({
        label: section.title,
        id: section.id,
        type: 'section'
      }))
    },
    fields() {
      return this.$store.getters['formEditor/fields'].map(field => ({
        label: field.name,
        id: field.id,
        type: 'field'
      }))
    },
    sectionOrFieldList() {
      return (this.target && this[this.target]) || []
    },
    pageOptions() {
      const lastPageRows = this.filteredItems.length % this.limit
      const lastPage = Math.ceil(this.filteredItems.length / this.limit)
      const firstRow =
        this.currentPage > 1 ? (this.currentPage - 1) * this.limit + 1 : 1

      const calculatedLimit =
        this.filteredItems.length > this.limit
          ? this.limit
          : this.filteredItems.length
      const lastRow =
        lastPage === 1 || this.currentPage < lastPage || lastPageRows === 0
          ? firstRow - 1 + calculatedLimit
          : firstRow - 1 + lastPageRows
      return {
        firstRow: this.filteredItems.length ? firstRow : 0,
        lastRow
      }
    },
    pagedItems() {
      return this.filteredItems.slice(
        this.pageOptions.firstRow - 1,
        this.pageOptions.lastRow
      )
    },
    filteredItems() {
      if (this.filter) {
        const regex = new RegExp(`${this.filter.toLowerCase()}*`)
        return this.conditions.filter(item =>
          regex.test((item.name || '').toLowerCase())
        )
      } else return this.conditions
    }
  },
  mounted() {
    this.setSelectedCondition()
  },
  methods: {
    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null
    },
    setSelectedCondition() {
      const selectedConditions = this.conditions[this.currentPage - 1]
      // console.log(selectedConditions)
      if (selectedConditions) {
        this.target = selectedConditions.type
        this.ifField = this.fields.find(
          target => target.id === selectedConditions.if.id
        )
        this.then = this.sectionOrFieldList.find(
          then => then.id === selectedConditions.then.id
        )
        this.operator = selectedConditions.if.operator
        this.value = selectedConditions.if.value
        this.defaultVisibility = selectedConditions.defaultVisibility
      }
    },
    addCondition() {
      this.$store.commit('formEditor/ADD_CONDITION')
    },
    subsCondition() {
      this.$store.commit('formEditor/DELETE_CONDITION', this.currentPage - 1)
      this.currentPage = this.conditions.length
      this.setSelectedCondition()
    },
    duplicate() {
      const conditions = JSON.parse(JSON.stringify(this.conditions))
      const selectedConditions = conditions[this.currentPage - 1]
      if (selectedConditions) {
        this.$store.commit('formEditor/DUPLICATE_CONDITION', selectedConditions)
      }
    },
    save() {
      const submitButton = document.querySelector('#conditionFormSubmitButton')
      submitButton.click()
    },
    onSubmit() {
      this.$refs.conditionForm.validate().then(success => {
        if (!success) {
          this.toast('error', 'Please fill all the field')
          return
        }
        this.$store.commit('formEditor/UPDATE_CONDITION', {
          value: {
            type: this.target,
            if: {
              id: this.ifField.id,
              order: 0,
              operator: this.operator,
              value: this.value,
              name: this.ifField.label
            },
            then: {
              id: this.then.id,
              order: 0,
              operator: this.operator
            },
            defaultVisibility: this.defaultVisibility
          },
          index: this.currentPage - 1
        })
        this.toast('success', 'Condition saved')
      })
    }
  }
}
</script>

<style lang="scss" scoped>
@import '~/components/form-builder/scss/base/core/colors/palette-variables.scss';

.classification {
  border-top: 8px solid $primary;
}
</style>
