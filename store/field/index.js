import { decoratorMutations, decoratorActions } from './decorator'
import { propertiesMutations, propertiesActions } from './properties'
import {
  classificationMutations,
  classificationActions
} from './classification'
import { formBuilderHost } from '~/helpers/urls'

export const fieldMutations = {
  ...decoratorMutations,
  ...propertiesMutations,
  ...classificationMutations,
  fieldTypeUpdate(state, { id, value, properties }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].typeId = value
      state.fields[index].properties = properties
    }
  },
  fieldParameterUpdate(state, { id, value }) {
    const index = state.fields.findIndex(x => x.id === id)
    if (index !== -1) {
      state.fields[index].parameter = value
    }
  },
  fieldAdd(state, value) {
    state.fields.push(value)
  },
  fieldDelete(state, id) {
    const index = state.fields.findIndex(x => x.id === id)
    state.fields.splice(index, 1)
  }
}

export const fieldActions = {
  ...decoratorActions,
  ...classificationActions,
  ...propertiesActions,
  async addField({ commit, state }) {
    const formId = state.settings.id
    const versionId = state.settings.versionId
    const body = {
      name: 'Field Name',
      typeId: null,
      formId,
      versionId,
      properties: null,
      parameter: null,
      additional: null,
      createdBy: 0
    }
    const field = await this.$axios.$post(formBuilderHost + '/field', body)
    commit('fieldAdd', field)
  },
  async deleteField({ commit, state, dispatch }, id) {
    await this.$axios.$delete(formBuilderHost + '/field/' + id)
    const form = await this.$axios.$get(
      formBuilderHost + '/form/' + state.settings.id
    )
    dispatch(
      'formBuilderEditor/modeChange',
      {
        propertyMode: 'form',
        propertyId: state.settings.id
      },
      { root: true }
    )
    commit('sectionUpdate', form.sections)
    commit('groupsUpdate', form.groups)
    commit('fieldDelete', id)
  },
  async updateFieldParameter({ commit, state }, { idField, value }) {
    const field = await this.$axios.$put(
      formBuilderHost + '/field/' + idField,
      {
        parameter: value
      }
    )
    commit('fieldParameterUpdate', {
      id: idField,
      value: field.parameter
    })
  },
  async updateFieldType({ commit, state }, { idField, value, properties }) {
    const field = await this.$axios.$put(
      formBuilderHost + '/field/' + idField,
      {
        typeId: value,
        properties
      }
    )
    commit('fieldTypeUpdate', {
      id: idField,
      value: field.typeId,
      properties: field.properties
    })
  },
  async updateFieldName({ commit }, { id, value }) {
    const field = await this.$axios.$put(formBuilderHost + '/field/' + id, {
      name: value
    })
    commit('fieldNameUpdate', { id, value: field.name })
  }
}
