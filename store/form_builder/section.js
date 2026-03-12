import cloneState from '~/helpers/clone'
import { formBuilderHost } from '~/helpers/urls'

export const sectionMutations = {
  sectionAdd(state, value) {
    state.sections.push(value)
  },
  sectionDelete(state, id) {
    const index = state.sections.findIndex(x => x.id === id)
    if (index !== -1) {
      state.sections.splice(index, 1)
    }
  },
  sectionUpdate(state, value) {
    state.sections = value
  },
  sectionTitleUpdate(state, { id, value }) {
    const index = state.sections.findIndex(x => x.id === id)
    if (index !== -1) {
      state.sections[index].title = value
    }
  },
  sectionDescriptionUpdate(state, { id, value }) {
    const index = state.sections.findIndex(x => x.id === id)
    if (index !== -1) {
      state.sections[index].description = value
    }
  },
  sectionFieldUpdate(state, { id, value }) {
    const index = state.sections.findIndex(x => x.id === id)
    if (index !== -1) {
      state.sections[index].fields = value
    }
  },
  sectionFieldDelete(state, { sectionId, fieldId }) {
    const indexSection = state.sections.findIndex(x => x.id === sectionId)
    if (indexSection !== -1) {
      const indexField = state.sections[indexSection].fields.findIndex(
        x => x.id === fieldId
      )
      if (indexField !== -1) {
        state.sections[indexSection].fields.splice(indexField, 1)
      }
    }
  },
  sectionStepUpdate(state, { id, value }) {
    const index = state.sections.findIndex(x => x.id === id)
    if (index !== -1) {
      state.sections[index].step = value
    }
  },
  sectionDuplicatedUpdate(state, { id, value }) {
    const index = state.sections.findIndex(x => x.id === id)
    if (index !== -1) {
      if (state.sections[index].additional) {
        state.sections[index].additional.isDuplicated = value
      } else {
        state.sections[index].additional = {
          isDuplicated: value
        }
      }
    }
  }
}

export const sectionActions = {
  async duplicateSectionField({ commit, state }, { sectionId, fieldId }) {
    const indexSection = state.sections.findIndex(x => x.id === sectionId)
    const formId = state.settings.id
    const versionId = state.settings.versionId
    const fields = cloneState(state.sections[indexSection].fields)
    const fieldProperty = state.fields.find(x => x.id === fieldId)
    const newField = {
      name: fieldProperty.name,
      typeId: fieldProperty.typeId,
      formId,
      versionId,
      properties: fieldProperty.properties,
      parameter: fieldProperty.parameter,
      additional: fieldProperty.additional,
      createdBy: fieldProperty.createdBy
    }
    const newFieldResponse = await this.$axios.$post(
      formBuilderHost + '/field',
      newField
    )
    commit('fieldAdd', newFieldResponse)
    fields.push({
      id: newFieldResponse.id,
      order: 0
    })
    const body = {
      fields: fields.map((d, i) => ({ ...d, order: i + 1 }))
    }
    const section = await this.$axios.$put(
      formBuilderHost + '/section/' + sectionId,
      body,
      {
        progress: true
      }
    )
    commit('sectionFieldUpdate', { id: sectionId, value: section.fields })
  },
  async addSection({ commit, state }) {
    const formId = state.settings.id
    const versionId = state.settings.versionId
    const numberOfSections = state.sections.length
    const body = {
      formId,
      versionId,
      order: numberOfSections + 1,
      title: 'Section Title',
      description: 'desc',
      attachment: null,
      additional: null,
      step: null,
      fields: [],
      createdBy: 0
    }
    const section = await this.$axios.$post(
      formBuilderHost + '/section',
      body,
      {
        progress: true
      }
    )
    commit('sectionAdd', section)
  },
  async updateSectionTitle({ commit }, { id, value }) {
    await this.$axios.$put(formBuilderHost + '/section/' + id, {
      title: value
    })
    commit('sectionTitleUpdate', { id, value })
  },
  async updateSectionDescription({ commit }, { id, value }) {
    await this.$axios.$put(formBuilderHost + '/section/' + id, {
      description: value
    })
    commit('sectionDescriptionUpdate', { id, value })
  },
  async updateSections({ commit, state }, value) {
    const formId = state.settings.id
    const versionId = state.settings.versionId
    const body = {
      formId,
      versionId,
      sections: value.map((d, i) => ({ ...d, order: i + 1 }))
    }
    const sections = await this.$axios.$put(
      formBuilderHost + '/section/compose',
      body,
      {
        progress: true
      }
    )
    commit('sectionUpdate', sections)
  },
  async deleteSection({ commit }, id) {
    await this.$axios.$delete(formBuilderHost + '/section/' + id, {
      progress: true
    })
    commit('sectionDelete', id)
  },
  async updateSectionFields({ commit }, { id, value }) {
    const body = {
      fields: value.map((d, i) => ({ ...d, order: i + 1 }))
    }
    const section = await this.$axios.$put(
      formBuilderHost + '/section/' + id,
      body,
      {
        progress: true
      }
    )
    commit('sectionFieldUpdate', { id, value: section.fields })
  },
  async deleteSectionField(
    { commit, state, dispatch },
    { sectionId, fieldId }
  ) {
    dispatch(
      'formBuilderEditor/modeChange',
      {
        propertyMode: 'form',
        propertyId: state.settings.id
      },
      { root: true }
    )
    const indexSection = state.sections.findIndex(x => x.id === sectionId)
    const body = {
      fields: state.sections[indexSection].fields
        .filter(x => x.id !== fieldId)
        .map((d, i) => ({ ...d, order: i + 1 }))
    }
    const section = await this.$axios.$put(
      formBuilderHost + '/section/' + sectionId,
      body,
      {
        progress: true
      }
    )
    commit('sectionFieldUpdate', { id: sectionId, value: section.fields })
  },
  async updateSectionStep({ commit }, { id, value }) {
    await this.$axios.$put(formBuilderHost + '/section/' + id, {
      step: value
    })
    commit('sectionStepUpdate', { id, value })
  },
  async updateSectionDuplicated({ commit }, { id, value }) {
    await this.$axios.$put(formBuilderHost + '/section/' + id, {
      additional: {
        isDuplicated: value
      }
    })
    commit('sectionDuplicatedUpdate', { id, value })
  }
}
