<template>
  <b-modal
    id="modal-classification"
    v-model="show"
    title="List of condition"
    size="xl"
    body-class="p-0"
    hide-footer
    hide-header
    no-close-on-backdrop
  >
    <div class="text-right">
      <b-btn variant="icon" @click="closeModal">
        <feather-icon icon="XIcon" size="20"></feather-icon>
      </b-btn>
    </div>
    <div class="pl-1 pr-1 pb-1">
      <b-row align-h="between" align-v="center">
        <b-col md="8">
          <h4 class="font-weight-bolder">List Conditions</h4>
        </b-col>
        <b-col md="4" align-self="center" class="text-right">
          <b-btn
            size="sm"
            variant="primary"
            :disabled="isAnyEdit"
            @click="addCondition"
          >
            <span>Add Condition</span>
          </b-btn>
        </b-col>
      </b-row>
    </div>
    <validation-observer ref="form" tag="form">
      <b-table
        :items="pagedItems"
        :fields="fieldsTable"
        select-mode="single"
        selectable
        responsive
        thead-tr-class="text-center"
        tbody-tr-class="text-center"
        @row-selected="rowSelect"
      >
        <template #cell(type)="data">
          <div v-if="data.item.isEdit">
            <validation-provider
              v-slot="{ errors }"
              name="Target Type"
              rules="required"
            >
              <v-select
                v-model="data.item.type"
                dir="ltr"
                :options="['sections', 'fields']"
                :clearable="false"
                @input="value => setType(value, data)"
              />
              <small class="text-danger">{{ errors[0] }}</small>
            </validation-provider>
          </div>
          <p v-else>{{ data.item.type }}</p>
        </template>
        <template #cell(if)="data">
          <b-row v-if="data.item.isEdit">
            <b-col class="p-0">
              <validation-provider
                v-slot="{ errors }"
                name="If Field"
                rules="required"
              >
                <v-select
                  v-model="data.item.if.id"
                  dir="ltr"
                  :options="fields"
                  :reduce="el => el.id"
                  :clearable="false"
                  @input="value => setIfField(value, data)"
                />
                <small class="text-danger">{{ errors[0] }}</small>
              </validation-provider>
            </b-col>
            <b-col class="p-0">
              <validation-provider
                v-slot="{ errors }"
                name="If Operator"
                rules="required"
              >
                <v-select
                  v-model="data.item.if.operator"
                  dir="ltr"
                  :options="operators"
                  :clearable="false"
                  @input="value => setOperator(value, data)"
                />
                <small class="text-danger">{{ errors[0] }}</small>
              </validation-provider>
            </b-col>
            <b-col class="p-0">
              <validation-provider
                v-slot="{ errors }"
                name="If Value"
                rules="required"
              >
                <b-form-input
                  v-if="getFieldIdentifier(data.item.if.id) === 'number'"
                  v-model.number="data.item.if.value"
                  placeholder="fill in value.."
                  type="number"
                  debounce="700"
                  @update="value => setValue(value, data)"
                />
                <b-form-datepicker
                  v-else-if="
                    getFieldIdentifier(data.item.if.id) === 'date-picker'
                  "
                  id="condition-datepicker"
                  v-model="data.item.if.value"
                  locale="id"
                />
                <v-select
                  v-else-if="
                    getFieldIdentifier(data.item.if.id) === 'check-box'
                  "
                  v-model="data.item.if.value"
                  :options="checkboxOptions"
                  placeholder="fill in value.."
                />
                <v-select
                  v-else-if="
                    ['drop-down', 'multiple-choice'].includes(
                      getFieldIdentifier(data.item.if.id)
                    )
                  "
                  v-model="data.item.if.value"
                  :options="getDecoratorItems(data.item.if.id)"
                  placeholder="fill in value.."
                />
                <b-form-timepicker
                  v-else-if="
                    getFieldIdentifier(data.item.if.id) === 'time-picker'
                  "
                  v-model="data.item.if.value"
                  locale="id"
                  placeholder="fill in value.."
                />
                <flat-pickr
                  v-else-if="
                    getFieldIdentifier(data.item.if.id) === 'date-time-picker'
                  "
                  v-model="data.item.if.value"
                  :config="config"
                  class="form-control"
                  placeholder="fill in value.."
                />
                <b-form-input
                  v-else
                  v-model="data.item.if.value"
                  debounce="700"
                  placeholder="fill in value.."
                  @update="value => setValue(value, data)"
                />
                <small class="text-danger">{{ errors[0] }}</small>
              </validation-provider>
            </b-col>
          </b-row>
          <b-row v-else>
            <b-col class="p-0">
              <p>{{ getFieldName(data.item.if.id) }}</p>
            </b-col>
            <b-col class="p-0">
              <p>{{ data.item.if.operator }}</p>
            </b-col>
            <b-col class="p-0">
              <p>{{ data.item.if.value }}</p>
            </b-col>
          </b-row>
        </template>
        <template #cell(then)="data">
          <div v-if="data.item.isEdit">
            <validation-provider
              v-if="data.item.type === 'sections'"
              v-slot="{ errors }"
              name="Then"
              rules="required"
            >
              <v-select
                v-model="data.item.then.id"
                dir="ltr"
                :options="sections"
                :reduce="el => el.id"
                :clearable="false"
                @input="value => setThen(value, data)"
              />
              <small class="text-danger">{{ errors[0] }}</small>
            </validation-provider>
            <validation-provider
              v-else-if="data.item.type === 'fields'"
              v-slot="{ errors }"
              name="Then"
              rules="required"
            >
              <v-select
                v-model="data.item.then.id"
                dir="ltr"
                :options="fields"
                :reduce="el => el.id"
                :clearable="false"
                @input="value => setThen(value, data)"
              />
              <small class="text-danger">{{ errors[0] }}</small>
            </validation-provider>
          </div>
          <div v-else>
            <p v-if="data.item.type === 'sections'">
              {{ getSectionName(data.item.then.id) }}
            </p>
            <p v-else-if="data.item.type === 'fields'">
              {{ getFieldName(data.item.then.id) }}
            </p>
          </div>
        </template>
        <template #cell(defaultVisibility)="data">
          <v-select
            v-if="data.item.isEdit"
            v-model="data.item.defaultVisibility"
            dir="ltr"
            label="text"
            :reduce="el => el.value"
            :options="booleanOptions"
            :clearable="false"
            @input="value => setDefaultVisibility(value, data)"
          />
          <p v-else>{{ data.item.defaultVisibility }}</p>
        </template>
        <template #cell(action)="data">
          <div v-if="!data.item.isEdit">
            <b-button
              v-b-tooltip.hover
              title="Edit condition"
              size="sm"
              icon
              variant="outline-primary"
              :disabled="isAnyEdit"
              @click="
                setIsEdit(true, data)
                handleEdit(data)
              "
            >
              <feather-icon icon="Edit2Icon" size="12"></feather-icon>
            </b-button>
            <b-button
              v-b-tooltip.hover
              title="Duplicate condition"
              size="sm"
              icon
              variant="outline-primary"
              @click="duplicateCondition(data)"
            >
              <feather-icon icon="CopyIcon" size="12"></feather-icon>
            </b-button>
            <b-button
              v-b-tooltip.hover
              title="Delete condition"
              size="sm"
              icon
              variant="outline-danger"
              @click="deleteCondition(data)"
            >
              <feather-icon icon="TrashIcon" size="12"></feather-icon>
            </b-button>
          </div>
          <div v-else>
            <!-- <b-button
              size="sm"
              icon
              variant="outline-danger"
              @click="
                handleDiscard(data)
                setIsEdit(false, data)
              "
            > -->
            <b-button
              size="sm"
              icon
              variant="outline-danger"
              @click="handleDiscard(data)"
            >
              <span>Discard</span>
            </b-button>
            <!-- <b-button
              size="sm"
              icon
              variant="success"
              @click="setIsEdit(false, data)"
            > -->
            <b-button
              size="sm"
              icon
              variant="success"
              @click="handleSave(data)"
            >
              <span>Save</span>
            </b-button>
          </div>
        </template>
      </b-table>
    </validation-observer>
    <div class="px-2 d-flex justify-content-between">
      <p class="mb-0">
        Showing {{ pageOptions.firstRow }} to {{ pageOptions.lastRow }} of
        {{ conditions.length }} entries
      </p>
      <b-pagination
        v-model="currentPage"
        hide-goto-end-buttons
        :total-rows="filteredItems.length"
        :per-page="limit"
      />
    </div>
  </b-modal>
</template>

<script>
import vSelect from 'vue-select'
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import flatPickr from 'vue-flatpickr-component'

export default {
  components: { vSelect, ValidationProvider, ValidationObserver, flatPickr },
  props: {
    value: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      currentPage: 1,
      limit: 10,
      fieldsTable: [
        { key: 'type', label: 'target Type' },
        'if',
        'then',
        'defaultVisibility',
        'action'
      ],
      operators: ['=', '<', '>', '<=', '>=', '!='],
      booleanOptions: [
        {
          text: 'true',
          value: true
        },
        {
          text: 'false',
          value: false
        }
      ],
      condition: {
        id: '',
        type: '',
        if: {
          id: '',
          order: 0,
          operator: '',
          value: '',
          name: ''
        },
        then: {
          id: '',
          order: 0,
          operator: ''
        },
        defaultVisibility: false,
        isEdit: true
      },
      tempCondition: {},
      checkboxOptions: ['true', 'false']
    }
  },
  computed: {
    config() {
      const config = {
        mode: 'single',
        enableTime: true,
        altInput: true,
        dateFormat: 'Y-m-dTH:i:s',
        altFormat: 'F j, Y  H:i:s'
      }
      return config
    },
    show: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      }
    },
    sections() {
      return this.$store.getters['formEditor/sections'].map(section => ({
        label: section.title,
        id: section.id,
        type: 'section'
      }))
    },
    fields() {
      return this.$store.getters['formEditor/fields']
        .filter(
          field =>
            field.identifier === 'number' ||
            field.identifier === 'text' ||
            field.identifier === 'date-picker' ||
            field.identifier === 'check-box' ||
            field.identifier === 'long-text' ||
            field.identifier === 'drop-down' ||
            field.identifier === 'multiple-choice' ||
            field.identifier === 'time-picker' ||
            field.identifier === 'date-time-picker'
        )
        .map(field => ({
          label: field.name,
          id: field.id,
          type: 'field',
          identifier: field.identifier,
          properties: field.properties
        }))
    },
    selectedVersion() {
      return this.$store.state.formEditor.selectedVersion
    },
    form() {
      return this.$store.state.formEditor.form
    },
    activeVersion() {
      return this.form.active_version
    },
    conditions() {
      // return this.$store.getters['formEditor/conditions']
      return this.form?.versions[this.selectedVersion]?.conditions ?? []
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
    },
    isAnyEdit() {
      let status = false
      this.filteredItems.forEach(item => {
        if (item.isEdit === true) status = true
      })
      return status
    }
  },
  methods: {
    handleEdit(val) {
      this.tempCondition = JSON.parse(JSON.stringify(val.item))
      this.tempCondition.isEdit = false
    },
    handleDiscard(val) {
      const { if: ifCond, then, type } = this.tempCondition
      if (type && ifCond?.id && ifCond?.operator && ifCond?.value && then.id) {
        this.$store.commit('formEditor/UPDATE_SPECIFIC_CONDITION', {
          id: val.item.id,
          value: this.tempCondition
        })
        this.setIsEdit(false, {
          index: val.index,
          item: this.tempCondition
        })
      } else {
        this.deleteCondition(val)
      }
    },
    handleSave(val) {
      this.$refs.form.validate().then(success => {
        if (success) {
          this.setIsEdit(false, val)
        }
      })
    },
    getFieldName(fieldId) {
      const selectedField = this.fields.find(field => field.id === fieldId)
      return selectedField ? selectedField.label : null
    },
    getFieldIdentifier(fieldId) {
      const selectedField = this.fields.find(field => field.id === fieldId)
      return selectedField ? selectedField.identifier : null
    },
    getSectionName(sectionId) {
      const selectedSection = this.sections.find(
        section => section.id === sectionId
      )
      return selectedSection ? selectedSection.label : null
    },
    closeModal() {
      this.$emit('close-condition')
    },
    rowSelect(e) {
      this.$emit('row-selected', e)
    },
    setType(type, { index, item }) {
      const paginationIndex = (this.currentPage - 1) * this.limit + index
      this.$store.commit('formEditor/UPDATE_CONDITION', {
        index: paginationIndex,
        value: {
          ...item,
          type,
          then: {
            ...item.then,
            id: '',
            operator: ''
          }
        }
      })
    },
    setIfField(ifField, { index, item }) {
      const paginationIndex = (this.currentPage - 1) * this.limit + index
      this.$store.commit('formEditor/UPDATE_CONDITION', {
        index: paginationIndex,
        value: {
          ...item,
          if: {
            ...item.if,
            id: ifField
          }
        }
      })
    },
    setOperator(operator, { index, item }) {
      const paginationIndex = (this.currentPage - 1) * this.limit + index
      this.$store.commit('formEditor/UPDATE_CONDITION', {
        index: paginationIndex,
        value: {
          ...item,
          if: {
            ...item.if,
            operator
          },
          then: {
            ...item.then,
            operator
          }
        }
      })
    },
    setValue(value, { index, item }) {
      const paginationIndex = (this.currentPage - 1) * this.limit + index
      this.$store.commit('formEditor/UPDATE_CONDITION', {
        index: paginationIndex,
        value: {
          ...item,
          if: {
            ...item.if,
            value
          }
        }
      })
    },
    setThen(then, { index, item }) {
      const paginationIndex = (this.currentPage - 1) * this.limit + index
      this.$store.commit('formEditor/UPDATE_CONDITION', {
        index: paginationIndex,
        value: {
          ...item,
          then: {
            ...item.then,
            id: then
          }
        }
      })
    },
    setIsEdit(isEdit, { index, item }) {
      const paginationIndex = (this.currentPage - 1) * this.limit + index
      this.$store.commit('formEditor/UPDATE_CONDITION', {
        index: paginationIndex,
        value: {
          ...item,
          isEdit
        }
      })
    },
    setDefaultVisibility(defaultVisibility, { index, item }) {
      const paginationIndex = (this.currentPage - 1) * this.limit + index
      this.$store.commit('formEditor/UPDATE_CONDITION', {
        index: paginationIndex,
        value: {
          ...item,
          defaultVisibility
        }
      })
    },
    addCondition() {
      this.$store.commit('formEditor/ADD_CONDITION')
      this.condition = this.conditions[this.conditions.length - 1]
      this.tempCondition = JSON.parse(JSON.stringify(this.condition))
    },
    editCondition(data) {
      console.log(JSON.stringify(data.item))
    },
    duplicateCondition(val) {
      const conditions = JSON.parse(JSON.stringify(this.conditions))
      const paginationIndex = (this.currentPage - 1) * this.limit + val.index
      const selectedConditions = conditions[paginationIndex]
      if (selectedConditions) {
        this.$store.commit('formEditor/DUPLICATE_CONDITION', selectedConditions)
      }
    },
    deleteCondition(data) {
      this.$swal({
        title: 'Delete Condition',
        html:
          'Are you sure you want to <b>delete</b> the selected <b>condition</b>?',
        icon: 'warning',
        showCancelButton: true,
        cancelButtonText: 'Cancel',
        confirmButtonText: 'Delete',
        customClass: {
          cancelButton: 'btn btn-primary ml-1',
          confirmButton: 'btn btn-danger'
        },
        buttonsStyling: false
      }).then(result => {
        if (result.value) {
          this.$store.commit('formEditor/DELETE_CONDITION', data.item.id)
        }
      })
    },
    getDecoratorItems(fieldId) {
      const selectedField = this.fields.find(field => field.id === fieldId)
      return selectedField?.properties?.decorator?.items
        ? selectedField?.properties?.decorator?.items.map(item => item.value)
        : []
    }
  }
}
</script>
<style lang="scss">
#modal-classification .table-responsive {
  overflow: visible;
}
</style>
