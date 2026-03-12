import cloneState from '~/helpers/clone'
import { formBuilderHost } from '~/helpers/urls'
export const groupMutations = {
  groupNameUpdate(state, { id, value }) {
    const index = state.groups.findIndex(x => x.id === id)
    if (index !== -1) {
      state.groups[index].name = value
    }
  },
  groupSettingsEntitiesUpdate(state, { id, value }) {
    const index = state.groups.findIndex(x => x.id === id)
    if (index !== -1) {
      state.groups[index].settings.entities = value
    }
  },
  groupNumberOfSetUpdate(state, { id, value }) {
    const index = state.groups.findIndex(x => x.id === id)
    if (index !== -1) {
      state.groups[index].numberOfSet = value
    }
  },
  groupAdd(state, value) {
    state.groups.push(value)
  },
  groupUpdate(state, { id, value }) {
    const index = state.groups.findIndex(x => x.id === id)
    if (index !== -1) {
      state.groups[index].sets = value.sets
      state.groups[index].settings.entities = value.settings.entities
    }
  },
  groupDelete(state, id) {
    const index = state.groups.findIndex(x => x.id === id)
    state.groups.splice(index, 1)
  },
  groupFieldUpdate(state, { id, value }) {
    const index = state.groups.findIndex(x => x.id === id)
    if (index !== -1) {
      state.groups[index].fields = value
    }
  },
  groupsUpdate(state, groups) {
    state.groups = groups
  }
}

export const groupActions = {
  async deleteGroupField({ commit, state }, { groupId, id }) {
    await this.$axios.$delete(formBuilderHost + '/group/field/' + id)
    const group = await this.$axios.$get(formBuilderHost + '/group/' + groupId)
    commit('groupFieldUpdate', { id: groupId, value: group.fields || [] })
    commit('fieldDelete', id)
  },
  async updateGroupField({ commit, state, dispatch }, { id, value }) {
    const index = state.groups.findIndex(x => x.id === id)
    const sets = cloneState(state.groups[index].sets)
    sets[0].fields = value
    const group = await this.$axios.$put(formBuilderHost + '/group/' + id, {
      fields: value,
      sets
    })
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
    commit('groupFieldUpdate', { id, value: group.fields })
  },
  async deleteGroup({ commit }, id) {
    await this.$axios.$delete(formBuilderHost + '/group/' + id)
    commit('groupDelete', id)
  },
  async addGroup({ commit, state }) {
    const formId = state.settings.id
    const versionId = state.settings.versionId
    const body = {
      formId,
      versionId,
      name: 'Blank Group',
      fields: [],
      settings: {
        entities: []
      },
      sets: [
        {
          fields: [],
          metadata: []
        }
      ],
      additional: null,
      createdBy: null
    }
    const group = await this.$axios.$post(formBuilderHost + '/group', body, {
      progress: true
    })
    commit('groupAdd', group)
  },
  async updateGroupName({ commit }, { id, value }) {
    await this.$axios.$put(formBuilderHost + '/group/' + id, {
      name: value
    })
    commit('groupNameUpdate', { id, value })
  },
  async updateGroupSettingsEntities({ commit, state }, { id, value }) {
    const index = state.groups.findIndex(x => x.id === id)
    const sets = cloneState(state.groups[index].sets)
    sets[0].metadata = value.map(d => ({
      entity: String(d).toLocaleLowerCase() || '',
      entityId: null
    }))
    const group = await this.$axios.$put(formBuilderHost + '/group/' + id, {
      settings: {
        entities: value
      },
      sets
    })
    commit('groupUpdate', { id, value: group })
  }
}
