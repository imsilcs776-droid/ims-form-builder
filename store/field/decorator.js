import { formBuilderHost } from '~/helpers/urls'
export const decoratorMutations = {
  fieldLabelUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.label = value
    }
  },
  fieldPlaceholderUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.placeholder = value
    }
  },
  fieldItemsUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.items = value
    }
  },
  fieldItemValueUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.itemValue = value
    }
  },
  fieldItemTextUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.itemText = value
    }
  },
  fieldAppendIconUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.appendIcon = value
    }
  },
  fieldAutofocusUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.autofocus = value
    }
  },
  fieldDenseUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.dense = value
    }
  },
  fieldPrependIconUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.prependIcon = value
    }
  },
  fieldPrefixUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.prefix = value
    }
  },
  fieldAutogrowUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.autogrow = value
    }
  },
  fieldMinUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.min = value
    }
  },
  fieldMaxUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.max = value
    }
  },
  fieldMultipleUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.multiple = value
    }
  },
  fieldCurrentDateUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.currentDate = value
    }
  },
  fieldCurrentTimeUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.currentTime = value
    }
  },
  fieldStartUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.start = value
    }
  },
  fieldEndUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.end = value
    }
  },
  fieldRulesUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.rules = value
    }
  },
  fieldHideInputUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.hideInput = value
    }
  },
  fieldAcceptUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.accept = value
    }
  },
  fieldRowDecorator(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.row = value
    }
  },
  fieldFieldsUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.fields = value
    }
  },
  fieldFieldsValueUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.fieldValue = value
    }
  },
  fieldUrlUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.url = value
    }
  },
  fieldLabelPropertyUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.labelProperty = value
    }
  },
  fieldValuePropertyUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.valueProperty = value
    }
  },
  parentPropertyUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.parent = value
    }
  },
  paramPropertyUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.decorator.param = value
    }
  }
}

export const decoratorActions = {
  async updateFieldLabel({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          label: value
        }
      }
    })
    commit('fieldLabelUpdate', { id, value: field.properties.decorator.label })
  },
  async updateFieldPlaceholder({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          placeholder: value
        }
      }
    })
    commit('fieldPlaceholderUpdate', {
      id,
      value: field.properties.decorator.placeholder
    })
  },
  async updateFieldAppendIcon({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          appendIcon: value
        }
      }
    })
    commit('fieldAppendIconUpdate', {
      id,
      value: field.properties.decorator.appendIcon
    })
  },
  async updateFieldAutofocus({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          autofocus: value
        }
      }
    })
    commit('fieldAutofocusUpdate', {
      id,
      value: field.properties.decorator.autofocus
    })
  },
  async updateFieldDense({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          dense: value
        }
      }
    })
    commit('fieldDenseUpdate', {
      id,
      value: field.properties.decorator.dense
    })
  },
  async updateFieldPrependIcon({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          prependIcon: value
        }
      }
    })
    commit('fieldPrependIconUpdate', {
      id,
      value: field.properties.decorator.prependIcon
    })
  },
  async updateFieldPrefix({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          prefix: value
        }
      }
    })
    commit('fieldPrefixUpdate', {
      id,
      value: field.properties.decorator.prefix
    })
  },
  async updateFieldAutogrow({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          autogrow: value
        }
      }
    })
    commit('fieldAutogrowUpdate', {
      id,
      value: field.properties.decorator.autogrow
    })
  },
  async updateFieldMin({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          min: Number(value)
        }
      }
    })
    commit('fieldMinUpdate', {
      id,
      value: field.properties.decorator.min
    })
  },
  async updateFieldMax({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          max: Number(value)
        }
      }
    })
    commit('fieldMaxUpdate', {
      id,
      value: field.properties.decorator.max
    })
  },
  async updateFieldMultiple({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          multiple: value
        }
      }
    })
    commit('fieldMultipleUpdate', {
      id,
      value: field.properties.decorator.multiple
    })
  },
  async updateFieldCurrentDate({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          currentDate: value
        }
      }
    })
    commit('fieldCurrentDateUpdate', {
      id,
      value: field.properties.decorator.currentDate
    })
  },
  async updateFieldCurrentTime({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          currentTime: value
        }
      }
    })
    commit('fieldCurrentTimeUpdate', {
      id,
      value: field.properties.decorator.currentTime
    })
  },
  async updateFieldStart({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          start: value
        }
      }
    })
    commit('fieldStartUpdate', {
      id,
      value: field.properties.decorator.start
    })
  },
  async updateFieldEnd({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          end: value
        }
      }
    })
    commit('fieldEndUpdate', {
      id,
      value: field.properties.decorator.end
    })
  },
  async updateFieldRules({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          rules: value
        }
      }
    })
    commit('fieldRulesUpdate', {
      id,
      value: field.properties.decorator.rules
    })
  },
  async updateFieldHideInput({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          hideInput: value
        }
      }
    })
    commit('fieldHideInputUpdate', {
      id,
      value: field.properties.decorator.hideInput
    })
  },
  async updateFieldItems({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          items: value
        }
      }
    })
    commit('fieldItemsUpdate', {
      id,
      value: field.properties.decorator.items
    })
  },
  async updateFieldItemValue({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          itemValue: value
        }
      }
    })
    commit('fieldItemValueUpdate', {
      id,
      value: field.properties.decorator.itemValue
    })
  },
  async updateFieldItemText({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          itemText: value
        }
      }
    })
    commit('fieldItemTextUpdate', {
      id,
      value: field.properties.decorator.itemText
    })
  },
  async updateFieldAccept({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          accept: value
        }
      }
    })
    commit('fieldAcceptUpdate', {
      id,
      value: field.properties.decorator.accept
    })
  },
  async updateFieldRowDecorator({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          row: value
        }
      }
    })
    commit('fieldRowDecorator', {
      id,
      value: field.properties.decorator.row
    })
  },
  async updateFieldFields({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          fields: value
        }
      }
    })
    commit('fieldFieldsUpdate', {
      id,
      value: field.properties.decorator.fields
    })
  },
  async updateFieldFieldsValue({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          fieldValue: value
        }
      }
    })
    commit('fieldFieldsValueUpdate', {
      id,
      value: field.properties.decorator.fieldValue
    })
  },
  async updateFieldUrl({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          url: value
        }
      }
    })
    commit('fieldUrlUpdate', {
      id,
      value: field.properties.decorator.url
    })
  },
  async updateFieldLabelProperty({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          labelProperty: value
        }
      }
    })
    commit('fieldLabelPropertyUpdate', {
      id,
      value: field.properties.decorator.labelProperty
    })
  },
  async updateFieldValueProperty({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          valueProperty: value
        }
      }
    })
    commit('fieldValuePropertyUpdate', {
      id,
      value: field.properties.decorator.valueProperty
    })
  },
  async updateParentProperty({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          parent: value
        }
      }
    })
    commit('parentPropertyUpdate', {
      id,
      value: field.properties.decorator.valueProperty
    })
  },
  async updateParamProperty({ commit, state }, { id, value }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        decorator: {
          ...fieldProperties.decorator,
          param: value
        }
      }
    })
    commit('paramPropertyUpdate', {
      id,
      value: field.properties.decorator.param
    })
  }
}
