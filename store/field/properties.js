import { fileStorageHost, formBuilderHost } from '~/helpers/urls'
export const propertiesMutations = {
  fieldAutocompleteUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.autocomplete = value
    }
  },
  fieldDueDateUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.dueDate = value
    }
  },
  fieldRandomizeUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.randomize = value
    }
  },
  fieldUnitsUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.conversions.units = value
    }
  },
  fieldConversionsUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.conversions.enabled = value
    }
  },
  fieldAutohideUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.autohide = value
    }
  },
  fieldRemarksUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.remarks.enabled = value
    }
  },
  fieldDragableUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.dragable = value
    }
  },
  fieldDescriptionUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.help.description = value
    }
  },
  fieldImageUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.help.image = value
    }
  },
  fieldHelpUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.help.enabled = value
    }
  },
  fieldInputTimeUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.inputTime.enabled = value
    }
  },
  fieldRequiredUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.validator.required = value
    }
  },
  fieldValidatorUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.validator.enabled = value
    }
  },
  fieldUnitNameUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.unit.name = value
    }
  },
  fieldUnitUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.unit.enabled = value
    }
  },
  fieldAlignUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.textEditor.align = value
    }
  },
  fieldSizeUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.textEditor.size = value
    }
  },
  fieldStyleUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.textEditor.style = value
    }
  },
  fieldNameUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].name = value
    }
  },
  fieldColsUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.cols = value
    }
  },
  fieldAsModalUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.asModal = value
    }
  },
  fieldEditableUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.editable = value
    }
  },
  fieldValueFormUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.valueForm = value
    }
  },
  fieldAsFileManagerFormUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.asFileManager = value
    }
  }
}

export const propertiesActions = {
  async updateFieldStyle({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        textEditor: {
          ...fieldProperties.textEditor,
          style: value
        }
      }
    })
    commit('fieldStyleUpdate', {
      id,
      value: field.properties.textEditor.style
    })
  },
  async updateFieldSize({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        textEditor: {
          ...fieldProperties.textEditor,
          size: value
        }
      }
    })
    commit('fieldSizeUpdate', {
      id,
      value: field.properties.textEditor.size
    })
  },
  async updateFieldAlign({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        textEditor: {
          ...fieldProperties.textEditor,
          align: value
        }
      }
    })
    commit('fieldAlignUpdate', {
      id,
      value: field.properties.textEditor.align
    })
  },
  async updateFieldUnit({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        unit: {
          ...fieldProperties.unit,
          enabled: value
        }
      }
    })
    commit('fieldUnitUpdate', {
      id,
      value: field.properties.unit.enabled
    })
  },
  async updateFieldUnitName({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        unit: {
          ...fieldProperties.unit,
          name: value
        }
      }
    })
    commit('fieldUnitNameUpdate', {
      id,
      value: field.properties.unit.name
    })
  },
  async updateFieldValidator({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        validator: {
          ...fieldProperties.validator,
          enabled: value
        }
      }
    })
    commit('fieldValidatorUpdate', {
      id,
      value: field.properties.validator.enabled
    })
  },
  async updateFieldRequired({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        validator: {
          ...fieldProperties.validator,
          required: value
        }
      }
    })
    commit('fieldRequiredUpdate', {
      id,
      value: field.properties.validator.required
    })
  },
  async updateFieldInputTime({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        inputTime: {
          ...fieldProperties.inputTime,
          enabled: value
        }
      }
    })
    commit('fieldInputTimeUpdate', {
      id,
      value: field.properties.inputTime.enabled
    })
  },
  async updateFieldHelp({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        help: {
          ...fieldProperties.help,
          enabled: value
        }
      }
    })
    commit('fieldHelpUpdate', {
      id,
      value: field.properties.help.enabled
    })
  },
  async updateFieldImage({ commit, state }, { id, value }) {
    const form = new FormData()
    form.append('file', value)
    const picture = await this.$axios.$post(
      fileStorageHost + '/file-storage/api/pictures',
      form
    )
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        help: {
          ...fieldProperties.help,
          image: fileStorageHost + picture?.data?.uri
        }
      }
    })
    commit('fieldImageUpdate', {
      id,
      value: field.properties.help.image
    })
  },
  async updateFieldDescription({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        help: {
          ...fieldProperties.help,
          description: value
        }
      }
    })
    commit('fieldDescriptionUpdate', {
      id,
      value: field.properties.help.description
    })
  },
  async updateFieldDragable({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        dragable: value
      }
    })
    commit('fieldDragableUpdate', {
      id,
      value: field.properties.dragable
    })
  },
  async updateFieldRemarks({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        remarks: {
          enabled: value
        }
      }
    })
    commit('fieldRemarksUpdate', {
      id,
      value: field.properties.remarks.enabled
    })
  },
  async updateFieldAutohide({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        autohide: value
      }
    })
    commit('fieldAutohideUpdate', {
      id,
      value: field.properties.autohide
    })
  },
  async updateFieldConversions({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        conversions: {
          ...fieldProperties.conversions,
          enabled: value
        }
      }
    })
    commit('fieldConversionsUpdate', {
      id,
      value: field.properties.conversions.enabled
    })
  },
  async updateFieldUnits({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        conversions: {
          ...fieldProperties.conversions,
          units: value
        }
      }
    })
    commit('fieldUnitsUpdate', {
      id,
      value: field.properties.conversions.units
    })
  },
  async updateFieldRandomize({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        randomize: value
      }
    })
    commit('fieldRandomizeUpdate', {
      id,
      value: field.properties.randomize
    })
  },
  async updateFieldDueDate({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        dueDate: value
      }
    })
    commit('fieldDueDateUpdate', {
      id,
      value: field.properties.dueDate
    })
  },
  async updateFieldAutocomplete({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        autocomplete: value
      }
    })
    commit('fieldAutocompleteUpdate', {
      id,
      value: field.properties.autocomplete
    })
  },
  async updateFieldCols({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        cols: value
      }
    })
    commit('fieldColsUpdate', {
      id,
      value: field.properties.cols
    })
  },
  async updateFieldAsModal({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        asModal: value
      }
    })
    commit('fieldAsModalUpdate', {
      id,
      value: field.properties.asModal
    })
  },
  async updateFieldEditable({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        editable: value
      }
    })
    commit('fieldEditableUpdate', {
      id,
      value: field.properties.editable
    })
  },
  async updateFieldValueForm({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        valueForm: value
      }
    })
    commit('fieldValueFormUpdate', {
      id,
      value: field.properties.valueForm
    })
  },
  async updateAsFileManagerForm({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        asFileManager: value
      }
    })
    commit('fieldAsFileManagerFormUpdate', {
      id,
      value: field.properties.asFileManager
    })
  }
}
