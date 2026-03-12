import cloneState from '~/helpers/clone'
import { formBuilderHost } from '~/helpers/urls'
export const classificationMutations = {
  fieldClassificationAdd(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.classifications.push(value)
    }
  },
  fieldClassificationUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].properties.classifications = value
    }
  },
  fieldClassificationOperatorUpdate(state, { id, value, index }) {
    const fieldIndex = state.fields.findIndex(x => x.id === id)
    if (fieldIndex !== -1) {
      state.fields[fieldIndex].properties.classifications[
        index
      ].treshold.operator = value
    }
  },
  fieldClassificationValueUpdate(state, { id, value, index }) {
    const fieldIndex = state.fields.findIndex(x => x.id === id)
    if (fieldIndex !== -1) {
      state.fields[fieldIndex].properties.classifications[
        index
      ].treshold.value = value
    }
  },
  fieldClassificationAlarmUpdate(state, { id, value, index }) {
    const fieldIndex = state.fields.findIndex(x => x.id === id)
    if (fieldIndex !== -1) {
      state.fields[fieldIndex].properties.classifications[index].alarm = value
    }
  },
  fieldClassificationNameUpdate(state, { id, value, index }) {
    const fieldIndex = state.fields.findIndex(x => x.id === id)
    if (fieldIndex !== -1) {
      state.fields[fieldIndex].properties.classifications[index].name = value
    }
  }
}

export const classificationActions = {
  async addClassification({ commit, state }, { id }) {
    const fieldProperties = state.fields.find(x => x.id === id)?.properties
    const body = {
      name: '',
      treshold: { operator: '', value: '' },
      alarm: false
    }
    await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        classifications: [...fieldProperties.classifications, body]
      }
    })
    commit('fieldClassificationAdd', {
      id,
      value: body
    })
  },
  async deleteClassification({ commit, state }, { id, index }) {
    const stateFields = cloneState(state.fields)
    const fieldProperties = stateFields.find(x => x.id === id)?.properties
    fieldProperties.classifications.splice(index, 1)
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        classifications: fieldProperties.classifications
      }
    })
    commit('fieldClassificationUpdate', {
      id,
      value: field.properties.classifications
    })
  },
  async updateOperatorClassification({ commit, state }, { id, index, value }) {
    const stateFields = cloneState(state.fields)
    const fieldProperties = stateFields.find(x => x.id === id)?.properties
    fieldProperties.classifications[index].treshold.operator = value
    await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        classifications: fieldProperties.classifications
      }
    })
    commit('fieldClassificationOperatorUpdate', {
      id,
      index,
      value
    })
  },
  async updateValueClassification({ commit, state }, { id, index, value }) {
    const stateFields = cloneState(state.fields)
    const fieldProperties = stateFields.find(x => x.id === id)?.properties
    fieldProperties.classifications[index].treshold.value = value
    await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        classifications: fieldProperties.classifications
      }
    })
    commit('fieldClassificationValueUpdate', {
      id,
      index,
      value
    })
  },
  async updateAlarmClassification({ commit, state }, { id, index, value }) {
    const stateFields = cloneState(state.fields)
    const fieldProperties = stateFields.find(x => x.id === id)?.properties
    fieldProperties.classifications[index].alarm = value
    await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        classifications: fieldProperties.classifications
      }
    })
    commit('fieldClassificationAlarmUpdate', {
      id,
      index,
      value
    })
  },
  async updateNameClassification({ commit, state }, { id, index, value }) {
    const stateFields = cloneState(state.fields)
    const fieldProperties = stateFields.find(x => x.id === id)?.properties
    fieldProperties.classifications[index].name = value
    await this.$axios.$put(formBuilderHost + '/field/' + id, {
      properties: {
        ...fieldProperties,
        classifications: fieldProperties.classifications
      }
    })
    commit('fieldClassificationNameUpdate', {
      id,
      index,
      value
    })
  }
}
