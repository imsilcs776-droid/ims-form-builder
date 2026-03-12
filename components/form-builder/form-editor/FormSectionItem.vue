<template>
  <b-card
    :id="`section-${index + 1}`"
    no-body
    class="mb-1"
    :class="[isSelected ? 'section' : '']"
    @click="setSelectedSection"
  >
    <div>
      <div id="section-item" class="p-1">
        <div>
          <h3 class="mb-0 font-weight-bolder">{{ title }}</h3>
        </div>
        <div class="pt-1">
          <p class="mb-0">
            {{ description }}
          </p>
        </div>
      </div>
      <draggable
        v-model="formFields"
        tag="b-row"
        group="fields"
        class="mt-1 py-1 mx-0"
        :class="!formFields.length ? ['field-drag', 'px-1', 'm-1'] : ''"
      >
        <b-col v-if="!formFields.length">
          <p class="mb-0 text-center text-primary">
            Drag and drop field
          </p>
        </b-col>
        <template v-else>
          <b-col
            v-for="field in formFields"
            :key="field.id"
            :md="field.properties.decorator.columns || 12"
            class="p-0 cursor-move"
          >
            <div
              class="field-item p-1"
              :class="{ active: field.id === selectedField }"
              @click.stop="setSelectedField(field.id)"
            >
              <form-field
                v-bind="field"
                :selected="selectedField"
                :field-id="field.id"
                :is-editor="isEditor"
                @open-classification-detail="
                  $emit('open-classification-detail')
                "
                @open-rich-editor="openRichTextEditor(field)"
                @open-classification="openClassification(field)"
                @duplicate="duplicateField(field.id)"
                @delete-field="deleteField(field.id)"
              ></form-field>
            </div>
          </b-col>
        </template>
      </draggable>
      <div v-if="isEditor" class="p-1 d-flex justify-content-between">
        <div>
          <b-button
            variant="flat-white"
            class="pl-1"
            pressed
            @click="showFileSelection"
          >
            <feather-icon icon="PaperclipIcon" size="15"></feather-icon>
            <span>Attach file</span>
          </b-button>
          <b-form-file
            id="section-attachment"
            v-model="file"
            plain
            multiple
            style="visibility: hidden; position: absolute;"
            @input="uploadFiles(file)"
          />
        </div>
        <div>
          <b-button
            v-b-tooltip.hover
            title="Duplicate section"
            variant="flat-primary"
            class="px-25"
            @click="duplicateSection"
          >
            <feather-icon icon="CopyIcon" size="15"></feather-icon>
          </b-button>
          <b-button
            v-b-tooltip.hover
            title="Delete section"
            variant="flat-danger"
            class="px-25"
            @click="onDeleteSection"
          >
            <span class="mdi mdi-delete" />
          </b-button>
        </div>
      </div>
      <div
        v-for="(attachment, idxFile) in attachments"
        :key="idxFile"
        class="mb-2"
      >
        <card-attachment
          :is-preview="true"
          class="ml-2 mb-0"
          :attachment="attachment"
          @delete="handleDeleteAttachment"
        />
      </div>
    </div>
  </b-card>
</template>

<script>
import draggable from 'vuedraggable'

export default {
  components: {
    draggable
  },
  props: {
    isSelected: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      default: ''
    },
    index: {
      type: Number,
      default: 0
    },
    id: {
      type: String,
      default: ''
    },
    isEditor: {
      type: Boolean,
      default: true
    }
  },
  data: () => ({
    showRichText: false,
    showClassifications: false,
    content: '',
    file: null
  }),
  computed: {
    selectedVersion() {
      return this.$store.state.formEditor.selectedVersion
    },
    formFields: {
      get() {
        return this.selectedVersion > -1
          ? this.$store.state.formEditor.form.versions[this.selectedVersion]
              .sections[this.index].fields
          : []
      },
      set(value) {
        this.$store.commit('formEditor/SET_SECTION_FIELDS', {
          value,
          index: this.index
        })
      }
    },
    selectedField: {
      get() {
        return this.$store.state.formEditor.selectedField
      },
      set(value) {
        this.$store.commit('formEditor/SET_SELECTED_FIELD', value)
      }
    },
    section() {
      return this.$store.getters['formEditor/section']
    },
    sections() {
      return this.$store.getters['formEditor/sections']
    },
    attachments() {
      return this.sections[this.index].attachments || []
    }
  },
  methods: {
    setSelectedSection(e) {
      this.$emit('set-selected-section')
    },
    setSelectedField(id) {
      this.selectedField = id
      this.$store.commit('formEditor/SET_DETAIL_MODE', 'field')
    },
    duplicateField(id) {
      this.$store.commit('formEditor/DUPLICATE_FORM_FIELD', {
        id,
        index: this.index
      })
    },
    deleteField(id) {
      this.$store.commit('formEditor/DELETE_FORM_FIELD', {
        id,
        index: this.index
      })
      this.$store.commit('formEditor/DELETE_FIELD_FROM_CONDITIONS', id)
    },
    duplicateSection() {
      this.$emit('duplicate-section')
    },
    onDeleteSection() {
      this.$swal({
        title: 'Delete Section',
        html:
          'Are you sure you want to <b>delete</b> the selected <b>section</b>?',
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
          this.$emit('delete-section')
        }
      })
    },
    openRichTextEditor(field) {
      this.setSelectedField(field.id)
      this.$emit('open-rich-editor')
    },
    openClassification(field) {
      this.setSelectedField(field.id)
      this.$emit('open-classification')
    },
    showFileSelection() {
      document.getElementById('section-attachment').click()
    },
    async uploadFiles(file) {
      await this.$store
        .dispatch('formEditor/doUploadFile', {
          file: file[0],
          endpoint: '/files',
          maxSize: 1000000 // 1 MB
        })
        .then(res => {
          if (res) {
            this.$store.commit('formEditor/SET_ATTACHMENTS_SECTION', res.data)
          }
        })
    },
    handleDeleteAttachment(val) {
      if (val.id) {
        this.$store.dispatch('formEditor/doDeleteRelationSectionFile', {
          id: val.id,
          fileId: val.directus_files_id.id
        })
      } else {
        this.$store.dispatch('formEditor/doDeleteSectionFile', {
          fileId: val.directus_files_id.id
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import '~/components/form-builder/scss/base/core/colors/palette-variables.scss';

.field-drag {
  border: 1px dashed $primary;
}

.field-item {
  border: 2px solid transparent;
  &:hover {
    border: 2px dashed $primary;
  }
  &.active {
    border: 2px dashed $primary;
  }
}

.section {
  border-top: 8px solid $primary;
}

.cursor-move {
  cursor: move;
}
</style>
