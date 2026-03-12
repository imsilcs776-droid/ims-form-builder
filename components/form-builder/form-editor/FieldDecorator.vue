<template>
  <div v-if="decorator.length > 0">
    <div v-if="isRangeDate">
      <p class="mb-0 text-capitalize">
        <small>{{ decorator[0] | camelToNormal }}</small>
      </p>
      <b-form-group>
        <flat-pickr
          v-model="data"
          class="form-control"
          :disabled="checkDisabledInEditor()"
        />
      </b-form-group>
    </div>
    <div v-if="isRangeTime">
      <p class="mb-0 text-capitalize">
        <small>{{ decorator[0] | camelToNormal }}</small>
      </p>
      <b-form-group>
        <b-form-timepicker v-model="data" locale="id" />
      </b-form-group>
    </div>
    <div v-else-if="decorator[0] === 'label'">
      <p class="mb-0 text-capitalize">
        <small>{{ decorator[0] | camelToNormal }}</small>
      </p>
      <validation-provider
        v-slot="validationContext"
        rules="required"
        name="label"
      >
        <b-form-group>
          <b-form-input
            v-model="data"
            name="label"
            :placeholder="
              `Enter ${$options.filters.camelToNormal(decorator[0])} here..`
            "
            :disabled="checkDisabledInEditor()"
            :state="
              getValidationState(validationContext) &&
                !isLabelDuplicated(decorator[1], fieldId)
            "
            debounce="500"
          />
          <b-form-invalid-feedback id="condition-value">
            {{
              isLabelDuplicated(decorator[1], fieldId)
                ? 'Duplicate Label Detected'
                : validationContext.errors[0]
            }}
          </b-form-invalid-feedback>
        </b-form-group>
      </validation-provider>
    </div>
    <div
      v-else-if="
        typeof decorator[1] === 'string' && !isRangeDate && !isRangeTime
      "
    >
      <p class="mb-0 text-capitalize">
        <small>{{ decorator[0] | camelToNormal }}</small>
      </p>
      <b-form-group>
        <b-form-input
          v-model="data"
          name="label"
          :placeholder="
            `Enter ${$options.filters.camelToNormal(decorator[0])} here..`
          "
          :disabled="checkDisabledInEditor()"
          debounce="500"
        />
      </b-form-group>
    </div>
    <div
      v-if="typeof decorator[1] === 'number' && checkShowColumn()"
      class="mb-2"
    >
      <p class="mb-0 text-capitalize">
        <small>{{ decorator[0] | camelToNormal }}</small>
      </p>
      <b-input-group>
        <b-input-group-prepend>
          <b-button
            variant="outline-secondary"
            :disabled="data === min || checkDisabledInEditor()"
            @click="subsData"
          >
            <feather-icon icon="MinusCircleIcon" />
          </b-button>
        </b-input-group-prepend>
        <b-form-input
          v-model.number="data"
          type="number"
          style="text-align: center;"
          :min="min"
          :max="max"
          :disabled="checkDisabledInEditor()"
        />
        <b-input-group-append>
          <b-button
            variant="outline-secondary"
            :disabled="data === max || checkDisabledInEditor()"
            @click="addData"
          >
            <feather-icon icon="PlusCircleIcon" />
          </b-button>
        </b-input-group-append>
      </b-input-group>
    </div>
    <div v-else-if="typeof decorator[1] === 'boolean'" class="mb-2 d-flex">
      <div style="width: 96px;">
        <p class="mb-0 mr-1 text-capitalize">
          <small>{{ decorator[0] | camelToNormal }}</small>
        </p>
      </div>
      <b-form-checkbox
        v-model="data"
        :disabled="checkDisabledInEditor()"
        switch
        inline
      >
      </b-form-checkbox>
    </div>
    <div v-else-if="Array.isArray(decorator[1]) && !exception" class="mb-2">
      <div style="width: 96px;">
        <p class="mb-0 mr-1 text-capitalize">
          <small>{{ decorator[0] | camelToNormal }}</small>
        </p>
      </div>
      <div id="items-select" class="d-flex justify-content-between mb-1">
        <div class="flex-fill pr-1" @keyup.enter="addItems">
          <b-form-input
            v-model="itemVal"
            placeholder="Hit enter to create item"
            @keyup.enter="addItems"
          />
        </div>
        <div>
          <b-button
            v-b-tooltip.hover
            title="type and click button or enter"
            variant="primary"
            class="btn-icon"
            @click="addItems"
          >
            <feather-icon icon="PlusIcon"></feather-icon>
          </b-button>
        </div>
      </div>
      <b-row v-for="(val, index) in arrItems" :key="index">
        <b-col md="10">
          <p class="mb-0 text-truncate">
            {{ val.text }}
          </p>
        </b-col>
        <b-col md="2">
          <b-button variant="flat-danger" class="btn-icon p-0" size="sm">
            <feather-icon icon="XIcon" @click="handleDeleteItem(index)" />
          </b-button>
        </b-col>
      </b-row>
    </div>
    <div v-else-if="Array.isArray(decorator[1]) && exception" class="mb-2">
      <div style="width: 96px;">
        <p class="mb-0 mr-1 text-capitalize">
          <small>{{ decorator[0] | camelToNormal }}</small>
        </p>
      </div>
      <div id="items-select">
        <div class="flex-fill pr-1" @keyup.enter="addItems">
          <v-select
            v-model="data"
            :options="acceptedOptions"
            multiple
          ></v-select>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import vSelect from 'vue-select'
import { mapState, mapGetters } from 'vuex'
import flatPickr from 'vue-flatpickr-component'
import { ValidationProvider } from 'vee-validate'
import { acceptedOptions } from '~/utils/accepted-file-upload'

export default {
  components: {
    vSelect,
    flatPickr,
    ValidationProvider
  },
  props: {
    decorator: {
      type: Array,
      default: () => []
    },
    config: {
      type: Object,
      default: () => {}
    },
    value: {
      type: [Number, String, Array, Boolean],
      default: ''
    },
    identifier: {
      type: String,
      default: ''
    },
    fieldId: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      acceptedOptions,
      items: [],
      item: '',
      itemVal: ''
    }
  },
  computed: {
    ...mapState('formEditor', ['initForm', 'selectedVersion']),
    ...mapGetters('formEditor', ['isCurrentFieldLabelExist']),
    activeFieldIdsInit() {
      return (
        this.initForm.versions[this.selectedVersion]?.sections
          .map(section => section.fields.map(field => field.id))
          .flat(1) ?? []
      )
    },
    arrItems() {
      return this.decorator[0] === 'items' && this.config?.items
        ? this.config?.items
        : this.data
    },
    isRangeDate() {
      return (
        (this.decorator[0] === 'start' || this.decorator[0] === 'end') &&
        (this.identifier === 'range-date' ||
          this.identifier === 'date-time-range-picker')
      )
    },
    isRangeTime() {
      return (
        (this.decorator[0] === 'start' || this.decorator[0] === 'end') &&
        this.identifier === 'range-time'
      )
    },
    data: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
        if (
          this.decorator[0] === 'label' &&
          !this.activeFieldIdsInit.includes(this.fieldId)
        )
          this.$emit('update-name', {
            value: value.toLowerCase().replace(/[^a-zA-Z0-9]/g, '_'),
            prop: 'name'
          })
      }
    },
    exception() {
      return ['rules'].includes(this.decorator[0])
    },
    min() {
      if (this.decorator[0] === 'columns') return 0
      return ''
    },
    max() {
      if (this.decorator[0] === 'columns') return 12
      return ''
    },
    itemText() {
      return this.config.itemText
    },
    itemValue() {
      return this.config.itemValue
    },
    id() {
      return this.$route.params?.id
    },
    tempIsBulk() {
      return this.$store.state.formEditor.tempIsBulk
    },
    form() {
      return this.$store.state.formEditor.form
    },
    activeVersion() {
      return this.form.versions.find(version => {
        return version.id === this.form.active_version
      })
    },
    isBulk() {
      if (this.activeVersion && this.id) {
        return this.activeVersion?.is_bulk
      } else if (!this.id) {
        return this.tempIsBulk
      } else {
        return false
      }
    },
    formMode() {
      return this.$store.state.formEditor.formMode
    }
  },
  watch: {
    data() {
      if (this.decorator[0] === 'columns') {
        if (typeof this.data === 'string') this.data = 0
        else if (this.data > this.max) this.data = this.max
      } else if (this.decorator[0] === 'items') {
        if (this.data.length < this.items.length) {
          this.items = this.data
        }
      } else if (this.decorator[0] === 'max' || this.decorator[0] === 'min') {
        if (typeof this.data === 'string') this.data = 0
      }
    }
  },
  methods: {
    addData() {
      if (this.data < this.max || this.max === '') this.data++
    },
    subsData() {
      if (this.data > this.min || this.min === '') this.data--
    },
    addItems() {
      if (this.itemVal !== '') {
        this.items = this.arrItems
        this.items.push({
          text: this.itemVal.charAt(0).toUpperCase() + this.itemVal.slice(1),
          value: this.itemVal
        })
        this.data = this.items
        this.itemVal = ''
      }
    },
    checkDisabledInEditor() {
      if (['label', 'placeholder', 'columns'].includes(this.decorator[0]))
        return false
      else if (this.isBulk && this.formMode === 'editor') return true
      return false
    },
    checkShowColumn() {
      if (
        this.decorator[0] === 'columns' &&
        this.isBulk &&
        this.formMode === 'builder'
      )
        return false
      return true
    },
    handleDeleteItem(index) {
      this.data = this.data.filter((data, idx) => idx !== index)
    },
    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null
    },
    isLabelDuplicated(val, fieldId) {
      return this.isCurrentFieldLabelExist(val, fieldId)
    }
  }
}
</script>
<style lang="scss">
@import 'components/form-builder/scss/vue/libs/vue-flatpicker.scss';
</style>
