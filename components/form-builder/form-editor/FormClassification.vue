<template>
  <b-card no-body class="mb-1 classification">
    <div>
      <div class="px-1 pt-2 d-flex justify-content-between">
        <div>
          <p class="mb-0 h3 font-weight-bolder">Classification</p>
        </div>
        <div class="d-flex align-items-center mb-1">
          <p class="mb-0 pointer pr-1" @click="$emit('open-classification')">
            List classification
          </p>
          <b-button
            variant="outline-white"
            class="p-0 mr-1"
            pressed
            @click="addClassification"
          >
            <feather-icon icon="PlusCircleIcon" size="12"></feather-icon>
          </b-button>
          <b-button
            variant="outline-white"
            class="p-0 mr-1"
            pressed
            @click="subsClassification"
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
      <div v-if="filteredItems.length" class="mt-1 p-1">
        <validation-observer ref="classificationForm" v-slot="{ handleSubmit }">
          <b-form @submit.stop.prevent="handleSubmit(onSubmit)">
            <validation-provider
              v-slot="validationContext"
              :rules="{ required: true }"
              name="Name"
            >
              <b-form-group label="Name" for="classification-name">
                <b-form-input
                  id="classification-name"
                  v-model="name"
                  placeholder="Classification name.."
                  :state="getValidationState(validationContext)"
                />
                <b-form-invalid-feedback id="condition-value">
                  {{ validationContext.errors[0] }}
                </b-form-invalid-feedback>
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
                  name="Name"
                >
                  <b-form-group label="Value" for="classification-value">
                    <b-form-input
                      id="classification-value"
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
            <div class="mb-2 d-flex">
              <div style="width: 96px;">
                <p class="mb-0 mr-1 text-capitalize">
                  <small>Alarm</small>
                </p>
              </div>
              <b-form-checkbox v-model="alarm" name="enabled" switch inline>
              </b-form-checkbox>
            </div>
            <b-button
              id="classificationFormSubmitButton"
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
    <div v-if="filteredItems.length" class="p-1 d-flex justify-content-between">
      <div>
        <b-button
          variant="outline-secondary"
          pressed
          @click="$emit('cancel-classification')"
        >
          <span>Cancel</span>
        </b-button>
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
          @input="setSelectedClassification"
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
      operators: ['=', '<', '>', '<=', '>='],
      name: '',
      operator: null,
      value: '',
      filter: '',
      alarm: false
    }
  },
  computed: {
    field() {
      return this.$store.getters['formEditor/field']
    },
    fieldSection() {
      return this.$store.getters['formEditor/fieldSectionIndex']
    },
    classifications() {
      return this.field?.properties.classifications || []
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
        return this.classifications.filter(item =>
          regex.test((item.name || '').toLowerCase())
        )
      } else return this.classifications
    }
  },
  mounted() {
    this.setSelectedClassification()
  },
  methods: {
    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null
    },
    updateClassification(classifications) {
      if (this.fieldSection) {
        this.$store.commit('formEditor/SET_PROPERTIES', {
          index: this.fieldSection.index,
          prop: 'classifications',
          value: classifications
        })
      }
    },
    setSelectedClassification() {
      const selectedClassification = this.classifications[this.currentPage - 1]
      if (selectedClassification) {
        this.name = selectedClassification.name
        this.alarm = selectedClassification.alarm
        this.operator = selectedClassification.treshold.operator
        this.value = selectedClassification.treshold.value
      }
    },
    addClassification() {
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      classifications.push({
        name: '',
        alarm: false,
        treshold: {
          operator: '',
          value: ''
        }
      })
      this.updateClassification(classifications)
    },
    subsClassification() {
      this.updateClassification(
        this.classifications.filter(
          (item, index) => index !== this.currentPage - 1
        )
      )
      this.setSelectedClassification()
    },
    duplicate() {
      const classifications = JSON.parse(JSON.stringify(this.classifications))
      const selectedClassification = classifications[this.currentPage - 1]
      if (selectedClassification) {
        classifications.push({
          ...selectedClassification,
          id: null
        })
      }
      this.updateClassification(classifications)
    },
    save() {
      const submitButton = document.querySelector(
        '#classificationFormSubmitButton'
      )
      submitButton.click()
    },
    onSubmit() {
      this.$refs.classificationForm.validate().then(success => {
        if (!success) {
          this.toast('error', 'Please fill all the field')
          return
        }
        const classifications = JSON.parse(JSON.stringify(this.classifications))
        classifications.splice(this.currentPage - 1, 1, {
          name: this.name,
          alarm: this.alarm,
          treshold: {
            operator: this.operator,
            value: this.value
          }
        })
        this.updateClassification(classifications)
        this.toast('success', 'Classification saved')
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
