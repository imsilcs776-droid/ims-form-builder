<template>
  <div v-if="properties">
    <div class="d-flex justify-content">
      <b-form-checkbox v-if="isBulk" v-model="bulkMode" :checked="bulkMode" />
      <p class="mb-0 text-capitalize">
        <!-- eslint-disable vue/no-v-html -->
        <small
          v-show="properties.decorator.label"
          class="field-label"
          v-html="`${properties.decorator.label}`"
        >
        </small>
        <b-badge variant="primary" style="margin-bottom: 3px">
          {{ identifier }}
        </b-badge>
        <!-- eslint-enable vue/no-v-html -->
      </p>
      <div v-if="isEditor" class="mb-25">
        <b-badge
          v-if="properties.classifications"
          v-b-tooltip.hover
          title="Classification"
          variant="warning"
          class="rounded-lg"
          style="margin-left: 2px"
        >
          <span>{{ classificationsCount }}</span>
          <feather-icon icon="TagIcon" class="ml-25" />
        </b-badge>
        <b-badge
          v-if="countConditions > 0"
          v-b-tooltip.hover
          title="Condition"
          href="#"
          variant="success"
          class="rounded-lg"
          @click="toCondition"
        >
          <span>{{ countConditions }}</span>
          <feather-icon icon="Share2Icon" class="ml-25" />
        </b-badge>
      </div>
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
          v-bind="properties"
        ></field-text>
        <field-long-text
          v-else-if="fieldIdentifier === 'long-text'"
          v-bind="properties"
        ></field-long-text>
        <field-timer
          v-else-if="fieldIdentifier === 'timer'"
          v-bind="properties"
        ></field-timer>
        <field-number
          v-else-if="fieldIdentifier === 'number'"
          v-bind="properties"
        ></field-number>
        <field-checkbox
          v-else-if="fieldIdentifier === 'check-box'"
          v-bind="properties"
        ></field-checkbox>
        <field-multiple
          v-else-if="fieldIdentifier === 'multiple-choice'"
          v-bind="properties"
        ></field-multiple>
        <field-dropdown
          v-else-if="fieldIdentifier === 'drop-down'"
          v-bind="properties"
        ></field-dropdown>
        <field-date-picker
          v-else-if="fieldIdentifier === 'date-picker'"
          v-bind="properties"
        ></field-date-picker>
        <field-time-picker
          v-else-if="fieldIdentifier === 'time-picker'"
          v-bind="properties"
        ></field-time-picker>
        <field-range-date
          v-else-if="fieldIdentifier === 'range-date'"
          v-bind="properties"
        ></field-range-date>
        <field-range-time
          v-else-if="fieldIdentifier === 'range-time'"
          v-bind="properties"
        ></field-range-time>
        <field-date-time
          v-else-if="fieldIdentifier === 'date-time-picker'"
          v-bind="properties"
        ></field-date-time>
        <field-date-time
          v-else-if="
            fieldIdentifier === 'date-time-range' ||
              fieldIdentifier === 'date-time-range-picker'
          "
          range
          v-bind="properties"
        ></field-date-time>
        <field-file-upload
          v-else-if="identifier === 'file-image-upload'"
          v-bind="properties"
        ></field-file-upload>
        <field-camera
          v-else-if="identifier === 'camera-based'"
          v-bind="properties"
        ></field-camera>
        <field-scale
          v-else-if="identifier === 'scale-input'"
          v-bind="properties"
        ></field-scale>
        <field-collection
          v-else-if="identifier === 'collection'"
          v-bind="properties"
        ></field-collection>
        <field-excel
          v-else-if="identifier === 'excel'"
          v-bind="properties"
        ></field-excel>
        <field-diagram
          v-else-if="identifier === 'diagram'"
          v-bind="properties"
        ></field-diagram>
        <field-index-probis
          v-else-if="identifier === 'index-probis'"
          v-bind="properties"
        ></field-index-probis>
        <field-kebijakan
          v-else-if="identifier === 'kebijakan'"
          v-bind="properties"
        ></field-kebijakan>
        <field-resiko
          v-else-if="identifier === 'resiko'"
          v-bind="properties"
        ></field-resiko>
        <field-related-document
          v-else-if="identifier === 'related-document'"
          v-bind="properties"
        ></field-related-document>
        <field-related-document-form
          v-else-if="identifier === 'related-document-form'"
          v-bind="properties"
        ></field-related-document-form>
        <field-related-document-ik
          v-else-if="identifier === 'related-document-ik'"
          v-bind="properties"
        ></field-related-document-ik>
        <field-related-document-procedure
          v-else-if="identifier === 'related-document-procedure'"
          v-bind="properties"
        ></field-related-document-procedure>
        <field-index-work-instruction
          v-else-if="identifier === 'index-work-instruction'"
          v-bind="properties"
        ></field-index-work-instruction>
        <field-table
          v-else-if="identifier === 'table'"
          v-bind="properties"
        ></field-table>
        <field-change-history-table
          v-else-if="identifier === 'change-history-table'"
          v-bind="properties"
        ></field-change-history-table>
        <field-excel-procedure
          v-else-if="identifier === 'excel-procedure'"
          v-bind="properties"
        ></field-excel-procedure>
        <field-indikator-kinerja
          v-else-if="identifier === 'indikator-kinerja'"
          v-bind="properties"
        ></field-indikator-kinerja>
        <field-word-editor
          v-else-if="identifier === 'word-editor'"
          v-bind="properties"
        ></field-word-editor>
        <field-bab-tambahan
          v-else-if="identifier === 'bab-tambahan'"
          v-bind="properties"
        ></field-bab-tambahan>
        <field-ruang-lingkup
          v-else-if="identifier === 'ruang-lingkup'"
          v-bind="properties"
        ></field-ruang-lingkup>
        <field-data-table-maker
          v-else-if="identifier === 'data-table-maker'"
          v-bind="properties"
        ></field-data-table-maker>
        <field-index-checklist-form
          v-else-if="identifier === 'index-checklist-form'"
          v-bind="properties"
        ></field-index-checklist-form>
        <field-diagram-building-block
          v-else-if="identifier === 'diagram-building-block'"
          v-bind="properties"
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
        <b-modal v-model="helpDialog" width="500">
          <b-card>
            <b-col>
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
    <div v-if="isEditor" class="d-flex justify-content-end mt-1">
      <!-- <u
        class="mb-0 text-primary pointer align-center"
        @click.stop="openRichTextEditor"
      >
        Rich Text
      </u> -->
      <div class="field-action" :class="{ hide: !isFullWidth }">
        <b-button
          v-if="formMode === 'builder'"
          v-b-tooltip.hover="{ disabled: isFullWidth }"
          title="Duplicate"
          variant="flat-primary"
          pressed
          size="sm"
          @click.stop="duplicate"
        >
          <feather-icon icon="CopyIcon"></feather-icon>
          <span>Duplicate</span>
        </b-button>
        <b-button
          v-b-tooltip.hover="{ disabled: isFullWidth }"
          title="Delete"
          variant="flat-danger"
          pressed
          size="sm"
          @click.stop="onDeleteField"
        >
          <feather-icon icon="Trash2Icon"></feather-icon>
          <span>Delete</span>
        </b-button>
      </div>
    </div>
    <modal-condition
      v-model="modalCondition"
      @close-condition="modalCondition = false"
    />
  </div>
</template>
<script>
export default {
  props: {
    id: {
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
    isEditor: {
      type: Boolean,
      default: true
    },
    isBulk: {
      type: Boolean,
      default: false
    },
    fieldId: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      remarks: '',
      helpDialog: false,
      modalCondition: false
      // bulkMode: false
    }
  },
  computed: {
    formMode() {
      return this.$store.state.formEditor.formMode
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
    countConditions() {
      return this.conditions.filter(
        item => item.then.id === this.id || item.if.id === this.id
      ).length
    },
    bulkMode: {
      get() {
        const versionIndex = this.$store.state.formEditor.form.versions.findIndex(
          version => {
            return (
              version.id === this.$store.state.formEditor.form.active_version
            )
          }
        )
        const fieldIndex = this.$store.state.formEditor.form.versions[
          versionIndex
        ].fields.findIndex(field => {
          return field.id === this.fieldId
        })
        return this.$store.state.formEditor.form.versions[versionIndex].fields[
          fieldIndex
        ].properties.isBulk
      },
      set(value) {
        this.$store.commit('formEditor/SET_IS_BULK_VERSION_FIELD', {
          value,
          activeVersion: this.$store.state.formEditor.form.active_version,
          fieldId: this.fieldId
        })
      }
    }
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
    toCondition() {
      // this.$store.commit('formEditor/SET_FORM_MODE', 'condition')
      this.modalCondition = true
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
table {
  font-family: arial, sans-serif;
  border-collapse: collapse;
  width: 100%;
}

td,
th {
  border: 1px solid #000;
  text-align: left;
  padding: 8px;
}
</style>
