<template>
  <div class="pt-1">
    <div v-if="formMode === 'builder'">
      <div class="border-bottom px-1 pb-1">
        <div>
          <p class="mb-0 font-weight-bolder">Field Types</p>
        </div>
        <div class="pt-1">
          <b-input-group>
            <template #append>
              <b-input-group-text>
                <feather-icon icon="SearchIcon"> </feather-icon>
              </b-input-group-text>
            </template>
            <b-form-input
              id="searchField"
              v-model="search.fieldType"
              placeholder="Search Field Types"
              debounce="500"
            />
          </b-input-group>
        </div>
      </div>
      <draggable
        :value="filteredFields"
        tag="div"
        :group="{ name: 'fields', pull: 'clone', put: false }"
        class="p-1 field-list pb-3"
        :clone="cloneField"
        draggable=".is-draggable"
      >
        <b-card
          v-for="(field, index) in filteredFields"
          :key="index"
          class="field mb-1 border cursor-move is-draggable"
          no-body
        >
          <div class="p-1 d-flex align-content-center">
            <div class="flex-fill">
              <p class="mb-0">{{ field.name }}</p>
            </div>
            <div v-if="fieldIcon[field.identifier]">
              <b-avatar
                :variant="fieldIcon[field.identifier].variant"
                size="sm"
              >
                <feather-icon :icon="fieldIcon[field.identifier].icon" />
              </b-avatar>
            </div>
            <b-avatar
              v-if="isBulk && formMode === 'builder'"
              variant="light-primary"
              size="sm"
              class="ml-1 cursor-pointer"
            >
              <feather-icon
                id="icon-add-field"
                v-b-tooltip.hover
                title="Add field"
                icon="PlusCircleIcon"
                @click="addField(activeVersion, field)"
              />
            </b-avatar>
            <b-dropdown
              v-else
              v-show="sections.length > 0"
              :id="`dropdown-field-${index + 1}`"
              variant="flat-primary"
              right
              size="sm"
              class="dropdown-icon-wrapper btn-icon"
              style="margin-top: -3px"
            >
              <template #button-content>
                <feather-icon
                  :id="`icon-add-section-${index + 1}`"
                  v-b-tooltip.hover
                  title="Add to section"
                  icon="PlusCircleIcon"
                />
              </template>
              <b-dropdown-item
                v-for="(section, sectionIdx) in sections"
                :id="'section-' + sectionIdx"
                :key="sectionIdx"
                @click="addToSection(section.id, field)"
              >
                {{ section.title }}
              </b-dropdown-item>
            </b-dropdown>
          </div>
        </b-card>
      </draggable>
    </div>
    <div v-if="formMode === 'editor'">
      <div class="border-bottom px-1 pb-1">
        <div>
          <p class="mb-0 font-weight-bolder">Field Created</p>
        </div>
        <div class="pt-1">
          <b-input-group>
            <template #append>
              <b-input-group-text>
                <feather-icon icon="SearchIcon"> </feather-icon>
              </b-input-group-text>
            </template>
            <b-form-input
              id="searchField"
              v-model="search.fieldGenerated"
              placeholder="Search Field"
              debounce="500"
            />
          </b-input-group>
        </div>
      </div>
      <draggable
        :value="filteredVersionFields"
        tag="div"
        :group="{ name: 'fields', pull: 'clone', put: false }"
        class="p-1 pb-3 field-list"
        :clone="cloneField"
        draggable=".is-draggable"
      >
        <b-card
          v-for="(field, index) in filteredVersionFields"
          :key="index"
          :class="
            isDraggable(field)
              ? 'field mb-2 border cursor-move is-draggable'
              : 'field mb-2 border cursor-move'
          "
          :bg-variant="isDraggable(field) ? 'default' : 'secondary'"
          :text-variant="isDraggable(field) ? 'default' : 'white'"
          no-body
        >
          <div class="p-1 d-flex align-content-center">
            <div class="flex-fill">
              <p class="mb-0">{{ field.name }}</p>
            </div>
            <div v-if="fieldIcon[field.identifier] && isDraggable(field)">
              <b-avatar
                :variant="fieldIcon[field.identifier].variant"
                size="sm"
              >
                <feather-icon :icon="fieldIcon[field.identifier].icon" />
              </b-avatar>
            </div>
            <b-dropdown
              v-if="isDraggable(field)"
              v-show="sections.length > 0"
              id="dropdown-field"
              variant="flat-primary"
              right
              size="sm"
              class="dropdown-icon-wrapper btn-icon"
              style="margin-top: -3px"
            >
              <template #button-content>
                <feather-icon
                  v-b-tooltip.hover
                  title="Add to section"
                  icon="PlusCircleIcon"
                />
              </template>
              <b-dropdown-item
                v-for="(section, sectionIdx) in sections"
                :id="'section-' + sectionIdx"
                :key="sectionIdx"
                @click="addToSection(section.id, field)"
              >
                {{ section.title }}
              </b-dropdown-item>
            </b-dropdown>
          </div>
        </b-card>
      </draggable>
    </div>
  </div>
</template>
<script>
import draggable from 'vuedraggable'
import { v4 as uuidv4 } from 'uuid'
import { mapGetters } from 'vuex'
import fieldIcon from '~/utils/field-icon'

export default {
  components: {
    draggable
  },
  data: () => ({
    fieldIcon,
    search: {
      fieldType: '',
      fieldGenerated: ''
    },
    excluded: ['location-input', 'poi-based', 'entity']
  }),
  computed: {
    ...mapGetters('formEditor', { activeFields: 'fields' }),
    fields: {
      get() {
        return this.$store.state.formEditor.fields
          .map(field => ({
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
            parameter: null,
            is_duplicate: field.is_duplicate
          }))
          .filter(field => !this.excluded.includes(field.identifier))
      },
      set(value) {
        this.$store.commit('formEditor/SET_FIELDS', value)
      }
    },
    id() {
      return this.$route.params?.id
    },
    tempIsBulk() {
      return this.$store.state.formEditor.tempIsBulk
    },
    isBulk() {
      const activeVersion = this.form.versions.find(version => {
        return version.id === this.form.active_version
      })
      if (activeVersion && this.id) {
        return activeVersion?.is_bulk
      } else if (activeVersion) {
        return this.tempIsBulk
      } else {
        return false
      }
    },
    selectedVersion() {
      return this.$store.state.formEditor.selectedVersion
    },
    versionFields: {
      get() {
        return this.selectedVersion > -1
          ? this.$store.state.formEditor.form.versions[this.selectedVersion]
              .fields
          : []
      },
      set(value) {
        this.$store.commit('formEditor/SET_VERSION_FIELDS', {
          value
        })
      }
    },
    formMode: {
      get() {
        return this.$store.state.formEditor.formMode
      },
      set(value) {
        this.$store.commit('formEditor/SET_FORM_MODE', value)
      }
    },
    filteredFields() {
      if (this.search.fieldType) {
        const regex = new RegExp(`${this.search.fieldType.toLowerCase()}*`)
        return this.fields.filter(item =>
          regex.test((item.name || '').toLowerCase())
        )
      } else return this.fields
    },
    filteredVersionFields() {
      if (this.search.fieldGenerated) {
        const regex = new RegExp(`${this.search.fieldGenerated.toLowerCase()}*`)
        return this.versionFields.filter(item =>
          regex.test((item.name || '').toLowerCase())
        )
      } else return this.versionFields
    },
    form() {
      return this.$store.state.formEditor.form
    },
    activeVersion() {
      return this.form?.active_version
    },
    sections() {
      return this.form?.versions[this.selectedVersion]?.sections ?? []
    }
  },
  methods: {
    cloneField(data) {
      const body = JSON.parse(JSON.stringify(data))
      if (data.id) {
        return {
          ...body
        }
      } else {
        return {
          ...body,
          id: uuidv4().toUpperCase()
        }
      }
    },
    addField(activeVersion, field) {
      const tempField = JSON.parse(JSON.stringify(field))
      tempField.id = uuidv4().toUpperCase()
      tempField.name = ''
      const tempForm = JSON.parse(JSON.stringify(this.form))
      tempForm.versions = tempForm.versions?.map(version => {
        if (version.id === activeVersion) {
          version.fields.push(tempField)
        }
        return version
      })
      this.$store.commit('formEditor/SET_FORM', tempForm)
    },
    addToSection(sectionId, field) {
      const tempField = JSON.parse(JSON.stringify(field))
      if (!this.isBulk) {
        tempField.id = uuidv4().toUpperCase()
        tempField.name = ''
      }
      const tempForm = JSON.parse(JSON.stringify(this.form))
      tempForm.versions = tempForm.versions?.map(version => {
        version.sections = version.sections.map(section => {
          if (section.id === sectionId) {
            section.fields.push(tempField)
          }
          return section
        })
        return version
      })
      this.$store.commit('formEditor/SET_FORM', tempForm)
    },
    isDraggable(field) {
      return !this.activeFields.map(field => field?.id).includes(field?.id)
    }
  }
}
</script>

<style lang="scss" scoped>
.field {
  box-shadow: 0px 2px 2px rgba(103, 103, 103, 0.2);
}

.bg-field-list {
  background-color: #f1f1f1;
}

.bg-field-libraries {
  background-color: #f1f1f1;
}

.field-list {
  overflow-y: auto;
  height: calc(100vh - 160px);
}

.cursor-move {
  cursor: move;
}

.cursor-pointer {
  cursor: pointer;
}
</style>
