export const state = () => ({
  units: []
})
export const getters = {}

export const mutations = {
  SET_UNITS: (state, value) => {
    state.units = value || []
  }
}

export const actions = {
  async getUnits({ commit }) {
    const units = await this.$axios.$get('/items/units')
    commit('SET_UNITS', units?.data || units)
    return units
  }
}
