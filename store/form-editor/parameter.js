export const state = () => ({
  parameters: []
})
export const getters = {}

export const mutations = {
  SET_PARAMETERS: (state, value) => {
    state.parameters = value || []
  }
}

export const actions = {
  async getParamaters({ commit }) {
    const parameters = await this.$axios.$get('/items/parameters')
    commit('SET_PARAMETERS', parameters?.data || parameters)
    return parameters
  }
}
