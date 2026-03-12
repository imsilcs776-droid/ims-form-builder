import cloneState from '~/helpers/clone'
import { formBuilderHost } from '~/helpers/urls'
export const conditionMutations = {
  conditionsUpdate(state, values) {
    state.conditions = values
  }
}

export const conditionActions = {
  async addCondition({ commit, state }) {
    const conditions = cloneState(state.conditions)
    const condition = {
      type: 'section',
      if: {
        id: null,
        order: null,
        operator: null,
        value: null
      },
      then: {
        id: null,
        order: null
      }
    }
    conditions.push(condition)
    const body = {
      version: {
        conditions
      }
    }
    const form = await this.$axios.$put(
      formBuilderHost + '/form/' + state.settings.id,
      body,
      {
        progress: true
      }
    )
    commit('conditionsUpdate', form.conditions)
  },
  async updateConditionType({ commit, state }, { index, value }) {
    const conditions = cloneState(state.conditions)
    conditions[index].type = value
    const body = {
      version: {
        conditions
      }
    }
    const form = await this.$axios.$put(
      formBuilderHost + '/form/' + state.settings.id,
      body,
      {
        progress: true
      }
    )
    commit('conditionsUpdate', form.conditions)
  },
  async updateConditionIfTarget({ commit, state }, { index, value }) {
    const conditions = cloneState(state.conditions)
    conditions[index].if.id = value
    const body = {
      version: {
        conditions
      }
    }
    const form = await this.$axios.$put(
      formBuilderHost + '/form/' + state.settings.id,
      body,
      {
        progress: true
      }
    )
    commit('conditionsUpdate', form.conditions)
  },
  async updateConditionThenTarget({ commit, state }, { index, value }) {
    const conditions = cloneState(state.conditions)
    conditions[index].then.id = value
    const body = {
      version: {
        conditions
      }
    }
    const form = await this.$axios.$put(
      formBuilderHost + '/form/' + state.settings.id,
      body,
      {
        progress: true
      }
    )
    commit('conditionsUpdate', form.conditions)
  },
  async updateConditionIfOperator({ commit, state }, { index, value }) {
    const conditions = cloneState(state.conditions)
    conditions[index].if.operator = value
    const body = {
      version: {
        conditions
      }
    }
    const form = await this.$axios.$put(
      formBuilderHost + '/form/' + state.settings.id,
      body,
      {
        progress: true
      }
    )
    commit('conditionsUpdate', form.conditions)
  },
  async updateConditionIfValue({ commit, state }, { index, value }) {
    const conditions = cloneState(state.conditions)
    conditions[index].if.value = value
    const body = {
      version: {
        conditions
      }
    }
    const form = await this.$axios.$put(
      formBuilderHost + '/form/' + state.settings.id,
      body,
      {
        progress: true
      }
    )
    commit('conditionsUpdate', form.conditions)
  },
  async deleteCondition({ commit, state }, index) {
    const conditions = cloneState(state.conditions)
    conditions.splice(index, 1)
    const body = {
      version: {
        conditions
      }
    }
    const form = await this.$axios.$put(
      formBuilderHost + '/form/' + state.settings.id,
      body,
      {
        progress: true
      }
    )
    commit('conditionsUpdate', form.conditions)
  }
}
