export const state = () => ({
  formLog: {
    lastInput: [],
    lastUpdate: {},
    datas: [],
    meta: {},
    loading: false
  }
})
export const getters = {}

export const mutations = {
  SET_DATA_FORM_LOG: (state, val) => {
    state.formLog.datas = val
  },
  SET_LAST_INPUT_FORM_LOG: (state, val) => {
    state.formLog.lastInput = val
  },
  SET_LAST_UPDATE_FORM_LOG: (state, val) => {
    state.formLog.lastUpdate = val
  },
  SET_LOADING: (state, val) => {
    state.formLog.loading = val
  },
  SET_META: (state, val) => {
    state.formLog.meta = val
  }
}

export const actions = {
  async setFormLog({ commit }, body) {
    try {
      const { id } = body
      let response
      commit('SET_LOADING', true)
      if (id) {
        response = await this.$axios.$patch('/items/form_logs/' + id, body)
        commit('SET_LAST_UPDATE_FORM_LOG', response?.data || [])
      } else {
        response = await this.$axios.$post('/items/form_logs', body)
        commit('SET_LAST_INPUT_FORM_LOG', response?.data || [])
      }

      commit('SET_META', response?.meta || {})
      commit('SET_LOADING', false)
      return
    } catch (err) {
      throw new Error(err?.message || err)
    } finally {
      commit('SET_LOADING', false)
    }
  }
}
