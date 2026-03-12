<template>
  <div v-if="properties">
    <div class="d-flex justify-content-between">
      <p class="mb-0 text-capitalize mb-1">
        <!-- eslint-disable vue/no-v-html -->
        <small
          v-show="properties.decorator.label"
          class="field-label"
          v-html="`${properties.decorator.label}`"
        >
        </small>
        <!-- eslint-enable vue/no-v-html -->
        <b-button
          v-if="isApproval"
          size="sm"
          :variant="
            typeof solved() === 'undefined'
              ? `flat-primary`
              : solved()
              ? `flat-success`
              : `flat-danger`
          "
          pressed
          @click="openComment"
        >
          <feather-icon
            :icon="
              typeof solved() === 'undefined'
                ? `EditIcon`
                : solved()
                ? `CheckCircleIcon`
                : `AlertCircleIcon`
            "
            class="mr-50"
          />
          <span class="align-middle">
            {{
              typeof solved() === 'undefined'
                ? 'Berikan Catatan'
                : 'Catatan Revisi'
            }}
          </span>
        </b-button>
      </p>
    </div>
    <div
      class="d-flex justify-content-between"
      :style="{
        '--fontSize':
          properties.textEditor.size !== ''
            ? `${properties.textEditor.size}px`
            : '',
        '--fontStyle':
          properties.textEditor.style === 'italic' &&
          properties.textEditor.style,
        '--fontWeight':
          properties.textEditor.style === 'bold' && properties.textEditor.style,
        '--textAlign': properties.textEditor.align
      }"
    >
      <div
        class="field-container flex-fill"
        :class="{
          'mr-1': properties.remarks.enabled || properties.help.enabled
        }"
      >
        <field-text
          v-if="fieldIdentifier === 'text'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
          :title="properties.decorator.label"
        ></field-text>
        <field-long-text
          v-else-if="fieldIdentifier === 'long-text'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-long-text>
        <field-timer
          v-else-if="fieldIdentifier === 'timer'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-timer>
        <field-number
          v-else-if="fieldIdentifier === 'number'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-number>
        <field-checkbox
          v-else-if="fieldIdentifier === 'check-box'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-checkbox>
        <field-multiple
          v-else-if="fieldIdentifier === 'multiple-choice'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-multiple>
        <field-dropdown
          v-else-if="fieldIdentifier === 'drop-down'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-dropdown>
        <field-date-picker
          v-else-if="fieldIdentifier === 'date-picker'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-date-picker>
        <field-time-picker
          v-else-if="fieldIdentifier === 'time-picker'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-time-picker>
        <field-range-date
          v-else-if="fieldIdentifier === 'range-date'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-range-date>
        <field-range-time
          v-else-if="fieldIdentifier === 'range-time'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-range-time>
        <field-date-time
          v-else-if="fieldIdentifier === 'date-time-picker'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-date-time>
        <field-date-time
          v-else-if="
            fieldIdentifier === 'date-time-range' ||
              fieldIdentifier === 'date-time-range-picker'
          "
          v-model="inputVal"
          range
          v-bind="properties"
          :disabled="disabled"
        ></field-date-time>
        <field-file-upload
          v-else-if="identifier === 'file-image-upload'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-file-upload>
        <field-camera
          v-else-if="identifier === 'camera-based'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-camera>
        <field-scale
          v-else-if="identifier === 'scale-input'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-scale>
        <field-collection
          v-else-if="identifier === 'collection'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
          :name="name"
          @add-collection="addCollection"
        ></field-collection>
        <field-excel
          v-else-if="identifier === 'excel'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-excel>
        <field-diagram
          v-else-if="identifier === 'diagram'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-diagram>
        <field-index-probis
          v-else-if="identifier === 'index-probis'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-index-probis>
        <field-kebijakan
          v-else-if="identifier === 'kebijakan'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-kebijakan>
        <field-resiko
          v-else-if="identifier === 'resiko'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-resiko>
        <field-related-document
          v-else-if="identifier === 'related-document'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
          :title="properties.decorator.label"
        ></field-related-document>
        <field-related-document-procedure
          v-else-if="identifier === 'related-document-procedure'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-related-document-procedure>
        <field-related-document-ik
          v-else-if="identifier === 'related-document-ik'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-related-document-ik>
        <field-related-document-form
          v-else-if="identifier === 'related-document-form'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-related-document-form>
        <field-index-work-instruction
          v-else-if="identifier === 'index-work-instruction'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-index-work-instruction>
        <field-table
          v-else-if="identifier === 'table'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-table>
        <field-change-history-table
          v-else-if="identifier === 'change-history-table'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-change-history-table>
        <field-excel-procedure
          v-else-if="identifier === 'excel-procedure'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-excel-procedure>
        <field-indikator-kinerja
          v-else-if="identifier === 'indikator-kinerja'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-indikator-kinerja>
        <field-word-editor
          v-else-if="identifier === 'word-editor'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-word-editor>
        <field-bab-tambahan
          v-else-if="identifier === 'bab-tambahan'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-bab-tambahan>
        <field-ruang-lingkup
          v-else-if="identifier === 'ruang-lingkup'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-ruang-lingkup>
        <field-data-table-maker
          v-else-if="identifier === 'data-table-maker'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-data-table-maker>
        <field-index-checklist-form
          v-else-if="identifier === 'index-checklist-form'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-index-checklist-form>
        <field-diagram-building-block
          v-else-if="identifier === 'diagram-building-block'"
          v-model="inputVal"
          v-bind="properties"
          :disabled="disabled"
        ></field-diagram-building-block>
      </div>
      <div
        v-if="properties.remarks.enabled"
        :class="{ 'mr-1': properties.help.enabled }"
      >
        <b-form-textarea
          v-model="remarks"
          dense
          solo
          height="80"
          placeholder="Enter remarks..."
        />
      </div>
      <div v-if="properties.help.enabled">
        <b-button text icon color="info" @click="helpDialog = true">
          <feather-icon icon="HelpCircleIcon" />
        </b-button>
        <b-modal v-model="helpDialog" width="500" hide-footer>
          <b-card>
            <b-col class="pa-4">
              <b-col>
                <p class="mb-0 text-h6 text-center">
                  Help Description
                </p>
              </b-col>
              <b-col v-if="properties.help.image" class="px-4">
                <v-img :src="properties.help.image" max-width="480" />
              </b-col>

              <b-col class="py-4">
                <div class="mb-2 border-top" />
                <article>
                  {{ properties.help.description }}
                </article>
              </b-col>
            </b-col>
          </b-card>
        </b-modal>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    id: {
      type: String,
      default: ''
    },
    name: {
      type: String,
      default: ''
    },
    identifier: {
      type: String,
      default: ''
    },
    properties: {
      type: Object,
      required: true
    },
    disabled: {
      type: Boolean,
      default: false
    },
    defaultValue: {
      type: [String, Array, Number, Boolean, Object],
      default: ''
    },
    value: {
      type: [String, Array, Number, Boolean, File, Object],
      default: ''
    },
    // detailValue: {
    //   type: Object,
    //   required: true
    // },
    // detailFile: {
    //   type: Object,
    //   required: true
    // },
    fields: {
      type: Array,
      default: () => []
    },
    isApproval: {
      type: Boolean,
      default: false
    },
    showComment: {
      type: Object,
      default: () => {}
    },
    allHistory: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      remarks: '',
      helpDialog: false,
      collection: {}
    }
  },
  computed: {
    isShow: {
      deep: true,
      set(val) {
        this.$emit('update:showComment', val)
      },
      get() {
        return this.showComment
      }
    },
    inputVal: {
      get() {
        return this.defaultValue || this.value
      },
      set(val) {
        this.$emit('add-collection', {
          name: this.name,
          value: this.collection
        })
        this.$emit('input', val)
      }
    },
    fieldIdentifier() {
      return this.identifier || this.properties?.identifier || ''
    },
    isFullWidth() {
      return (
        this.properties.decorator?.columns === 0 ||
        this.properties.decorator?.columns >= 10
      )
    },
    classificationsCount() {
      return this.properties.classifications.length
    },
    conditions() {
      return this.$store.getters['formEditor/conditions']
    },
    fieldConditions() {
      return this.conditions.filter(condition => condition.type === 'fields')
    },
    hiddenFields() {
      return this.fieldConditions.map(condition => condition.then.id)
    },
    countConditions() {
      return this.conditions.filter(
        item => item.then.id === this.id || item.if.id === this.id
      ).length
    },
    isFieldHidden() {
      return this.hiddenFields.includes(this.id)
    }
  },
  mounted() {
    if (this.defaultValue) this.$emit('input', this.defaultValue)
  },
  methods: {
    openRichTextEditor() {
      this.$emit('open-rich-editor')
    },
    onDeleteField() {
      this.$swal({
        title: 'Delete Field',
        html:
          'Are you sure you want to <b>delete</b> the selected <b>field</b>?',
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
          this.$emit('delete-field')
        }
      })
    },
    duplicate() {
      this.$emit('duplicate')
    },
    openClassificationDetail() {
      this.$store.commit('formEditor/SET_SELECTED_FIELD', this.id)
      this.$emit('open-classification-detail')
    },
    toCondition() {
      this.$store.commit('formEditor/SET_FORM_MODE', 'condition')
    },
    addCollection({ name, value }) {
      this.collection[name] = value
    },
    openComment() {
      this.isShow = {
        id: this.id,
        label: this.properties.decorator.label,
        open: true
      }
    },
    solved() {
      return this.allHistory.find(v => v.form_field === this.id)?.solved
    }
  }
}
</script>
<style lang="scss">
.field-action.hide {
  span {
    display: none;
  }
}
.field-label {
  p {
    margin-bottom: 0;
  }
}
.field-container {
  input {
    font-style: var(--fontStyle);
    font-weight: var(--fontWeight);
    font-size: var(--fontSize);
    text-align: var(--textAlign);
  }
  textarea {
    font-style: var(--fontStyle);
    font-weight: var(--fontWeight);
    font-size: var(--fontSize);
    text-align: var(--textAlign);
  }
}
</style>
