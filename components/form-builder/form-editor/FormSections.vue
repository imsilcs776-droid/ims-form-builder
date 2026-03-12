<template>
  <div>
    <b-row v-if="!isBulk">
      <template v-if="isSection">
        <b-col v-for="(section, index) in sections" :key="index" md="12">
          <form-section-item
            :is-selected="index === selectedSection && detailMode === 'section'"
            :is-editor="isEditor"
            :index="index"
            :is-bulk="isBulk"
            v-bind="section"
            @open-classification-detail="openClassificationDetail"
            @open-rich-editor="openRichTextEditor"
            @open-classification="openClassification"
            @open-attachments="showAttachments = true"
            @set-selected-section="setSelectedSection(index)"
            @duplicate-section="duplicateSection(section.id)"
            @delete-section="deleteSection(section.id)"
          ></form-section-item>
          <div
            v-if="index !== sections.length - 1"
            class="d-flex justify-content-center"
          >
            <div class="section-divider pb-1">
              <hr />
              <b-button
                variant="primary"
                class="section-button"
                :style="{
                  padding: showButton[index] ? '10px 30px' : '10px'
                }"
                @click="addSection(index)"
                @mouseover="setShowButton(index, true)"
                @mouseleave="setShowButton(index, false)"
              >
                <transition-group name="add-button">
                  <span v-if="showButton[index]" key="textButton">
                    New Section
                  </span>
                  <feather-icon
                    v-else
                    key="iconButton"
                    icon="PlusIcon"
                  ></feather-icon>
                </transition-group>
              </b-button>
              <hr />
            </div>
          </div>
        </b-col>
      </template>
      <b-col v-else md="12">
        <form-classification
          v-if="isClassification"
          @open-classification="openClassification"
          @cancel-classification="showClassificationDetail = false"
        ></form-classification>
        <form-condition
          v-else-if="isCondition"
          @open-condition="showConditions = true"
        ></form-condition>
      </b-col>
      <b-col v-if="formMode === 'builder'" md="12">
        <b-card
          no-body
          class="p-1 button-add-section"
          @click="addSection(sections.length)"
        >
          <p class="mb-0 text-white text-center text-primary">
            <feather-icon icon="PlusIcon"></feather-icon>
            <span>Add New Section</span>
          </p>
        </b-card>
      </b-col>
    </b-row>
    <b-row v-else>
      <template v-if="formMode === 'builder'">
        <b-col md="12">
          <b-card no-body>
            <draggable
              v-model="versionFields"
              tag="b-row"
              group="fields"
              class="mt-1 py-1 mx-0"
              :class="
                !versionFields.length ? ['field-drag', 'px-1', 'm-1'] : ''
              "
            >
              <b-col v-if="!versionFields.length" md="12">
                <p class="mb-0 text-center text-primary">
                  Drag and drop field
                </p>
              </b-col>
              <template v-else>
                <b-col
                  v-for="vField in filteredVersionFields"
                  :key="vField.id"
                  md="12"
                  class="p-0 cursor-move"
                >
                  <div
                    class="field-item p-1"
                    :class="{ active: vField.id === selectedField }"
                    @click.stop="setSelectedField(vField.id)"
                  >
                    <form-field
                      v-bind="vField"
                      :identifier="vField.identifier"
                      :selected="selectedField"
                      :field-id="vField.id"
                      :is-editor="isEditor"
                      :is-bulk="isBulk"
                      @duplicate="duplicateField(vField.id)"
                      @delete-field="deleteField(vField.id)"
                    ></form-field>
                  </div>
                </b-col>
              </template>
            </draggable>
          </b-card>
        </b-col>
      </template>
      <template v-if="formMode === 'editor'">
        <b-col v-for="(section, index) in sections" :key="index" md="12">
          <form-section-item
            :is-selected="index === selectedSection && detailMode === 'section'"
            :is-editor="isEditor"
            :index="index"
            :is-bulk="isBulk"
            v-bind="section"
            @open-classification-detail="openClassificationDetail"
            @open-rich-editor="openRichTextEditor"
            @open-classification="openClassification"
            @open-attachments="showAttachments = true"
            @set-selected-section="setSelectedSection(index)"
            @duplicate-section="duplicateSection(section.id)"
            @delete-section="deleteSection(section.id)"
          ></form-section-item>
          <div
            v-if="index !== sections.length - 1"
            class="d-flex justify-content-center"
          >
            <div class="section-divider pb-1">
              <hr />
              <b-button
                variant="primary"
                class="section-button"
                :style="{
                  padding: showButton[index] ? '10px 30px' : '10px'
                }"
                @click="addSection(index)"
                @mouseover="setShowButton(index, true)"
                @mouseleave="setShowButton(index, false)"
              >
                <transition-group name="add-button">
                  <span v-if="showButton[index]" key="textButton">
                    New Section
                  </span>
                  <feather-icon
                    v-else
                    key="iconButton"
                    icon="PlusIcon"
                  ></feather-icon>
                </transition-group>
              </b-button>
              <hr />
            </div>
          </div>
        </b-col>
        <b-col md="12">
          <b-card
            no-body
            class="p-1 button-add-section"
            @click="addSection(sections.length)"
          >
            <p class="mb-0 text-white text-center text-primary">
              <feather-icon icon="PlusIcon"></feather-icon>
              <span>Add New Section</span>
            </p>
          </b-card>
        </b-col>
      </template>
    </b-row>
    <modal-rich-text
      v-model="showRichText"
      :content.sync="content"
      @save="saveRichText"
    ></modal-rich-text>
    <modal-classification v-model="showClassifications"></modal-classification>
    <modal-condition
      v-model="showConditions"
      @close-condition="showConditions = false"
    ></modal-condition>
    <modal-attachment v-model="showAttachments"></modal-attachment>
  </div>
</template>

<script>
import draggable from 'vuedraggable'
export default {
  components: {
    draggable
  },
  props: {
    isEditor: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      showButton: [],
      showRichText: false,
      showConditions: false,
      showClassifications: false,
      showClassificationDetail: false,
      showAttachments: false,
      content: ''
    }
  },
  computed: {
    sections() {
      return this.$store.getters['formEditor/sections']
    },
    selectedSection: {
      get() {
        return this.$store.state.formEditor.selectedSection
      },
      set(value) {
        this.$store.commit('formEditor/SET_SELECTED_SECTION', value)
      }
    },
    detailMode: {
      get() {
        return this.$store.state.formEditor.detailMode
      },
      set(value) {
        this.$store.commit('formEditor/SET_DETAIL_MODE', value)
      }
    },
    formMode() {
      return this.$store.state.formEditor.formMode
    },
    isSection() {
      return !this.showClassificationDetail && this.formMode === 'builder'
    },
    isClassification() {
      return this.showClassificationDetail && this.formMode === 'builder'
    },
    isCondition() {
      return this.formMode === 'condition'
    },
    fieldSection() {
      return this.$store.getters['formEditor/fieldSectionIndex']
    },
    field() {
      return this.$store.getters['formEditor/field']
    },
    sectionObject() {
      return this.$store.getters['formEditor/section']
    },
    attachments() {
      return this.sectionObject?.attachments
    },
    form() {
      return this.$store.state.formEditor.form
    },
    activeVersion() {
      return this.form.versions.find(version => {
        return version.id === this.form.active_version
      })
    },
    id() {
      return this.$route.params?.id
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
    selectedField: {
      get() {
        return this.$store.state.formEditor.selectedField
      },
      set(value) {
        this.$store.commit('formEditor/SET_SELECTED_FIELD', value)
      }
    },
    filteredVersionFields: {
      get() {
        return this.versionFields.filter(
          field =>
            field.is_duplicate === false ||
            field.is_duplicate === null ||
            field.is_duplicate === undefined
        )
      },
      set(value) {
        this.$store.commit('formEditor/SET_VERSION_FIELDS', {
          value
        })
      }
    }
  },
  watch: {
    sections(value) {
      this.showButton = value.map(item => false)
    }
  },
  methods: {
    addSection(lastLength) {
      this.$store.commit('formEditor/ADD_SECTIONS', lastLength + 1)
    },
    setSelectedSection(value) {
      this.selectedSection = value
      this.detailMode = 'section'
    },
    duplicateSection(id) {
      this.$store.commit('formEditor/DUPLICATE_SECTION', id)
    },
    deleteSection(id) {
      this.$store.commit('formEditor/DELETE_SECTION', id)
    },
    setShowButton(index, value) {
      this.showButton = this.sections.map((item, sectionIndex) =>
        sectionIndex === index ? value : false
      )
    },
    openRichTextEditor() {
      this.showRichText = true
      if (this.field) {
        this.content = this.field.properties.decorator.label
      }
    },
    saveRichText(text) {
      if (this.fieldSection) {
        this.$store.commit('formEditor/SET_DECORATOR', {
          index: this.fieldSection.index,
          prop: 'label',
          value: text
        })
      }
    },
    openClassification() {
      this.showClassifications = true
    },
    openClassificationDetail() {
      this.showClassificationDetail = true
    },
    setSelectedField(id) {
      this.selectedField = id
      this.$store.commit('formEditor/SET_DETAIL_MODE', 'field')
    },
    deleteField(id) {
      if (this.isBulk) {
        this.$store.commit('formEditor/DELETE_FORM_VERSION_FIELD', {
          id
        })
      } else {
        this.$store.commit('formEditor/DELETE_FORM_FIELD', {
          id,
          index: this.index
        })
      }
    },
    duplicateField(id) {
      this.$store.commit('formEditor/DUPLICATE_FORM_VERSION_FIELD', id)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '~/components/form-builder/scss/base/core/colors/palette-variables.scss';

.button-add-section {
  background-color: #6699e050;
  cursor: pointer;
}

div.section-divider {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 90%;
  height: 50px;
  hr {
    flex: 1;
    border: none;
    height: 3px;
    background: $primary;
    &:first-child {
      border-top-left-radius: 5px;
      border-bottom-left-radius: 5px;
    }
    &:last-child {
      border-top-right-radius: 5px;
      border-bottom-right-radius: 5px;
    }
  }
  .section-button {
    border-radius: 30px;
  }
}

.add-button-enter-active {
  transition: opacity 0.5s;
}
.add-button-leave-active {
  transition: opacity 100;
}
.add-button-enter,
.add-button-leave-to {
  opacity: 0;
  position: absolute;
}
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
