<template>
  <div v-if="field.length">
    <validation-observer ref="fieldForm">
      <b-form @submit.prevent>
        <div v-if="field[0] === 'typeId'">
          <p class="mb-0 text-capitalize">
            <small>Field type</small>
          </p>
          <b-form-group>
            <v-select
              :value="field[1]"
              dir="ltr"
              label="name"
              :options="fields"
              :reduce="el => el.typeId"
              :disabled="checkDisabledInEditor()"
              @input="value => updateFieldType(value)"
            />
          </b-form-group>
        </div>
        <!-- Backup Name Field -->
        <!-- <div v-else-if="field[0] === 'name'">
          <p class="mb-0 text-capitalize">
            <small>{{ field[0] | camelToNormal }}</small>
          </p>
          <validation-provider
            v-slot="validationContext"
            rules="required|unique"
            name="Name"
          >
            <b-form-group>
              <b-form-input
                :value="field[1]"
                name="label"
                :disabled="disabled()"
                placeholder="Enter name here.."
                debounce="500"
                :state="
                  getValidationState(validationContext) &&
                    !isNameDuplicated(field[1], fieldId)
                "
                @update="value => updateField(formatValue(value), field[0])"
              />
              <b-form-invalid-feedback id="condition-value">
                {{
                  isNameDuplicated(field[1], fieldId)
                    ? 'Duplicate name detected'
                    : validationContext.errors[0]
                }}
              </b-form-invalid-feedback>
            </b-form-group>
          </validation-provider>
        </div> -->
        <div v-else-if="field[0] === 'parameter'">
          <p class="mb-0 text-capitalize">
            <small>{{ field[0] | camelToNormal }}</small>
          </p>
          <b-form-group>
            <v-select
              :value="field[1]"
              dir="ltr"
              label="name"
              :options="parameters"
              :reduce="item => item.id"
              :disabled="checkDisabledInEditor()"
              @input="value => updateField(value, field[0])"
            />
          </b-form-group>
        </div>
      </b-form>
    </validation-observer>
  </div>
</template>
<script>
import vSelect from 'vue-select'
import { mapState, mapGetters } from 'vuex'
import { ValidationObserver, extend } from 'vee-validate'

export default {
  components: {
    vSelect,
    ValidationObserver
  },
  props: {
    field: {
      type: Array,
      default: () => []
    },
    fieldId: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      activeFieldIdsInit: []
    }
  },
  computed: {
    ...mapState('formEditor', ['initForm', 'selectedVersion']),
    ...mapGetters('formEditor', {
      isCurrentFieldNameExist: 'isCurrentFieldNameExist'
    }),
    fieldSection() {
      return this.$store.getters['formEditor/fieldSectionIndex']
    },
    id() {
      return this.$route.params?.id
    },
    form() {
      return this.$store.state.formEditor.form
    },
    activeVersion() {
      return this.form.versions.find(version => {
        return version.id === this.form.active_version
      })
    },
    tempIsBulk() {
      return this.$store.state.formEditor.tempIsBulk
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
    },
    allFields() {
      return this.$store.getters['formEditor/fields']
    },
    selectedField() {
      return this.$store.getters['formEditor/field']
    },
    fields() {
      return this.$store.state.formEditor.fields.map(field => ({
        name: field.name,
        identifier: field.identifier,
        properties: {
          ...field.properties,
          identifier: field.identifier
        },
        typeId: field.id,
        additional: null,
        formId: null,
        versionId: null,
        parameter: null
      }))
    },
    parameters() {
      return this.$store.state.formEditor.parameters
    },
    fieldVersion() {
      return this.$store.getters['formEditor/fieldVersion']
    }
  },
  watch: {
    selectedVersion: {
      handler() {
        this.getActiveFieldIdsInit()
      },
      immediate: true
    }
  },
  created() {
    this.getActiveFieldIdsInit()
    extend('unique', {
      validate: this.isNameUnique,
      message: 'The {_field_} {_value_} already exists'
    })
  },
  methods: {
    isNameDuplicated(val, fieldId) {
      return this.isCurrentFieldNameExist(val, fieldId)
    },
    getActiveFieldIdsInit() {
      this.activeFieldIdsInit =
        this.initForm.versions[this.selectedVersion]?.sections
          .map(section => section.fields.map(field => field.id))
          .flat(1) ?? []
    },
    getValidationState({ dirty, validated, valid = null }) {
      return dirty || validated ? valid : null
    },
    isNameUnique(name) {
      return (
        this.allFields.filter(
          field =>
            this.selectedField?.id !== field?.id &&
            field.name.toLowerCase() === name.toLowerCase()
        ).length === 0
      )
    },
    updateField(value, prop) {
      if (this.isBulk) {
        if (this.fieldVersion) {
          if (this.formMode === 'builder') {
            this.$store.commit('formEditor/SET_VERSION_FIELD', {
              prop,
              value
            })

            this.$store.dispatch('formEditor/setFieldChildrens', {
              prop,
              value
            })
          } else {
            this.$store.commit('formEditor/SET_FIELD', {
              index: this.fieldSection.index,
              prop,
              value
            })

            this.$store.commit('formEditor/SET_VERSION_FIELD', {
              prop,
              value
            })
          }
        } else {
          // console.log('field index not found')
        }
      } else if (this.fieldSection) {
        this.$store.commit('formEditor/SET_FIELD', {
          index: this.fieldSection.index,
          prop,
          value
        })
      } else {
        // console.log('section index not found')
      }
    },
    updateDecorator(value, decorator) {
      if (this.isBulk) {
        if (this.fieldVersion) {
          this.$store.commit('formEditor/SET_DECORATOR_VERSION_FIELD', {
            prop: decorator,
            value
          })
        } else {
          console.log('field index not found')
        }
      } else if (this.fieldSection) {
        this.$store.commit('formEditor/SET_DECORATOR', {
          index: this.fieldSection.index,
          prop: decorator,
          value
        })
      } else {
        console.log('section index not found')
      }
    },
    updateFieldType(id) {
      const value = this.fields.find(item => item.typeId === id)
      if (value) {
        this.$store.commit('formEditor/UPDATE_FIELD_TYPE', {
          index: this.fieldSection.index,
          value
        })
      }
    },
    formatValue(value) {
      return value.toLowerCase().replace(/[^a-zA-Z0-9]/g, '_')
    },
    disabled() {
      if (this.formMode === 'editor') return true
      return this.activeFieldIdsInit.includes(this.fieldId)
    },
    checkDisabledInEditor() {
      if (this.isBulk && this.formMode === 'editor') return true
      return false
    }
  }
}
</script>
